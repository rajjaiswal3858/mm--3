<?php
/**
 * Marquis Manor theme bootstrap.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

define( 'MM_VERSION', '1.0.0' );
define( 'MM_DIR', get_template_directory() );
define( 'MM_URI', get_template_directory_uri() );

require MM_DIR . '/inc/schema.php';       // Editable content definitions + defaults.
require MM_DIR . '/inc/fields.php';       // Content getters / output helpers.
require MM_DIR . '/inc/template-tags.php';// Markup helpers (buttons, images, links, menus).
require MM_DIR . '/inc/setup.php';        // Theme supports, menus, head output.
require MM_DIR . '/inc/assets.php';       // Script / style enqueueing.
require MM_DIR . '/inc/admissions.php';   // "Seek Admission" form endpoint + storage.
require MM_DIR . '/inc/activation.php';   // Creates pages / menu on activation.

if ( is_admin() ) {
	require MM_DIR . '/inc/admin.php';    // Meta boxes + Theme Settings screen.
}

if ( class_exists( 'WooCommerce' ) ) {
	require MM_DIR . '/inc/woocommerce.php';
}
