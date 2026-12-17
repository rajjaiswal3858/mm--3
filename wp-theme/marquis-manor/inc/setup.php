<?php
/**
 * Theme setup: supports, menus, document head, editor behaviour.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'after_setup_theme',
	function () {
		load_theme_textdomain( 'marquis-manor', MM_DIR . '/languages' );
		add_theme_support( 'title-tag' );
		add_theme_support( 'post-thumbnails' );
		add_theme_support( 'automatic-feed-links' );
		add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script', 'navigation-widgets' ) );
		add_theme_support( 'responsive-embeds' );
		add_theme_support( 'woocommerce' );
		add_theme_support( 'wc-product-gallery-zoom' );
		add_theme_support( 'wc-product-gallery-lightbox' );
		add_theme_support( 'wc-product-gallery-slider' );

		register_nav_menus(
			array(
				'primary' => __( 'Primary (full-screen menu & footer)', 'marquis-manor' ),
			)
		);
	}
);

/** Whether the current view is one of the designed, StringTune-driven page templates. */
function mm_is_designed_view() {
	return is_singular( 'page' ) && '' !== mm_template_slug();
}

/** Document title: "Site" on the home page, "Site | Page" elsewhere (as the original). */
add_filter(
	'document_title_separator',
	function () {
		return '|';
	}
);
add_filter(
	'document_title_parts',
	function ( $parts ) {
		if ( is_front_page() ) {
			return array( 'title' => get_bloginfo( 'name' ) );
		}
		if ( isset( $parts['title'], $parts['site'] ) ) {
			return array(
				'site'  => $parts['site'],
				'title' => $parts['title'],
			);
		}
		return $parts;
	}
);

/** Meta description, social cards, icons, theme colour, font preloads. */
add_action(
	'wp_head',
	function () {
		$desc  = mm_s( 'brand.description' );
		$title = wp_get_document_title();
		$share = mm_simg( 'brand.share' );
		echo '<meta name="description" content="' . esc_attr( $desc ) . '">' . "\n";
		echo '<meta name="theme-color" content="#151415">' . "\n";
		echo '<meta name="color-scheme" content="dark">' . "\n";
		echo '<meta property="og:title" content="' . esc_attr( $title ) . '">' . "\n";
		echo '<meta property="og:description" content="' . esc_attr( $desc ) . '">' . "\n";
		echo '<meta property="og:image" content="' . esc_url( $share ) . '">' . "\n";
		echo '<meta name="twitter:card" content="summary_large_image">' . "\n";
		echo '<meta name="twitter:title" content="' . esc_attr( $title ) . '">' . "\n";
		echo '<meta name="twitter:description" content="' . esc_attr( $desc ) . '">' . "\n";
		echo '<meta name="twitter:image" content="' . esc_url( $share ) . '">' . "\n";
		if ( ! has_site_icon() ) {
			echo '<link rel="icon" href="' . esc_url( mm_asset( 'fav/favicon.ico' ) ) . '" sizes="16x16 24x24 32x32 48x48 64x64" type="image/x-icon">' . "\n";
			foreach ( array( 57, 72, 114, 120, 144, 152 ) as $s ) {
				echo '<link rel="apple-touch-icon" sizes="' . $s . 'x' . $s . '" href="' . esc_url( mm_asset( "fav/apple-touch-icon-{$s}x{$s}.png" ) ) . '">' . "\n"; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			}
			echo '<meta name="msapplication-TileImage" content="' . esc_url( mm_asset( 'fav/mstile-144x144.png' ) ) . '">' . "\n";
		}
		foreach ( array( 'Voyage-Regular', 'OTJubilee-PlatinumRegular', 'Switzer-Regular', 'Switzer-Medium' ) as $font ) {
			echo '<link rel="preload" href="' . esc_url( mm_asset( "fonts/{$font}.woff2" ) ) . '" as="font" type="font/woff2" crossorigin>' . "\n";
		}
	},
	1
);

/** Viewport (viewport-fit=cover like the original). */
add_action(
	'wp_head',
	function () {
		echo '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">' . "\n";
	},
	0
);

/**
 * WordPress' own `page` class (body + post_class) collides with the original `.page` container rules
 * (`.page{contain:paint}` would turn every fixed element into a page-anchored one). Rename it.
 */
function mm_rename_page_class( $classes ) {
	return array_map(
		function ( $c ) {
			return 'page' === $c ? 'wp-page' : $c;
		},
		$classes
	);
}
add_filter( 'post_class', 'mm_rename_page_class' );

/** Body classes used by the original stylesheet and the theme runtime. */
add_filter(
	'body_class',
	function ( $classes ) {
		$classes   = mm_rename_page_class( $classes );
		$classes[] = '-imagine-possible';
		$slug      = mm_template_slug();
		$classes[] = $slug ? 'mm-designed mm-tpl-' . $slug : 'mm-generic';
		return $classes;
	}
);

/**
 * Designed templates are edited through their section meta boxes, not the block editor: use the classic
 * screen for them and hide the (unused) content editor.
 */
add_filter(
	'use_block_editor_for_post',
	function ( $use, $post ) {
		return ( $post && 'page' === $post->post_type && '' !== mm_template_slug( $post->ID ) ) ? false : $use;
	},
	10,
	2
);
add_action(
	'add_meta_boxes_page',
	function ( $post ) {
		if ( '' !== mm_template_slug( $post->ID ) ) {
			remove_post_type_support( 'page', 'editor' );
		}
	}
);

/** Excerpt length for generic listings. */
add_filter(
	'excerpt_length',
	function () {
		return 32;
	}
);
