<?php
/**
 * Places › Features (PlacesFeatures.vue, scope 8f424a19).
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

$s     = '8f424a19';
$v     = mm_v( $s );
$items = mm_rows( 'features.items' );
?>
<section class="c-features" string="" string-repeat="" string-self-disable="" string-id="places-features" string-enter-vp="top"<?php echo mm_v( 'e3595c40' ) . $v; ?>>
	<div class="figure-map" string="progress"<?php echo $v; ?>>
		<?php echo mm_image( mm_img( 'features.figure' ), array( 'scope' => $s ) ); ?>
	</div>
	<?php echo mm_row_open( $s ); ?>
		<?php foreach ( $items as $i => $item ) : ?>
			<?php
			$n        = $i + 1;
			$type_cls = 3 === $n ? '-p-hp type -m-hm' : '-p-hp -m-hm type';
			$cap_cls  = 3 === $n ? '-i caption -m-m' : '-i -m-m caption';
			?>
			<div class="i i-<?php echo (int) $n; ?>"<?php echo 4 === $n ? ' string-copy-from="places-feature-fox"' : ''; ?><?php echo $v; ?>>
				<span class="number -h5 -m-h6"<?php echo $v; ?>><?php echo (int) $n; ?></span>
				<span class="<?php echo esc_attr( $type_cls ); ?>"<?php echo $v; ?>><?php echo esc_html( $item['type'] ); ?></span>
				<p class="<?php echo esc_attr( $cap_cls ); ?>"<?php echo $v; ?>><?php echo esc_html( $item['caption'] ); ?></p>
				<?php
				if ( 5 === $n ) {
					echo mm_image( mm_img( 'features.figure_5' ), array( 'scope' => $s ) );
				}
				?>
			</div>
		<?php endforeach; ?>
		<div class="fox" string="progress" string-id="places-feature-fox"<?php echo $v; ?>>
			<?php echo mm_image( mm_img( 'features.fox' ), array( 'scope' => $s, 'fit' => true ) ); ?>
		</div>
	</div>
	<svg class="places-features-path" viewBox="0 0 1440 1080" preserveAspectRatio="none"<?php echo $v; ?>>
		<linearGradient id="places-features-path-gradient" x1="0" y1="0" x2="0" y2="1"<?php echo $v; ?>>
			<stop offset="0" stop-color="#f0e9dd"<?php echo $v; ?>></stop>
			<stop offset=".25" stop-color="#c6a76a"<?php echo $v; ?>></stop>
			<stop offset="0.6" stop-color="#7b513620"<?php echo $v; ?>></stop>
			<stop offset="0.7" stop-color="#c6a76a40"<?php echo $v; ?>></stop>
			<stop offset="1" stop-color="#f1eade"<?php echo $v; ?>></stop>
		</linearGradient>
		<path fill="none" stroke="url(#places-features-path-gradient)" stroke-width="1" d="M847.8,0C1950.8,143.8,308.8,169.4,216.8,422.2c-92,252.7,1165,49.1,464,347.4-701,298.3,613-437.1,338,310.4" vector-effect="non-scaling-stroke"<?php echo $v; ?>></path>
	</svg>
</section>
