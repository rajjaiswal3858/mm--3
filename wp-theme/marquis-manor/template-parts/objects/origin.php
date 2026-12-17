<?php
/**
 * Objects › Origin (ObjectsOrigin.vue, scope b54818f2).
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

$s = 'b54818f2';
$v = mm_v( $s );
?>
<section class="c-origin"<?php echo mm_v( 'e734a846' ) . $v; ?>>
	<?php echo mm_row_open( $s ); ?>
		<?php echo mm_image( mm_img( 'origin.image' ), array( 'scope' => $s, 'attrs' => array( 'string-copy-from' => 'main-footer' ) ) ); ?>
		<p class="-h4 -m-h6 subtitle" string="split" string-split="line"<?php echo $v; ?>><?php mm_e( 'origin.subtitle' ); ?></p>
	</div>
</section>
