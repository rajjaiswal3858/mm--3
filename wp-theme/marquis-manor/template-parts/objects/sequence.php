<?php
/**
 * Objects › carousel (ObjectsSequence.vue, scope 1c94444c). StringTune's sequence module drives the
 * active step; the runtime animates the preview strip and the curved title rings.
 * When an object is linked to a WooCommerce product, a "View object" button follows the active step.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

$s     = '1c94444c';
$v     = mm_v( $s );
$items = mm_rows( 'sequence.items' );
$n     = count( $items );
$id    = 'objects-sequence-sequencer';
$step  = 50;
$slot  = function ( $i ) use ( $n ) {
	return ( ( ( $i + 1 ) % $n ) + $n ) % $n;
};
$wrap  = function ( $val ) use ( $n, $step ) {
	$t = $step * $n;
	return ( ( fmod( $val, $t ) + $t ) % $t ) . '%';
};
$links = array();
foreach ( $items as $it ) {
	$pid     = absint( $it['product'] );
	$links[] = ( $pid && function_exists( 'wc_get_product' ) && wc_get_product( $pid ) ) ? get_permalink( $pid ) : '';
}
$has_links = (bool) array_filter( $links );
$copy      = array( 'string-copy-from' => 'objects-sequence-welcome' );
?>
<section class="c-sequence" string="progress" string-id="objects-sequence-welcome" string-self-disable="" data-mm-component="objects-sequence" data-links="<?php echo esc_attr( wp_json_encode( $links ) ); ?>"<?php echo mm_v( 'e734a846' ) . $v; ?>>
	<div string="" string-id="objects-sequence-welcome-header" string-enter-vp="top" data-header-color="light"<?php echo $v; ?>></div>
	<svg class="sequence-principle-path" viewBox="0 0 1440 1080" preserveAspectRatio="none"<?php echo $v; ?>>
		<linearGradient id="sequence-principle-path-gradient" x1="0" y1="0" x2="0" y2="1"<?php echo $v; ?>>
			<stop offset="0" stop-color="#151415"<?php echo $v; ?>></stop>
			<stop offset=".5" stop-color="#7b5136"<?php echo $v; ?>></stop>
			<stop offset="1" stop-color="#f1eade"<?php echo $v; ?>></stop>
		</linearGradient>
		<path fill="none" stroke="url(#sequence-principle-path-gradient)" stroke-width="1" d="M517,1080c246-232.9,804.3-242.7,752-429.1-27.9-99.7-412.5-154.2-649-29.3-228.9,120.8-467.4,88.3-462,49.5,15.1-108.4,394,337.4,527,133.9C924.6,438.3,14,694.9,250,0" vector-effect="non-scaling-stroke"<?php echo $v; ?>></path>
	</svg>
	<div class="-w"<?php echo $v . mm_v( 'e764b164' ); ?>>
		<?php echo mm_image( mm_img( 'sequence.background' ), array( 'scope' => $s, 'fit' => true, 'class' => 'obsidian-bg', 'attrs' => $copy ) ); ?>
		<?php
		foreach ( $items as $i => $it ) {
			echo mm_image( mm_media_url( $it['object'] ), array( 'scope' => $s, 'class' => 'sequence-item', 'alt' => $it['subtitle'], 'attrs' => array( 'string' => 'sequence', 'string-sequence-trigger' => $id . '[' . $i . ']' ) ) );
		}
		?>
		<div class="previews" string-copy-from="objects-sequence-welcome" string="sequence" string-entering-duration="<?php echo esc_attr( $id ); ?>[1200]" string-leaving-duration="<?php echo esc_attr( $id ); ?>[1200]" string-active-step="<?php echo esc_attr( $id ); ?>[0]"<?php echo $v; ?>>
			<?php
			foreach ( $items as $i => $it ) {
				echo str_replace(
					'<figure ',
					'<figure style="--shift:' . (int) $slot( $i ) . '" data-mm-preview="' . (int) $i . '" ',
					mm_image( mm_media_url( $it['preview'] ), array( 'scope' => $s, 'fit' => true, 'class' => 'i i-' . ( $i + 1 ), 'attrs' => array( 'string' => 'sequence', 'string-sequence-trigger' => $id . '[' . $i . ']' ) ) )
				);
			}
			?>
		</div>
		<svg class="preview-arch" viewBox="0 0 200 200" string-copy-from="objects-sequence-welcome"<?php echo $v; ?>>
			<linearGradient id="objects-sequence-preview-path-gradient" x1="0" y1="0" x2="0" y2="1"<?php echo $v; ?>>
				<stop offset="0" stop-color="#F1EADE20"<?php echo $v; ?>></stop>
				<stop offset=".3" stop-color="#F1EADE40"<?php echo $v; ?>></stop>
				<stop offset=".5" stop-color="#7B513640"<?php echo $v; ?>></stop>
				<stop offset="1" stop-color="#29252840"<?php echo $v; ?>></stop>
			</linearGradient>
			<path d="M0 199 L0 100 Q0 20 100 0 Q199 20 199 100 L199 199 Z" fill="none" stroke="url(#objects-sequence-preview-path-gradient)" stroke-width="1" vector-effect="non-scaling-stroke"<?php echo $v; ?>></path>
		</svg>
		<div class="title-path"<?php echo $v; ?>>
			<?php foreach ( array( 'title', 'subtitle' ) as $ring => $key ) : ?>
				<svg class="objects-sequence_title-<?php echo (int) $ring + 1; ?>" viewBox="0 0 2 2"<?php echo $v; ?>>
					<defs<?php echo $v; ?>>
						<path id="objects-sequence_title-curve-<?php echo (int) $ring + 1; ?>" d="M0 2 L0 1 Q0 0 1 0 Q2 0 2 1 L2 2" fill="none" stroke="red" stroke-width="1" vector-effect="non-scaling-stroke"<?php echo $v; ?>></path>
					</defs>
					<text class="curve-text"<?php echo $v; ?>>
						<?php foreach ( $items as $i => $it ) : ?>
							<textPath href="#objects-sequence_title-curve-<?php echo (int) $ring + 1; ?>" startOffset="<?php echo esc_attr( $wrap( $slot( $i ) * $step ) ); ?>" text-anchor="middle" style="opacity:<?php echo 1 === $slot( $i ) ? 1 : 0; ?>" data-mm-ring="<?php echo 0 === $ring ? 'top' : 'bottom'; ?>" data-mm-index="<?php echo (int) $i; ?>"<?php echo $v; ?>><?php echo esc_html( $it[ $key ] ); ?></textPath>
						<?php endforeach; ?>
					</text>
				</svg>
			<?php endforeach; ?>
		</div>
		<button class="prev" style="--direction:-1" string="sequence" string-sequence-trigger="<?php echo esc_attr( $id ); ?>[prev|loop]" string-copy-from="objects-sequence-welcome" aria-label="<?php esc_attr_e( 'Previous object', 'marquis-manor' ); ?>"<?php echo $v; ?>>
			<svg<?php echo $v; ?>><use href="#icon-50_arrow-left"></use></svg>
			<svg<?php echo $v; ?>><use href="#icon-50_arrow-left"></use></svg>
		</button>
		<button class="next" string="sequence" string-sequence-trigger="<?php echo esc_attr( $id ); ?>[next|loop]" string-copy-from="objects-sequence-welcome" aria-label="<?php esc_attr_e( 'Next object', 'marquis-manor' ); ?>"<?php echo $v; ?>>
			<svg<?php echo $v; ?>><use href="#icon-50_arrow-right"></use></svg>
			<svg<?php echo $v; ?>><use href="#icon-50_arrow-right"></use></svg>
		</button>
		<?php if ( $has_links ) : ?>
			<div class="mm-object-link" data-mm-object-link<?php echo $links[0] ? '' : ' hidden'; ?>>
				<?php echo mm_button( array( 'text' => __( 'View object', 'marquis-manor' ), 'href' => $links[0] ? $links[0] : '#', 'reverse' => true ) ); ?>
			</div>
		<?php endif; ?>
	</div>
</section>
