<?php
/**
 * Template Name: Places
 *
 * Places page (pages/places.vue, scope e3595c40): video welcome, 800vh WebGL particle slideshow,
 * features and call to action.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

get_header();

$page = mm_v( 'e3595c40' );
?>
<main class="page places-page"<?php echo $page; ?>>
	<div class="puller"<?php echo $page; ?>>
		<?php
		get_template_part( 'template-parts/places/welcome' );
		get_template_part( 'template-parts/places/particles' );
		?>
	</div>
	<?php
	get_template_part( 'template-parts/places/features' );
	get_template_part( 'template-parts/places/cta' );
	get_template_part( 'template-parts/layout/page-footer', null, array( 'id' => 'places', 'scope' => 'e3595c40' ) );
	?>
</main>
<?php
get_footer();
