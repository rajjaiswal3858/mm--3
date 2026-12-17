<?php
/**
 * Content getters and escaping helpers for the schema in inc/schema.php.
 *
 * In templates:
 *   mm_e( 'welcome.line_1' )        echo an escaped page field
 *   mm( 'welcome.stone' )           raw page value (use mm_img() for image URLs)
 *   mm_s( 'footer.credits' )        raw global setting
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

/** Template slug (home / places / objects / people / about) of a page, or '' for regular pages. */
function mm_template_slug( $post_id = 0 ) {
	$post_id = $post_id ? (int) $post_id : (int) get_queried_object_id();
	if ( $post_id && (int) get_option( 'page_on_front' ) === $post_id && 'page' === get_option( 'show_on_front' ) ) {
		return 'home';
	}
	$file = $post_id ? get_page_template_slug( $post_id ) : '';
	foreach ( mm_page_templates() as $slug => $tpl ) {
		if ( $file && $tpl['file'] === $file ) {
			return $slug;
		}
	}
	return '';
}

/** Look up a field definition in a schema by "section.field". */
function mm_schema_field( $schema, $key ) {
	list( $section, $field ) = array_pad( explode( '.', $key, 2 ), 2, '' );
	return isset( $schema[ $section ]['fields'][ $field ] ) ? $schema[ $section ]['fields'][ $field ] : null;
}

/** Stored page content for a post (array keyed "section.field"). */
function mm_page_content( $post_id ) {
	static $cache = array();
	if ( ! isset( $cache[ $post_id ] ) ) {
		$data              = $post_id ? get_post_meta( $post_id, '_mm_content', true ) : array();
		$cache[ $post_id ] = is_array( $data ) ? $data : array();
	}
	return $cache[ $post_id ];
}

/**
 * Raw value of a page field. Falls back to the schema default when the field has never been saved.
 *
 * @param string $key      "section.field".
 * @param string $template Template slug whose schema defines the field (defaults to the current page's).
 * @param int    $post_id  Page ID (defaults to the queried page).
 */
function mm( $key, $template = '', $post_id = 0 ) {
	$post_id  = $post_id ? (int) $post_id : (int) get_queried_object_id();
	$template = $template ? $template : mm_template_slug( $post_id );
	$def      = mm_schema_field( mm_page_schema( $template ), $key );
	$content  = mm_page_content( $post_id );
	if ( array_key_exists( $key, $content ) ) {
		return $content[ $key ];
	}
	return $def ? $def['default'] : '';
}

/** Raw value of a global setting. */
function mm_s( $key ) {
	static $settings = null;
	if ( null === $settings ) {
		$settings = get_option( 'mm_settings', array() );
		$settings = is_array( $settings ) ? $settings : array();
	}
	if ( array_key_exists( $key, $settings ) ) {
		return $settings[ $key ];
	}
	$def = mm_schema_field( mm_settings_schema(), $key );
	return $def ? $def['default'] : '';
}

/** Echo an escaped page field / setting. */
function mm_e( $key ) {
	echo esc_html( mm( $key ) );
}
function mm_se( $key ) {
	echo esc_html( mm_s( $key ) );
}

/** Split a "lines" value into non-empty trimmed lines. */
function mm_lines( $value ) {
	$lines = preg_split( '/\r\n|\r|\n/', (string) $value );
	return array_values( array_filter( array_map( 'trim', $lines ), 'strlen' ) );
}

/** Allowed inline HTML for "rich" fields. */
function mm_rich_allowed() {
	return array(
		'a'      => array( 'href' => true, 'target' => true, 'rel' => true, 'class' => true ),
		'br'     => array(),
		'span'   => array( 'class' => true ),
		'em'     => array(),
		'strong' => array(),
	);
}

/**
 * Sanitised inline HTML. Site-relative links are resolved against the home URL; when a component scope
 * id is given, it is added to every element so the original scoped CSS applies.
 */
function mm_rich( $value, $scope = '' ) {
	$html = wp_kses( (string) $value, mm_rich_allowed() );
	$html = preg_replace_callback(
		'/href="(\/[^"]*)"/',
		function ( $m ) {
			return 'href="' . esc_url( home_url( $m[1] ) ) . '"';
		},
		$html
	);
	if ( $scope ) {
		$html = preg_replace( '/<(a|span|em|strong|br)\b/', '<$1 data-v-' . $scope . '=""', $html );
	}
	return $html;
}

/** Add a component scope attribute (and optional class on bare <p>) to editor HTML. */
function mm_scope_html( $html, $scope, $p_class = '' ) {
	$html = preg_replace( '/<(h[1-6]|p|hr|a|div|ul|ol|li|blockquote|span|strong|em|figure|img|table|tr|td|th)\b/i', '<$1 data-v-' . $scope . '=""', $html );
	if ( $p_class ) {
		$html = preg_replace( '/<p data-v-' . $scope . '=""(?![^>]*\sclass=)/i', '<p class="' . esc_attr( $p_class ) . '" data-v-' . $scope . '=""', $html );
	}
	return $html;
}

/** Resolve a URL field: site-relative paths ("/objects/") become absolute home URLs. */
function mm_url( $value ) {
	$value = trim( (string) $value );
	if ( '' === $value ) {
		return '';
	}
	if ( '/' === $value[0] && ( ! isset( $value[1] ) || '/' !== $value[1] ) ) {
		return home_url( $value );
	}
	return $value;
}

/**
 * Media URL for an image / video value: attachment ID, absolute URL, or a path inside the theme's
 * /assets folder (the defaults).
 */
function mm_media_url( $value ) {
	if ( is_numeric( $value ) && (int) $value > 0 ) {
		$url = wp_get_attachment_url( (int) $value );
		return $url ? $url : '';
	}
	$value = trim( (string) $value );
	if ( '' === $value ) {
		return '';
	}
	if ( preg_match( '#^(https?:)?//#', $value ) || '/' === $value[0] ) {
		return $value;
	}
	return MM_URI . '/assets/' . ltrim( $value, '/' );
}

/** Image URL of a page field / setting. */
function mm_img( $key ) {
	return mm_media_url( mm( $key ) );
}
function mm_simg( $key ) {
	return mm_media_url( mm_s( $key ) );
}

/** Theme asset URL. */
function mm_asset( $path ) {
	return MM_URI . '/assets/' . ltrim( $path, '/' );
}

/** Rows of a repeater (page field), normalised to the sub-field keys. */
function mm_rows( $key, $settings = false ) {
	$schema = $settings ? mm_settings_schema() : mm_page_schema( mm_template_slug() );
	$def    = mm_schema_field( $schema, $key );
	$rows   = $settings ? mm_s( $key ) : mm( $key );
	if ( ! is_array( $rows ) || ! $rows ) {
		$rows = $def ? $def['default'] : array();
	}
	$sub = $def && isset( $def['sub'] ) ? array_keys( $def['sub'] ) : array();
	$out = array();
	foreach ( $rows as $row ) {
		$norm = array();
		foreach ( $sub as $k ) {
			$norm[ $k ] = isset( $row[ $k ] ) ? $row[ $k ] : '';
		}
		$out[] = $norm;
	}
	if ( $def && ! empty( $def['fixed'] ) ) {
		// Designs with a fixed number of slots: pad with defaults / trim extra rows.
		$defaults = $def['default'];
		for ( $i = count( $out ); $i < $def['fixed']; $i++ ) {
			$out[] = $defaults[ $i ];
		}
		$out = array_slice( $out, 0, $def['fixed'] );
	}
	return $out;
}

/** Global places collection. */
function mm_places() {
	return mm_rows( 'places.items', true );
}
