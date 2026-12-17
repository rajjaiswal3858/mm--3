<?php
/**
 * Not found.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

get_header();
$v = mm_v( '9ceb913b' );
?>
<main class="page policy-page"<?php echo $v; ?>>
	<section string="" string-id="policy" data-header-color="dark"<?php echo $v; ?>>
		<div class="-w"<?php echo $v . mm_v( 'e764b164' ); ?>>
			<article class="mm-prose"<?php echo $v; ?>>
				<h1<?php echo $v; ?>><?php esc_html_e( 'Not Shown', 'marquis-manor' ); ?></h1>
				<p class="-m"<?php echo $v; ?>><?php esc_html_e( 'The page you are looking for does not exist, or is not visible.', 'marquis-manor' ); ?></p>
				<hr<?php echo $v; ?>>
				<?php echo mm_button( array( 'text' => __( 'Return home', 'marquis-manor' ), 'href' => home_url( '/' ), 'big' => true ) ); ?>
			</article>
		</div>
	</section>
	<?php get_template_part( 'template-parts/layout/page-footer', null, array( 'id' => '404', 'home' => true, 'scope' => '9ceb913b' ) ); ?>
</main>
<?php
get_footer();
