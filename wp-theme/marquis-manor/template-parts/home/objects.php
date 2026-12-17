<?php
/**
 * Home › Origin Objects (Objects.vue, scope 99613b87): rotating four-card stack driven by the scroll
 * progress of "sticky-container-2" (see the runtime's home-objects controller).
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

$s     = '99613b87';
$v     = mm_v( $s );
$items = mm_rows( 'objects.items' );
$names = wp_list_pluck( $items, 'label' );
// Per-card configuration from the original: progress-part window, sticky wrapper, data-offset.
$cards = array(
	array( 'part' => '0.30-0.70' ),
	array( 'part' => '0.10-0.50', 'sticky' => true ),
	array( 'part' => '0.20-0.60' ),
	array( 'part' => '0.40-0.80', 'offset' => true ),
);
$base  = array( -2, -1, 0, 1 ); // Initial stack order (rotated by the runtime).
$desktop_text  = '<p class="tt-1 -p-hp" style="--l-delay:0" string="split" string-split="line"' . $v . '> ' . esc_html( mm( 'objects.tt_1' ) ) . ' </p>';
$desktop_text .= '<p class="tt-2 -p-hp" style="--l-delay:1" string="split" string-split="line"' . $v . '> ' . esc_html( mm( 'objects.tt_2' ) ) . ' </p>';
$desktop_text .= '<p class="tt-3 -m" style="--l-delay:2" string="split" string-split="line"' . $v . '> ' . esc_html( mm( 'objects.tt_3' ) ) . ' </p>';
?>
<section class="c-objects" data-header-color="dark" data-header-debug="true" string="" string-repeat="" string-id="objects-section" string-enter-vp="top" style="--local-progress:0" data-mm-component="home-objects" data-names="<?php echo esc_attr( wp_json_encode( $names ) ); ?>"<?php echo mm_v( 'a76684eb' ) . $v; ?>>
	<?php echo mm_row_open( $s ); ?>
		<?php echo mm_grid_open( $s, '12', '6', 'sequence' ); ?>
			<svg class="objects-butterfly-path" viewBox="0 0 1000 1000" preserveAspectRatio="none"<?php echo $v; ?>>
				<linearGradient id="objects-butterfly-path-gradient" x1="0" y1="0.5" x2="1" y2="0.5" data-mm-gradient<?php echo $v; ?>>
					<stop offset="0" stop-color="#C6A76A00"<?php echo $v; ?>></stop>
					<stop offset="0.5" stop-color="#9C7A6B80"<?php echo $v; ?>></stop>
					<stop offset="1" stop-color="#8C949000"<?php echo $v; ?>></stop>
				</linearGradient>
				<path fill="none" stroke="url(#objects-butterfly-path-gradient)" stroke-width="1" d="M451.129758,533.214296 C158.926526,219.871459 -342.263484,1069.71273 346.163548,682.370112 C1034.59058,295.02749 858.701256,36.028244 251.599395,377.121001 C-355.502465,718.213757 1249.25121,214.090225 912.602823,526.276816 C575.954439,838.463407 -299.709615,26.7782709 408.575889,409.495906 C1116.86139,792.213542 160.817809,1171.46244 244.979905,660.401426 C329.142001,149.340414 921.113597,-105.033845 719.691951,273.058804 C518.270306,651.151453 -32.0930627,1155.27498 128.665997,653.463946 C289.425057,151.652907 801.962764,230.277678 961.776182,624.55778 C1121.5896,1018.83788 743.33299,846.557134 451.129758,533.214296 Z" vector-effect="non-scaling-stroke"<?php echo $v; ?>></path>
			</svg>
			<?php
			foreach ( $cards as $i => $card ) {
				$so     = $base[ $i ];
				$cls    = 'object-wrapper' . ( 0 === $so ? ' -active' : '' ) . ( 1 === $so ? ' -under' : '' );
				$holder = '<div class="object-holder" string-copy-from="connection-figure"' . $v . '>' . mm_image( mm_media_url( $items[ $i ]['image'] ), array( 'scope' => $s, 'alt' => $items[ $i ]['label'] ) ) . '</div>';
				echo '<div class="' . esc_attr( $cls ) . '" style="--order:' . (int) $i . ';--sequence-order:' . (int) $so . '"' . ( ! empty( $card['offset'] ) ? ' data-offset="' . (int) $so . '"' : '' ) . ' data-mm-card="' . (int) $i . '" string="progress-part" string-part-of="sticky-container-1[' . esc_attr( $card['part'] ) . ']"' . $v . '>';
				echo ! empty( $card['sticky'] ) ? '<div class="sticky-wrapper"' . $v . '>' . $holder . '</div>' : $holder;
				echo '</div>';
			}
			?>
		</div>
		<div class="sticky-container-1" string="progress" string-id="sticky-container-1" string-enter-vp="top" string-exit-vp="bottom" string-offset-bottom="50%"<?php echo $v; ?>>
			<span class="title -lrg" data-mm-title<?php echo $v; ?>>
				<span class="mover mover-l" style="--direction:-1"<?php echo $v; ?>><span style="--dx:-0.25;--dy:1" aria-hidden="true" string="split" string-split="char[random(0,10)]"<?php echo $v; ?>><?php mm_e( 'objects.title_1' ); ?></span></span>
				<span class="mover mover-r" style="--direction:1"<?php echo $v; ?>><span style="--dx:0.25;--dy:-1" aria-hidden="true" string="split" string-split="char[random(0,10)]"<?php echo $v; ?>><?php mm_e( 'objects.title_2' ); ?></span></span>
			</span>
			<h2 class="screen-reader-text"><?php echo esc_html( mm( 'objects.title_1' ) . ' ' . mm( 'objects.title_2' ) ); ?></h2>
		</div>
		<div class="sticky-container-2 -a-p -s-p-repeat" string="progress" string-repeat="" string-self-disable="" string-id="sticky-container-2" string-enter-vp="top"<?php echo $v; ?>>
			<?php echo mm_grid_open( $s, '12', '6', 'sticky' ); ?>
				<?php echo mm_only( 'desktop', $desktop_text ); ?>
				<div class="button-wrap -a-to-bottom"<?php echo $v; ?>>
					<?php echo mm_button( array( 'text' => mm( 'objects.button' ), 'big' => true, 'href' => mm_url( mm( 'objects.link' ) ) ) ); ?>
				</div>
				<div class="sequesnce-nav" string-copy-from="sticky-container"<?php echo $v; ?>>
					<span class="place-name -h5 -a-to-bottom"<?php echo $v; ?>><?php echo esc_html( $names[0] ); ?></span>
					<nav<?php echo $v; ?>>
						<div class="order -h5 -a-to-top"<?php echo $v; ?>>
							<label<?php echo $v; ?>></label>
							<span<?php echo $v; ?>><span<?php echo $v; ?>>1</span><span<?php echo $v; ?>>/<?php echo count( $items ); ?></span></span>
						</div>
					</nav>
				</div>
			</div>
		</div>
	</div>
</section>
