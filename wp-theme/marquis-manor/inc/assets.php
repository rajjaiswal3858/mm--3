<?php
/**
 * Front-end assets.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

/** Cache-busting version: file mtime in development, theme version otherwise. */
function mm_asset_ver( $rel ) {
	$path = MM_DIR . '/assets/' . $rel;
	return file_exists( $path ) ? MM_VERSION . '.' . filemtime( $path ) : MM_VERSION;
}

add_action(
	'wp_enqueue_scripts',
	function () {
		wp_enqueue_style( 'mm-original', mm_asset( 'css/original.css' ), array(), mm_asset_ver( 'css/original.css' ) );
		wp_enqueue_style( 'mm-theme', mm_asset( 'css/theme.css' ), array( 'mm-original' ), mm_asset_ver( 'css/theme.css' ) );
		if ( class_exists( 'WooCommerce' ) ) {
			wp_enqueue_style( 'mm-woocommerce', mm_asset( 'css/woocommerce.css' ), array( 'mm-theme' ), mm_asset_ver( 'css/woocommerce.css' ) );
		}

		// The designed templates render no block content: drop the block library styles there.
		if ( mm_is_designed_view() ) {
			wp_dequeue_style( 'wp-block-library' );
			wp_dequeue_style( 'wp-block-library-theme' );
			wp_dequeue_style( 'classic-theme-styles' );
			wp_dequeue_style( 'global-styles' );
		}

		wp_enqueue_script( 'mm-theme', mm_asset( 'js/theme.js' ), array(), mm_asset_ver( 'js/theme.js' ), array( 'in_footer' => true ) );
		$email = mm_s( 'cookies.email' );
		wp_localize_script(
			'mm-theme',
			'MM_CONFIG',
			array(
				'home'      => home_url( '/' ),
				'adminUrl'  => admin_url(),
				'submitUrl' => esc_url_raw( rest_url( 'marquis-manor/v1/admission' ) ),
				'nonce'     => wp_create_nonce( 'wp_rest' ),
				'designed'  => mm_is_designed_view(),
				'cookies'   => array(
					'enabled'     => (bool) mm_s( 'cookies.enabled' ),
					'title'       => mm_s( 'cookies.title' ),
					'description' => mm_s( 'cookies.description' ),
					'settingName' => mm_s( 'cookies.setting_name' ),
					'settingText' => mm_s( 'cookies.setting_text' ),
					'email'       => $email ? $email : get_option( 'admin_email' ),
				),
				'i18n'      => array(
					'error' => __( 'Something went wrong. Please try again.', 'marquis-manor' ),
				),
			)
		);
	}
);

/** Load the runtime with `defer` so it never blocks rendering. */
add_filter(
	'script_loader_tag',
	function ( $tag, $handle ) {
		if ( 'mm-theme' === $handle && false === strpos( $tag, ' defer' ) ) {
			$tag = str_replace( ' src=', ' defer src=', $tag );
		}
		return $tag;
	},
	10,
	2
);
