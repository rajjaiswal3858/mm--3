<?php
/**
 * Places › CTA (PlacesCTA.vue, scope 1a082d68).
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

$s = '1a082d68';
$v = mm_v( $s );
?>
<section class="c-cta" string="" string-repeat="" string-id="places-cta" string-enter-vp="top" data-header-color="light"<?php echo mm_v( 'e3595c40' ) . $v; ?>>
	<?php echo mm_row_open( $s ); ?>
		<?php echo mm_image( mm_img( 'cta.image' ), array( 'scope' => $s, 'attrs' => array( 'string-copy-from' => 'main-footer' ) ) ); ?>
		<p class="-h4 -m-h6 subtitle" string="split" string-split="line"<?php echo $v; ?>><?php mm_e( 'cta.subtitle' ); ?></p>
		<div class="cta -a-to-top" string=""<?php echo $v; ?>>
			<span class="cta-label -hp"<?php echo $v; ?>><?php echo mm_spans( mm( 'cta.cta_label' ), $s ); ?></span>
			<?php echo mm_button( array( 'text' => mm( 'cta.cta_button' ), 'big' => true, 'action' => 'toggle-form' ) ); ?>
		</div>
	</div>
</section>
