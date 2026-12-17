<?php
/**
 * Home › "Formed by People…" (People.vue, scope 95ef3e57).
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

$s = '95ef3e57';
$v = mm_v( $s );
?>
<section class="c-people" string="" string-repeat="" string-id="people" data-header-color="light"<?php echo mm_v( 'a76684eb' ) . $v; ?>>
	<?php echo mm_row_open( $s ); ?>
		<span class="underlay" string="parallax" string-parallax="0.4"<?php echo $v; ?>></span>
		<span class="-h4 -m-h6 title"<?php echo $v; ?>><?php echo mm_spans( mm( 'people.title' ), $s ); ?></span>
		<span class="-lrg tt-stone"<?php echo $v; ?>><?php mm_e( 'people.stone' ); ?></span>
		<span class="window -l"<?php echo $v; ?>></span>
		<span class="window -mid"<?php echo $v; ?>></span>
		<span class="window -r"<?php echo $v; ?>></span>
		<div class="arch" string="progress"<?php echo $v; ?>>
			<div class="arch-inner"<?php echo $v; ?>>
				<?php echo mm_image( mm_img( 'people.image' ), array( 'scope' => $s, 'fit' => true, 'attrs' => array( 'decoding' => 'async' ) ) ); ?>
			</div>
		</div>
		<p class="-h4 -m-h6 caption" string="split" string-split="line"<?php echo $v; ?>><?php mm_e( 'people.caption' ); ?></p>
		<p class="tt-ending -p-hp -m-m" string="split" string-split="line"<?php echo $v; ?>><?php mm_e( 'people.ending' ); ?></p>
	</div>
	<svg class="people-path-a" viewBox="0 0 1440 1080" preserveAspectRatio="none"<?php echo $v; ?>>
		<linearGradient id="people-path-gradient-a" x1="0" y1="0" x2="0" y2="1"<?php echo $v; ?>>
			<stop offset="0" stop-color="#f1eade00"<?php echo $v; ?>></stop>
			<stop offset=".2" stop-color="#f1eade60"<?php echo $v; ?>></stop>
			<stop offset=".5" stop-color="#7b513660"<?php echo $v; ?>></stop>
			<stop offset="1" stop-color="#15141500"<?php echo $v; ?>></stop>
		</linearGradient>
		<path fill="none" stroke="url(#people-path-gradient-a)" stroke-width="1" d="M391,1080c533,-213.639 762.617,-1236.726 600,-1059.474c-52,56.68 -80,416.378 59,621.297" vector-effect="non-scaling-stroke"<?php echo $v; ?>></path>
	</svg>
	<svg class="people-path-b" viewBox="0 0 1440 1080" preserveAspectRatio="none"<?php echo $v; ?>>
		<linearGradient id="people-path-gradient-b" x1="0" y1="0" x2="0" y2="1"<?php echo $v; ?>>
			<stop offset="0" stop-color="#f1eade00"<?php echo $v; ?>></stop>
			<stop offset=".2" stop-color="#f1eade60"<?php echo $v; ?>></stop>
			<stop offset=".5" stop-color="#7b513660"<?php echo $v; ?>></stop>
			<stop offset="1" stop-color="#15141500"<?php echo $v; ?>></stop>
		</linearGradient>
		<path fill="none" stroke="url(#people-path-gradient-b)" stroke-width="1" d="M836.307,0c1034,233.182 -557,564.545 -581,422.727c-13.724,-81.094 436,163.636 689,55.909c253,-107.727 -632,84.545 -396,601.364" vector-effect="non-scaling-stroke"<?php echo $v; ?>></path>
	</svg>
</section>
