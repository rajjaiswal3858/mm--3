<?php
/**
 * Home page (pages/index.vue, scope a76684eb). Used for the static front page.
 * If the front page is set to "latest posts", WordPress uses home.php/index.php instead.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

if ( 'page' !== get_option( 'show_on_front' ) ) {
	get_template_part( 'index' );
	return;
}

get_header();
?>
<main class="page home-page" data-v-a76684eb="">
	<?php
	foreach ( array( 'welcome', 'places', 'places-after', 'objects', 'connection', 'updates', 'people', 'admission' ) as $section ) {
		get_template_part( 'template-parts/home/' . $section );
	}
	get_template_part( 'template-parts/layout/page-footer', null, array( 'id' => 'index', 'home' => true, 'scope' => 'a76684eb' ) );
	?>
</main>
<?php
get_footer();
