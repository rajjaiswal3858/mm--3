<?php
/**
 * WooCommerce integration (loaded only when WooCommerce is active).
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

/** Header cart button (BaseButton markup) with a live item count. */
function mm_wc_header_cart() {
	if ( ! mm_s( 'header.show_cart' ) || ! function_exists( 'WC' ) || ! WC()->cart ) {
		return '';
	}
	$count = WC()->cart->get_cart_contents_count();
	return mm_button(
		array(
			'extra'    => 'mm-cart',
			'text'     => mm_s( 'header.cart_label' ),
			'reverse'  => true,
			'href'     => wc_get_cart_url(),
			'children' => mm_wc_cart_count_html( $count ),
			'label'    => sprintf(
				/* translators: %d: number of items */
				_n( 'Cart, %d item', 'Cart, %d items', $count, 'marquis-manor' ),
				$count
			),
		)
	);
}

/** Count badge markup (also used as an AJAX cart fragment). */
function mm_wc_cart_count_html( $count ) {
	return '<span class="mm-cart-count -mm' . ( $count ? '' : ' -empty' ) . '">' . (int) $count . '</span>';
}

add_filter(
	'woocommerce_add_to_cart_fragments',
	function ( $fragments ) {
		$fragments['span.mm-cart-count'] = mm_wc_cart_count_html( WC()->cart->get_cart_contents_count() );
		return $fragments;
	}
);

/** Keep the header count fresh after AJAX add-to-cart / cart updates. */
add_action(
	'wp_enqueue_scripts',
	function () {
		if ( mm_s( 'header.show_cart' ) ) {
			wp_enqueue_script( 'wc-cart-fragments' );
		}
	},
	20
);

/** WooCommerce's generic stylesheets are only needed on shop views, not on the designed templates. */
add_filter(
	'woocommerce_enqueue_styles',
	function ( $styles ) {
		return mm_is_designed_view() ? array() : $styles;
	}
);

/** The shop renders inside the site layout: no sidebar, no breadcrumb wrapper duplication. */
remove_action( 'woocommerce_sidebar', 'woocommerce_get_sidebar', 10 );

add_filter(
	'loop_shop_columns',
	function () {
		return 3;
	}
);
add_filter(
	'woocommerce_output_related_products_args',
	function ( $args ) {
		$args['posts_per_page'] = 3;
		$args['columns']        = 3;
		return $args;
	}
);

/** Breadcrumb in the site's small caps style. */
add_filter(
	'woocommerce_breadcrumb_defaults',
	function ( $d ) {
		$d['delimiter']   = '<span class="mm-crumb-sep"> / </span>';
		$d['wrap_before'] = '<nav class="woocommerce-breadcrumb -mm -up" aria-label="' . esc_attr__( 'Breadcrumb', 'marquis-manor' ) . '">';
		return $d;
	}
);

/**
 * WooCommerce scopes its stylesheet to `.woocommerce` / `.woocommerce-page` on <body>, which would also
 * restyle the site header's buttons (`.woocommerce a.button`). Move those classes from <body> to the
 * shop content wrapper (woocommerce.php) so WooCommerce styles stay inside the content column.
 */
add_filter(
	'body_class',
	function ( $classes ) {
		if ( is_woocommerce() || is_cart() || is_checkout() || is_account_page() ) {
			$classes[] = 'mm-shop';
		}
		return array_values( array_diff( $classes, array( 'woocommerce', 'woocommerce-page' ) ) );
	},
	20
);
