<?php
/**
 * Dashboard editing UI: per-page section meta boxes, Appearance → Theme Settings, setup tools.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

/* ------------------------------------------------------------------ Assets */

add_action(
	'admin_enqueue_scripts',
	function ( $hook ) {
		$screen = get_current_screen();
		$ours   = ( $screen && 'page' === $screen->post_type && in_array( $hook, array( 'post.php', 'post-new.php' ), true ) ) || 'appearance_page_mm-settings' === $hook;
		if ( ! $ours ) {
			return;
		}
		wp_enqueue_media();
		wp_enqueue_style( 'mm-admin', mm_asset( 'css/admin.css' ), array(), mm_asset_ver( 'css/admin.css' ) );
		wp_enqueue_script( 'mm-admin', mm_asset( 'js/admin.js' ), array( 'jquery' ), mm_asset_ver( 'js/admin.js' ), true );
		wp_localize_script(
			'mm-admin',
			'MM_ADMIN',
			array(
				'assets' => MM_URI . '/assets/',
				'choose' => __( 'Choose media', 'marquis-manor' ),
				'use'    => __( 'Use this file', 'marquis-manor' ),
			)
		);
	}
);

/* ------------------------------------------------------------------ Field rendering */

/**
 * Render one field input.
 *
 * @param array  $def   Field definition.
 * @param string $name  Input name.
 * @param mixed  $value Current value.
 * @param string $id    Input id.
 */
function mm_admin_input( $def, $name, $value, $id ) {
	$type = $def['type'];
	switch ( $type ) {
		case 'textarea':
		case 'lines':
		case 'rich':
			$rows = 'lines' === $type ? max( 2, count( mm_lines( $value ) ) ) : 3;
			echo '<textarea class="large-text" rows="' . (int) $rows . '" id="' . esc_attr( $id ) . '" name="' . esc_attr( $name ) . '">' . esc_textarea( $value ) . '</textarea>';
			if ( 'rich' === $type ) {
				echo '<p class="description">' . esc_html__( 'Allowed HTML: <a>, <br>, <span class="…">, <em>, <strong>.', 'marquis-manor' ) . '</p>';
			}
			break;
		case 'checkbox':
			echo '<input type="hidden" name="' . esc_attr( $name ) . '" value="0">';
			echo '<label><input type="checkbox" id="' . esc_attr( $id ) . '" name="' . esc_attr( $name ) . '" value="1"' . checked( (bool) $value, true, false ) . '> ' . esc_html( $def['label'] ) . '</label>';
			break;
		case 'image':
		case 'video':
			$url     = mm_media_url( $value );
			$default = is_string( $def['default'] ) ? $def['default'] : '';
			echo '<div class="mm-media" data-type="' . esc_attr( $type ) . '" data-default="' . esc_attr( $default ) . '">';
			echo '<input type="hidden" class="mm-media-value" name="' . esc_attr( $name ) . '" value="' . esc_attr( $value ) . '">';
			echo '<div class="mm-media-preview">';
			if ( $url ) {
				echo 'video' === $type ? '<video src="' . esc_url( $url ) . '" muted></video>' : '<img src="' . esc_url( $url ) . '" alt="">';
			}
			echo '</div><div class="mm-media-actions">';
			echo '<button type="button" class="button mm-media-select">' . esc_html__( 'Select…', 'marquis-manor' ) . '</button> ';
			echo '<button type="button" class="button-link mm-media-reset">' . esc_html__( 'Restore default', 'marquis-manor' ) . '</button>';
			echo '<code class="mm-media-path">' . esc_html( is_numeric( $value ) ? basename( (string) $url ) : (string) $value ) . '</code>';
			echo '</div></div>';
			break;
		default:
			$input = 'email' === $type ? 'email' : ( 'url' === $type ? 'text' : 'text' );
			echo '<input type="' . esc_attr( $input ) . '" class="large-text" id="' . esc_attr( $id ) . '" name="' . esc_attr( $name ) . '" value="' . esc_attr( $value ) . '">';
	}
}

/** Render a repeater. */
function mm_admin_repeater( $def, $name, $rows, $id ) {
	$fixed = ! empty( $def['fixed'] );
	$rows  = is_array( $rows ) && $rows ? array_values( $rows ) : $def['default'];
	echo '<div class="mm-repeater" data-name="' . esc_attr( $name ) . '" data-fixed="' . ( $fixed ? '1' : '0' ) . '" data-min="' . (int) ( isset( $def['min'] ) ? $def['min'] : 0 ) . '">';
	echo '<ol class="mm-rows">';
	$render_row = function ( $row, $i ) use ( $def, $name, $id, $fixed ) {
		echo '<li class="mm-row"><div class="mm-row-head"><span class="mm-row-num"></span>';
		if ( ! $fixed ) {
			echo '<span class="mm-row-tools"><button type="button" class="button-link mm-row-up" aria-label="' . esc_attr__( 'Move up', 'marquis-manor' ) . '">↑</button><button type="button" class="button-link mm-row-down" aria-label="' . esc_attr__( 'Move down', 'marquis-manor' ) . '">↓</button><button type="button" class="button-link mm-row-remove">' . esc_html__( 'Remove', 'marquis-manor' ) . '</button></span>';
		}
		echo '</div><div class="mm-row-fields">';
		foreach ( $def['sub'] as $sk => $sdef ) {
			$val = isset( $row[ $sk ] ) ? $row[ $sk ] : '';
			$fid = $id . '-' . $i . '-' . $sk;
			echo '<div class="mm-sub mm-sub-' . esc_attr( $sdef['type'] ) . '" data-key="' . esc_attr( $sk ) . '">';
			if ( 'checkbox' !== $sdef['type'] ) {
				echo '<label for="' . esc_attr( $fid ) . '">' . esc_html( $sdef['label'] ) . '</label>';
			}
			mm_admin_input( $sdef, $name . '[' . $i . '][' . $sk . ']', $val, $fid );
			echo '</div>';
		}
		echo '</div></li>';
	};
	foreach ( $rows as $i => $row ) {
		$render_row( $row, $i );
	}
	echo '</ol>';
	if ( ! $fixed ) {
		echo '<script type="text/template" class="mm-row-template">';
		ob_start();
		$render_row( array(), '__i__' );
		echo str_replace( '</script>', '<\/script>', ob_get_clean() ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
		echo '</script>';
		echo '<button type="button" class="button mm-row-add">' . esc_html__( 'Add row', 'marquis-manor' ) . '</button>';
	}
	echo '</div>';
}

/**
 * Render a schema section as a form table.
 *
 * @param array    $section Section definition.
 * @param string   $prefix  Section key.
 * @param callable $get     fn( "section.field" ) => current value.
 */
function mm_admin_section( $section, $prefix, $get ) {
	if ( ! empty( $section['description'] ) ) {
		echo '<p class="description">' . esc_html( $section['description'] ) . '</p>';
	}
	if ( empty( $section['fields'] ) ) {
		return;
	}
	echo '<table class="form-table mm-fields" role="presentation"><tbody>';
	foreach ( $section['fields'] as $fk => $def ) {
		$key  = $prefix . '.' . $fk;
		$id   = 'mm-' . str_replace( '.', '-', $key );
		// Not "mm": the classic editor already posts mm/jj/aa as the publish date.
		$name = 'mm_fields[' . $key . ']';
		echo '<tr><th scope="row">' . ( 'checkbox' === $def['type'] ? '' : '<label for="' . esc_attr( $id ) . '">' . esc_html( $def['label'] ) . '</label>' ) . '</th><td>';
		if ( 'repeater' === $def['type'] ) {
			mm_admin_repeater( $def, $name, $get( $key ), $id );
		} else {
			mm_admin_input( $def, $name, $get( $key ), $id );
		}
		echo '</td></tr>';
	}
	echo '</tbody></table>';
}

/* ------------------------------------------------------------------ Sanitising */

/** Sanitise one value for a field definition. */
function mm_sanitize_value( $def, $value ) {
	switch ( $def['type'] ) {
		case 'text':
			return sanitize_text_field( (string) $value );
		case 'textarea':
		case 'lines':
			return sanitize_textarea_field( (string) $value );
		case 'rich':
			return wp_kses( (string) $value, mm_rich_allowed() );
		case 'email':
			return sanitize_email( (string) $value );
		case 'url':
			$value = trim( (string) $value );
			return ( '' !== $value && '/' === $value[0] ) ? sanitize_text_field( $value ) : esc_url_raw( $value );
		case 'checkbox':
			return $value ? '1' : '0';
		case 'image':
		case 'video':
			if ( is_numeric( $value ) ) {
				return (string) absint( $value );
			}
			$value = trim( (string) $value );
			if ( preg_match( '#^https?://#', $value ) ) {
				return esc_url_raw( $value );
			}
			// Theme asset paths only (the defaults): no traversal.
			return preg_match( '#^[a-z0-9/_\-.]+$#i', $value ) && false === strpos( $value, '..' ) ? $value : '';
		case 'repeater':
			$rows = array();
			foreach ( (array) $value as $row ) {
				if ( ! is_array( $row ) ) {
					continue;
				}
				$clean = array();
				foreach ( $def['sub'] as $sk => $sdef ) {
					$clean[ $sk ] = mm_sanitize_value( $sdef, isset( $row[ $sk ] ) ? wp_unslash( $row[ $sk ] ) : '' );
				}
				$rows[] = $clean;
			}
			if ( ! empty( $def['fixed'] ) ) {
				$rows = array_slice( $rows, 0, $def['fixed'] );
			}
			return $rows;
	}
	return '';
}

/** Sanitise posted values for every field in a schema (only sections present in $only, if given). */
function mm_sanitize_schema( $schema, $posted, $only = null ) {
	$out = array();
	foreach ( $schema as $sk => $section ) {
		if ( $only && ! in_array( $sk, $only, true ) ) {
			continue;
		}
		foreach ( $section['fields'] as $fk => $def ) {
			$key = $sk . '.' . $fk;
			if ( ! array_key_exists( $key, $posted ) ) {
				continue;
			}
			$val         = 'repeater' === $def['type'] ? $posted[ $key ] : wp_unslash( $posted[ $key ] );
			$out[ $key ] = mm_sanitize_value( $def, $val );
		}
	}
	return $out;
}

/* ------------------------------------------------------------------ Page meta boxes */

add_action(
	'add_meta_boxes_page',
	function ( $post ) {
		$tpl = mm_template_slug( $post->ID );
		if ( ! $tpl ) {
			return;
		}
		$schema = mm_page_schema( $tpl );
		$first  = true;
		foreach ( $schema as $sk => $section ) {
			add_meta_box(
				'mm-section-' . $sk,
				sprintf( '%s — %s', mm_page_templates()[ $tpl ]['label'], $section['title'] ),
				function ( $post ) use ( $section, $sk, $tpl, &$first ) {
					if ( $first ) {
						wp_nonce_field( 'mm_save_page', 'mm_page_nonce' );
						$first = false;
					}
					mm_admin_section(
						$section,
						$sk,
						function ( $key ) use ( $tpl, $post ) {
							return mm( $key, $tpl, $post->ID );
						}
					);
				},
				'page',
				'normal',
				'high'
			);
		}
	}
);

add_action(
	'save_post_page',
	function ( $post_id ) {
		if ( ! isset( $_POST['mm_page_nonce'] ) || ! wp_verify_nonce( sanitize_key( wp_unslash( $_POST['mm_page_nonce'] ) ), 'mm_save_page' ) ) {
			return;
		}
		if ( ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) || wp_is_post_revision( $post_id ) || ! current_user_can( 'edit_page', $post_id ) ) {
			return;
		}
		$tpl = mm_template_slug( $post_id );
		if ( ! $tpl || empty( $_POST['mm_fields'] ) || ! is_array( $_POST['mm_fields'] ) ) {
			return;
		}
		$posted  = $_POST['mm_fields']; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- sanitised per field below.
		$current = get_post_meta( $post_id, '_mm_content', true );
		$current = is_array( $current ) ? $current : array();
		$clean   = mm_sanitize_schema( mm_page_schema( $tpl ), $posted );
		update_post_meta( $post_id, '_mm_content', array_merge( $current, $clean ) );
	}
);

/** Explain the template choice on pages without designed sections. */
add_action(
	'edit_form_after_title',
	function ( $post ) {
		if ( 'page' !== $post->post_type ) {
			return;
		}
		$tpl = mm_template_slug( $post->ID );
		if ( $tpl ) {
			echo '<div class="notice notice-info inline"><p>' . esc_html__( 'This page uses a designed template. Edit its sections in the boxes below; the main content editor is not used.', 'marquis-manor' ) . '</p></div>';
		}
	}
);

/* ------------------------------------------------------------------ Theme Settings screen */

add_action(
	'admin_menu',
	function () {
		add_theme_page( __( 'Theme Settings', 'marquis-manor' ), __( 'Theme Settings', 'marquis-manor' ), 'edit_theme_options', 'mm-settings', 'mm_render_settings_page' );
	}
);

add_action(
	'admin_post_mm_save_settings',
	function () {
		if ( ! current_user_can( 'edit_theme_options' ) ) {
			wp_die( esc_html__( 'You are not allowed to do this.', 'marquis-manor' ), 403 );
		}
		check_admin_referer( 'mm_save_settings' );
		$schema = mm_settings_schema();
		$tab    = isset( $_POST['mm_tab'] ) ? sanitize_key( wp_unslash( $_POST['mm_tab'] ) ) : '';
		if ( ! isset( $schema[ $tab ] ) ) {
			wp_die( esc_html__( 'Unknown section.', 'marquis-manor' ), 400 );
		}
		$posted  = isset( $_POST['mm_fields'] ) && is_array( $_POST['mm_fields'] ) ? $_POST['mm_fields'] : array(); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- sanitised per field.
		$current = get_option( 'mm_settings', array() );
		$current = is_array( $current ) ? $current : array();
		update_option( 'mm_settings', array_merge( $current, mm_sanitize_schema( $schema, $posted, array( $tab ) ) ) );
		wp_safe_redirect( add_query_arg( array( 'page' => 'mm-settings', 'tab' => $tab, 'updated' => '1' ), admin_url( 'themes.php' ) ) );
		exit;
	}
);

add_action(
	'admin_post_mm_run_setup',
	function () {
		if ( ! current_user_can( 'edit_theme_options' ) ) {
			wp_die( esc_html__( 'You are not allowed to do this.', 'marquis-manor' ), 403 );
		}
		check_admin_referer( 'mm_run_setup' );
		$n = mm_run_setup();
		wp_safe_redirect( add_query_arg( array( 'page' => 'mm-settings', 'tab' => 'tools', 'created' => $n ), admin_url( 'themes.php' ) ) );
		exit;
	}
);

/** Settings screen. */
function mm_render_settings_page() {
	$schema = mm_settings_schema();
	$tabs   = array_merge( wp_list_pluck( $schema, 'title' ), array( 'tools' => __( 'Setup', 'marquis-manor' ) ) );
	$tab    = isset( $_GET['tab'] ) ? sanitize_key( wp_unslash( $_GET['tab'] ) ) : 'brand'; // phpcs:ignore WordPress.Security.NonceVerification.Recommended
	$tab    = isset( $tabs[ $tab ] ) ? $tab : 'brand';
	echo '<div class="wrap mm-settings"><h1>' . esc_html__( 'Theme Settings', 'marquis-manor' ) . '</h1>';
	if ( isset( $_GET['updated'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
		echo '<div class="notice notice-success is-dismissible"><p>' . esc_html__( 'Settings saved.', 'marquis-manor' ) . '</p></div>';
	}
	echo '<nav class="nav-tab-wrapper">';
	foreach ( $tabs as $k => $label ) {
		echo '<a class="nav-tab' . ( $k === $tab ? ' nav-tab-active' : '' ) . '" href="' . esc_url( add_query_arg( array( 'page' => 'mm-settings', 'tab' => $k ), admin_url( 'themes.php' ) ) ) . '">' . esc_html( $label ) . '</a>';
	}
	echo '</nav>';

	if ( 'tools' === $tab ) {
		if ( isset( $_GET['created'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			/* translators: %d: number of pages */
			echo '<div class="notice notice-success"><p>' . esc_html( sprintf( __( 'Setup finished. %d page(s) created.', 'marquis-manor' ), absint( $_GET['created'] ) ) ) . '</p></div>'; // phpcs:ignore WordPress.Security.NonceVerification.Recommended
		}
		echo '<p>' . esc_html__( 'Creates any missing pages (Home, Places, Objects, People, About, Imagine Possible Policy) with their templates, sets the static front page, enables pretty permalinks and builds the Primary menu. Existing pages and menus are left untouched.', 'marquis-manor' ) . '</p>';
		echo '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '">';
		wp_nonce_field( 'mm_run_setup' );
		echo '<input type="hidden" name="action" value="mm_run_setup">';
		submit_button( __( 'Run setup', 'marquis-manor' ), 'secondary' );
		echo '</form>';
		echo '<h2>' . esc_html__( 'Page sections', 'marquis-manor' ) . '</h2><ul class="ul-disc">';
		foreach ( mm_page_templates() as $slug => $tpl ) {
			$page_id = 'home' === $slug ? (int) get_option( 'page_on_front' ) : 0;
			if ( ! $page_id ) {
				$pages   = get_pages( array( 'meta_key' => '_wp_page_template', 'meta_value' => $tpl['file'], 'number' => 1 ) ); // phpcs:ignore WordPress.DB.SlowDBQuery
				$page_id = $pages ? $pages[0]->ID : 0;
			}
			echo '<li>' . esc_html( $tpl['label'] ) . ': ' . ( $page_id ? '<a href="' . esc_url( get_edit_post_link( $page_id ) ) . '">' . esc_html__( 'Edit sections', 'marquis-manor' ) . '</a>' : esc_html__( 'no page yet', 'marquis-manor' ) ) . '</li>';
		}
		echo '</ul></div>';
		return;
	}

	echo '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '">';
	wp_nonce_field( 'mm_save_settings' );
	echo '<input type="hidden" name="action" value="mm_save_settings"><input type="hidden" name="mm_tab" value="' . esc_attr( $tab ) . '">';
	mm_admin_section( $schema[ $tab ], $tab, 'mm_s' );
	submit_button();
	echo '</form></div>';
}
