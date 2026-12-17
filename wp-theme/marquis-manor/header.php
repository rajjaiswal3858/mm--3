<?php
/**
 * Document head + app root. The site chrome (header, menu, transitions) is printed in footer.php,
 * after the page content, matching the original DOM order.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<div id="ImaginePossible">
<div class="vault"><svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" style="display:none" aria-hidden="true"><?php
// Static sprite shipped with the theme (trusted file).
echo file_get_contents( MM_DIR . '/assets/images/sprite.svg' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped, WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
?></svg></div>
