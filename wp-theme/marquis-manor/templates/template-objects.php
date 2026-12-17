<?php
/**
 * Template Name: Objects
 *
 * Objects page (pages/objects.vue, scope e734a846).
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<main class="page objects-page" data-v-e734a846="">
	<?php
	foreach ( array( 'welcome', 'principles', 'sequence', 'origin' ) as $section ) {
		get_template_part( 'template-parts/objects/' . $section );
	}
	get_template_part( 'template-parts/layout/page-footer', null, array( 'id' => 'objects', 'scope' => 'e734a846' ) );
	?>
</main>
<?php
get_footer();
