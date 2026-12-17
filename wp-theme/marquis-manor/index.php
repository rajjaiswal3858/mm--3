<?php
/**
 * Fallback template: blog index, archives, search results and single posts, in the article layout.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

get_header();

$v = mm_v( '9ceb913b' );
if ( is_singular() ) {
	$heading = single_post_title( '', false );
} elseif ( is_search() ) {
	/* translators: %s: search query */
	$heading = sprintf( __( 'Search: %s', 'marquis-manor' ), get_search_query() );
} elseif ( is_home() ) {
	$heading = get_the_title( (int) get_option( 'page_for_posts' ) );
	$heading = $heading ? $heading : __( 'Journal', 'marquis-manor' );
} else {
	$heading = wp_strip_all_tags( get_the_archive_title() );
}
?>
<main class="page policy-page"<?php echo $v; ?>>
	<section string="" string-id="policy" data-header-color="dark"<?php echo $v; ?>>
		<div class="-w"<?php echo $v . mm_v( 'e764b164' ); ?>>
			<article class="mm-prose"<?php echo $v; ?>>
				<h1<?php echo $v; ?>><?php echo esc_html( $heading ); ?></h1>
				<?php if ( is_singular() ) : ?>
					<?php
					while ( have_posts() ) :
						the_post();
						?>
						<p class="-m mm-meta"<?php echo $v; ?>><?php echo esc_html( get_the_date() ); ?></p>
						<?php
						if ( has_post_thumbnail() ) {
							the_post_thumbnail( 'large', array( 'class' => 'mm-thumb' ) );
						}
						echo mm_scope_html( apply_filters( 'the_content', get_the_content() ), '9ceb913b', '-m' ); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound
						wp_link_pages();
						the_post_navigation();
						if ( comments_open() || get_comments_number() ) {
							comments_template();
						}
					endwhile;
					?>
				<?php elseif ( have_posts() ) : ?>
					<?php
					while ( have_posts() ) :
						the_post();
						?>
						<hr<?php echo $v; ?>>
						<h3<?php echo $v; ?>><a href="<?php the_permalink(); ?>"<?php echo $v; ?>><?php the_title(); ?></a></h3>
						<p class="-m"<?php echo $v; ?>><?php echo esc_html( get_the_excerpt() ); ?></p>
					<?php endwhile; ?>
					<hr<?php echo $v; ?>>
					<?php the_posts_pagination( array( 'mid_size' => 1 ) ); ?>
				<?php else : ?>
					<p class="-m"<?php echo $v; ?>><?php esc_html_e( 'Nothing found.', 'marquis-manor' ); ?></p>
					<?php get_search_form(); ?>
				<?php endif; ?>
			</article>
		</div>
	</section>
	<?php get_template_part( 'template-parts/layout/page-footer', null, array( 'id' => 'archive', 'home' => true, 'scope' => '9ceb913b' ) ); ?>
</main>
<?php
get_footer();
