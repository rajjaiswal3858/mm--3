<?php
/**
 * Site chrome after the page content: header, IP badge, page-transition overlay, thank-you modal,
 * full-screen menu and request form (the last three are <template>s mounted by the theme runtime).
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

get_template_part( 'template-parts/layout/site-header' );
?>
<svg data-v-55c3b488="" aria-hidden="true"><use href="#ip"></use></svg>
<?php get_template_part( 'template-parts/layout/transition' ); ?>
<?php get_template_part( 'template-parts/layout/modal' ); ?>
<?php get_template_part( 'template-parts/layout/menu' ); ?>
<?php get_template_part( 'template-parts/layout/request-form' ); ?>
</div>
<?php wp_footer(); ?>
</body>
</html>
