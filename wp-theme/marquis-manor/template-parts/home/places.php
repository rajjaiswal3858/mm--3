<?php
/**
 * Home › Explore Places (Places.vue, scope 7eb8a498): sticky gallery driven by StringTune's
 * "places-sequencer", WebGL stone relief (desktop) and an autoplay ring on the "next" button.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

$s      = '7eb8a498';
$v      = mm_v( $s );
$places = mm_places();
$count  = count( $places );
$active = min( 3, $count - 1 );
$g      = 0.07843;
$relief = array(
	'repeatX' => 1, 'repeatY' => 1, 'radius' => 600, 'riseSpeed' => 0.25, 'decaySpeed' => 0.015, 'spread' => 0.32,
	'reliefIntensity' => 35, 'parallax' => 16, 'baseAmbient' => 0.05, 'activeAmbient' => 0.3, 'diffuse' => 3.5, 'specular' => 2.8,
	'shininess' => 24, 'textureBrightnessPower' => 0.8, 'textureBrightnessMin' => 0.3, 'textureBrightnessMax' => 1,
	'mouseLightHeight' => 100, 'mouseLightRadius' => 100, 'mouseLightIntensity' => 1.5, 'shadowStrength' => 0.4,
	'lowColor' => array( $g, $g, $g ), 'highColor' => array( $g * 3, $g * 3, $g * 3 ), 'backgroundColor' => array( $g, $g, $g, 1 ),
);

// Desktop decoration: the six places after the first, as in the original layout (classes i-1 … i-6).
$deco = '';
foreach ( array_slice( $places, 1, 6 ) as $i => $p ) {
	$deco .= mm_image(
		mm_media_url( $p['image'] ),
		array(
			'scope' => $s,
			'fit'   => true,
			'class' => 'i i-' . ( $i + 1 ),
			'attrs' => array( 'decoding' => 'async', 'string-copy-from' => 'sticky-container', 'string' => 'sequence', 'string-sequence-trigger' => 'places-sequencer[' . ( $i + 1 ) . ']' ),
		)
	);
}
$names = wp_list_pluck( $places, 'name' );
?>
<section class="c-places" string="" string-repeat="" string-id="places" data-header-color="light" data-mm-component="home-places" data-names="<?php echo esc_attr( wp_json_encode( $names ) ); ?>"<?php echo mm_v( 'a76684eb' ) . $v; ?>>
	<svg class="places-path" viewBox="0 0 1440 1080" preserveAspectRatio="none"<?php echo $v; ?>>
		<linearGradient id="places-path-gradient" x1="0" y1="0" x2="0" y2="1"<?php echo $v; ?>>
			<stop offset="0" stop-color="#15141500"<?php echo $v; ?>></stop>
			<stop offset=".5" stop-color="#7b5136"<?php echo $v; ?>></stop>
			<stop offset="1" stop-color="#15141500"<?php echo $v; ?>></stop>
		</linearGradient>
		<path fill="none" stroke="url(#places-path-gradient)" stroke-width="1" d="M517.1,0c246,127,804.3,132.3,752,234-27.9,54.4-412.5,84.1-649,16-228.9-65.9-467.4-48.1-462-27,15.1,59.1,394-184,527-73C924.7,350,14.1,621,250.1,1000" vector-effect="non-scaling-stroke"<?php echo $v; ?>></path>
	</svg>
	<div class="title"<?php echo $v; ?>>
		<span class="-lrg line-1" style="--dx:0.25;--dy:-1" aria-hidden="true" string="split" string-split="char[random(0,10)]"<?php echo $v; ?>><?php mm_e( 'places.title_1' ); ?></span>
		<span class="-lrg line-2" style="--dx:0.25;--dy:-1" aria-hidden="true" string="split" string-split="char[random(0,10)]"<?php echo $v; ?>><?php mm_e( 'places.title_2' ); ?></span>
		<h2 class="screen-reader-text"><?php echo esc_html( mm( 'places.title_1' ) . ' ' . mm( 'places.title_2' ) ); ?></h2>
	</div>
	<span class="caption -h5 -m-h6" string="parallax" string-parallax="0.1"<?php echo $v; ?>><?php echo mm_spans( mm( 'places.caption' ), $s ); ?></span>
	<div class="places-story"<?php echo $v; ?>>
		<div class="gl"<?php echo $v; ?>>
			<?php
			echo mm_only( 'desktop', '<div class="relief-bg" data-mm-relief="' . esc_attr( wp_json_encode( array( 'src' => mm_img( 'places.relief' ), 'options' => $relief ) ) ) . '"' . $v . mm_v( '21750f78' ) . '><canvas' . mm_v( '21750f78' ) . '></canvas></div>' );
			echo mm_only( 'mobile', '<span class="m-relief" string-copy-from="progress-end"' . $v . '></span>' );
			?>
		</div>
		<?php echo mm_row_open( $s ); ?>
			<div class="sticky-container" string="progress" string-enter-vp="top" string-exit-vp="bottom" string-self-disable="" string-id="sticky-container"<?php echo $v; ?>>
				<?php echo mm_grid_open( $s, '12', '6' ); ?>
					<?php echo mm_only( 'desktop', $deco ); ?>
					<div class="sequence-container" string-copy-from="sticky-container"<?php echo $v; ?>>
						<div class="sequence-controller" string-copy-from="progress-end" string="sequence" string-entering-duration="places-sequencer[50]" string-leaving-duration="places-sequencer[1500]" string-active-step="places-sequencer[<?php echo (int) $active; ?>]"<?php echo $v; ?>>
							<?php
							foreach ( $places as $i => $p ) {
								$src = mm_media_url( $p['gallery'] ? $p['gallery'] : $p['image'] );
								echo mm_image( $src, array( 'scope' => $s, 'fit' => true, 'alt' => $p['name'], 'attrs' => array( 'decoding' => 'async', 'string' => 'sequence', 'string-sequence-trigger' => 'places-sequencer[' . $i . ']' ) ) );
							}
							?>
						</div>
					</div>
					<div class="sequesnce-nav" string-copy-from="sticky-container"<?php echo $v; ?>>
						<span class="place-name -h5" data-mm-place-name<?php echo $v; ?>><span string="split" string-split="char"<?php echo $v; ?>><?php echo esc_html( $names[ $active ] ); ?></span></span>
						<nav<?php echo $v; ?>>
							<button class="prev" style="--direction:-1" string="sequence" string-sequence-trigger="places-sequencer[prev|loop]" aria-label="<?php esc_attr_e( 'Previous place', 'marquis-manor' ); ?>"<?php echo $v; ?>><?php echo mm_icon( 'icon-50_arrow-left', $s ) . mm_icon( 'icon-50_arrow-left', $s ); ?></button>
							<button class="next" string="sequence" string-sequence-trigger="places-sequencer[next|loop]" aria-label="<?php esc_attr_e( 'Next place', 'marquis-manor' ); ?>"<?php echo $v; ?>><?php echo mm_icon( 'icon-50_arrow-right', $s ) . mm_icon( 'icon-50_arrow-right', $s ); ?></button>
							<div class="order -h5"<?php echo $v; ?>><span<?php echo $v; ?>><span data-mm-place-index<?php echo $v; ?>><?php echo (int) $active + 1; ?></span><span<?php echo $v; ?>>/<?php echo (int) $count; ?></span></span></div>
						</nav>
					</div>
				</div>
			</div>
		</div>
		<div class="progress-end" string="progress" string-easing="cubic-bezier(0.6,.45,.44,1.02)" string-id="progress-end" string-key="--progress-ending" string-self-disable="" string-offset-top="-50%" string-offset-bottom="50%"<?php echo $v; ?>></div>
	</div>
</section>
