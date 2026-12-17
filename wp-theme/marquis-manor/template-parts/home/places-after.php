<?php
/**
 * Home › "You Won't Find Them on a Map" (PlacesAfter.vue, scope e539f811).
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

$s = 'e539f811';
$v = mm_v( $s );
?>
<section class="c-places-after" string="" string-repeat="" string-id="places-after" string-enter-vp="top" data-header-color="dark"<?php echo mm_v( 'a76684eb' ) . $v; ?>>
	<div class="figure-map" string="progress" string-id="figure-map"<?php echo $v; ?>>
		<?php echo mm_image( mm_img( 'places_after.figure' ), array( 'scope' => $s ) ); ?>
	</div>
	<svg class="places-after-path" viewBox="0 0 1440 1080" preserveAspectRatio="none"<?php echo $v; ?>>
		<linearGradient id="places-after-path-gradient" x1="0" y1="0" x2="0" y2="1"<?php echo $v; ?>>
			<stop offset="0" stop-color="#7b5136"<?php echo $v; ?>></stop>
			<stop offset=".5" stop-color="#f1eade"<?php echo $v; ?>></stop>
			<stop offset="1" stop-color="#15141500"<?php echo $v; ?>></stop>
		</linearGradient>
		<path fill="none" stroke="url(#places-after-path-gradient)" stroke-width="1" d="M109.3,0c-236.8,136.6,1005.1,38.6,576.7,146-245.3,61.5-347.8,189.4-433.3,280-70.1,74.3-126.5,86.3-134.9,60.6-48.9-149.4,1182-116.9,997.2,102.4-123.2,146.2-14.9,162.2,325,47.8" vector-effect="non-scaling-stroke"<?php echo $v; ?>></path>
	</svg>
	<?php echo mm_row_open( $s ); ?>
		<span class="title -h1 -m-h3"<?php echo $v; ?>><?php echo mm_spans( mm( 'places_after.title' ), $s ); ?></span>
		<p class="subtitle -p-h6" string="split" string-split="line"<?php echo $v; ?>><?php mm_e( 'places_after.subtitle' ); ?></p>
		<p class="caption -m" string="split" string-split="line"<?php echo $v; ?>> <?php echo mm_rich( mm( 'places_after.caption' ), $s ); ?> </p>
		<span class="cta-label -hp -a-to-top" string=""<?php echo $v; ?>><?php echo mm_spans( mm( 'places_after.cta_label' ), $s ); ?></span>
		<?php echo mm_button( array( 'text' => mm( 'places_after.cta_button' ), 'big' => true, 'action' => 'toggle-form' ) ); ?>
	</div>
	<?php echo mm_image( mm_img( 'places_after.stone' ), array( 'scope' => $s, 'class' => 'stone-2', 'attrs' => array( 'string-copy-from' => 'figure-map' ) ) ); ?>
</section>
