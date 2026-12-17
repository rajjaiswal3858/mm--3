<?php
/**
 * WooCommerce wrapper (shop, product categories/tags, single products) in the site layout.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

get_header();
$v = mm_v( '9ceb913b' );
?>
<main class="page policy-page mm-shop-page<?php echo is_product() ? ' mm-product-page' : ''; ?>"<?php echo $v; ?>>
	<section string="" string-id="shop" data-header-color="dark"<?php echo $v; ?>>
		<div class="-w"<?php echo $v . mm_v( 'e764b164' ); ?>>
			<div class="mm-shop-article woocommerce woocommerce-page">
				<?php woocommerce_content(); ?>
			</div>
		</div>
	</section>
	<?php get_template_part( 'template-parts/layout/page-footer', null, array( 'id' => 'shop', 'home' => true, 'scope' => '9ceb913b' ) ); ?>
</main>
<?php
get_footer();
