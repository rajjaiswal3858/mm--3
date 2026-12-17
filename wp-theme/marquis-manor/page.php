<?php
/**
 * Regular pages — rendered in the "Imagine Possible Policy" layout (pages/imagine-possible-policy.vue,
 * scope 9ceb913b). Editor content gets the scope attribute so the original article styles apply.
 * WooCommerce pages (cart, checkout, account) use a wider column and keep their own markup.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

get_header();

$is_shop = function_exists( 'is_cart' ) && ( is_cart() || is_checkout() || is_account_page() );

while ( have_posts() ) :
	the_post();
	$v       = mm_v( '9ceb913b' );
	$content = apply_filters( 'the_content', get_the_content() ); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound -- core filter.
	?>
	<main class="page policy-page<?php echo $is_shop ? ' mm-shop-page' : ''; ?>"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
		<section string="" string-id="policy" data-header-color="dark"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
			<div class="-w"<?php echo $v . mm_v( 'e764b164' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
				<article id="post-<?php the_ID(); ?>" <?php post_class( $is_shop ? 'mm-shop-article woocommerce-page' : 'mm-prose' ); ?><?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
					<h1<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php the_title(); ?></h1>
					<?php
					// Content was produced by the_content filters (already sanitised by WordPress on save).
					echo $is_shop ? $content : mm_scope_html( $content, '9ceb913b', '-m' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
					wp_link_pages();
					?>
				</article>
			</div>
		</section>
		<?php get_template_part( 'template-parts/layout/page-footer', null, array( 'id' => get_post_field( 'post_name' ), 'home' => true, 'scope' => '9ceb913b' ) ); ?>
	</main>
	<?php
endwhile;

get_footer();
