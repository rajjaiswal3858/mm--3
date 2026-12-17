<?php
/**
 * "Seek Admission" requests: REST endpoint, storage (private post type) and e-mail notification.
 *
 * POST /wp-json/marquis-manor/v1/admission  { name, email, country, city, context, agreement, mm_website }
 *
 * The endpoint is public (it backs a public form) and therefore does not require a nonce — full-page
 * caching would otherwise break it. Abuse is limited by a honeypot field, server-side validation and a
 * per-IP rate limit.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'init',
	function () {
		register_post_type(
			'mm_admission',
			array(
				'labels'          => array(
					'name'          => __( 'Admissions', 'marquis-manor' ),
					'singular_name' => __( 'Admission request', 'marquis-manor' ),
					'edit_item'     => __( 'Admission request', 'marquis-manor' ),
					'search_items'  => __( 'Search requests', 'marquis-manor' ),
					'not_found'     => __( 'No requests yet.', 'marquis-manor' ),
				),
				'public'          => false,
				'show_ui'         => true,
				'show_in_menu'    => true,
				'show_in_rest'    => false,
				'menu_icon'       => 'dashicons-id-alt',
				'menu_position'   => 26,
				'supports'        => array( 'title' ),
				'capability_type' => 'post',
				'capabilities'    => array( 'create_posts' => 'do_not_allow' ),
				'map_meta_cap'    => true,
			)
		);
	}
);

/** Field map: key => label. */
function mm_admission_fields_map() {
	return array(
		'name'    => __( 'Full name', 'marquis-manor' ),
		'email'   => __( 'E-mail', 'marquis-manor' ),
		'country' => __( 'Country', 'marquis-manor' ),
		'city'    => __( 'City', 'marquis-manor' ),
		'context' => __( 'Context for admission', 'marquis-manor' ),
	);
}

add_action(
	'rest_api_init',
	function () {
		register_rest_route(
			'marquis-manor/v1',
			'/admission',
			array(
				'methods'             => 'POST',
				'callback'            => 'mm_handle_admission',
				'permission_callback' => '__return_true',
			)
		);
	}
);

/** Client IP used for rate limiting (hashed before storage). */
function mm_client_ip() {
	return isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';
}

/**
 * Handle a submission.
 *
 * @param WP_REST_Request $request Request.
 */
function mm_handle_admission( WP_REST_Request $request ) {
	// Honeypot: pretend success so bots don't learn anything.
	if ( '' !== trim( (string) $request->get_param( 'mm_website' ) ) ) {
		return new WP_REST_Response( array( 'ok' => true ), 200 );
	}

	$data = array(
		'name'    => sanitize_text_field( (string) $request->get_param( 'name' ) ),
		'email'   => sanitize_email( (string) $request->get_param( 'email' ) ),
		'country' => sanitize_text_field( (string) $request->get_param( 'country' ) ),
		'city'    => sanitize_text_field( (string) $request->get_param( 'city' ) ),
		'context' => sanitize_textarea_field( (string) $request->get_param( 'context' ) ),
	);
	$agreed = in_array( (string) $request->get_param( 'agreement' ), array( '1', 'true', 'on' ), true );

	$errors = array();
	if ( mb_strlen( $data['name'] ) < 2 ) {
		$errors['name'] = __( 'Please enter your name.', 'marquis-manor' );
	}
	if ( ! is_email( $data['email'] ) ) {
		$errors['email'] = __( 'Please enter a valid e-mail address.', 'marquis-manor' );
	}
	if ( '' === $data['country'] ) {
		$errors['country'] = __( 'Required.', 'marquis-manor' );
	}
	if ( '' === $data['city'] ) {
		$errors['city'] = __( 'Required.', 'marquis-manor' );
	}
	if ( mb_strlen( $data['context'] ) < 10 ) {
		$errors['context'] = __( 'Please add a little more context.', 'marquis-manor' );
	}
	if ( ! $agreed ) {
		$errors['agreement'] = __( 'Please confirm.', 'marquis-manor' );
	}
	foreach ( $data as $k => $v ) {
		if ( mb_strlen( $v ) > ( 'context' === $k ? 5000 : 200 ) ) {
			$errors[ $k ] = __( 'Too long.', 'marquis-manor' );
		}
	}
	if ( $errors ) {
		return new WP_REST_Response( array( 'ok' => false, 'errors' => $errors ), 422 );
	}

	// Rate limit: 5 requests per IP per 10 minutes.
	$bucket = 'mm_adm_' . md5( mm_client_ip() . wp_salt( 'nonce' ) );
	$count  = (int) get_transient( $bucket );
	if ( $count >= 5 ) {
		return new WP_REST_Response( array( 'ok' => false, 'message' => __( 'Too many requests. Please try again later.', 'marquis-manor' ) ), 429 );
	}
	set_transient( $bucket, $count + 1, 10 * MINUTE_IN_SECONDS );

	if ( mm_s( 'form.store' ) ) {
		$post_id = wp_insert_post(
			array(
				'post_type'   => 'mm_admission',
				'post_status' => 'private',
				'post_title'  => $data['name'],
			),
			true
		);
		if ( is_wp_error( $post_id ) ) {
			return new WP_REST_Response( array( 'ok' => false ), 500 );
		}
		foreach ( $data as $k => $v ) {
			update_post_meta( $post_id, '_mm_' . $k, $v );
		}
	}

	if ( mm_s( 'form.notify' ) ) {
		$to    = mm_s( 'form.notify_email' );
		$to    = is_email( $to ) ? $to : get_option( 'admin_email' );
		$lines = array();
		foreach ( mm_admission_fields_map() as $k => $label ) {
			$lines[] = $label . ': ' . $data[ $k ];
		}
		wp_mail(
			$to,
			/* translators: %s: site name */
			sprintf( __( '[%s] New admission request', 'marquis-manor' ), wp_specialchars_decode( get_bloginfo( 'name' ), ENT_QUOTES ) ),
			implode( "\n", $lines ),
			array( 'Reply-To: ' . $data['name'] . ' <' . $data['email'] . '>' )
		);
	}

	return new WP_REST_Response( array( 'ok' => true ), 200 );
}

/* ---------------------------------------------------------------- Admin list / detail screens. */

add_filter(
	'manage_mm_admission_posts_columns',
	function ( $cols ) {
		return array(
			'cb'         => $cols['cb'],
			'title'      => __( 'Name', 'marquis-manor' ),
			'mm_email'   => __( 'E-mail', 'marquis-manor' ),
			'mm_country' => __( 'Country', 'marquis-manor' ),
			'mm_city'    => __( 'City', 'marquis-manor' ),
			'date'       => __( 'Received', 'marquis-manor' ),
		);
	}
);
add_action(
	'manage_mm_admission_posts_custom_column',
	function ( $col, $post_id ) {
		$key = substr( $col, 3 );
		if ( 'email' === $key ) {
			$email = get_post_meta( $post_id, '_mm_email', true );
			echo '<a href="mailto:' . esc_attr( $email ) . '">' . esc_html( $email ) . '</a>';
		} elseif ( in_array( $key, array( 'country', 'city' ), true ) ) {
			echo esc_html( get_post_meta( $post_id, '_mm_' . $key, true ) );
		}
	},
	10,
	2
);
add_action(
	'add_meta_boxes_mm_admission',
	function () {
		add_meta_box(
			'mm_admission_details',
			__( 'Request', 'marquis-manor' ),
			function ( $post ) {
				echo '<table class="form-table"><tbody>';
				foreach ( mm_admission_fields_map() as $k => $label ) {
					$v = get_post_meta( $post->ID, '_mm_' . $k, true );
					echo '<tr><th scope="row">' . esc_html( $label ) . '</th><td>' . nl2br( esc_html( $v ) ) . '</td></tr>';
				}
				echo '</tbody></table>';
			},
			'mm_admission',
			'normal',
			'high'
		);
	}
);
