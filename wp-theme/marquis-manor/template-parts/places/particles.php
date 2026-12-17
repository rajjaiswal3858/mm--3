<?php
/**
 * Places › particle slideshow (PlacesParticles.vue, scope c99041da + ImageCircleScatter.vue, 15ee1313).
 * 800vh section with a sticky WebGL2 canvas; scroll progress drives the scatter engine, engine events
 * drive the active place name / meta (runtime: places-particles controller).
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

$s      = 'c99041da';
$v      = mm_v( $s );
$places = mm_places();
$data   = array();
foreach ( $places as $p ) {
	$data[] = array(
		'name'    => $p['name'],
		'status'  => $p['status'],
		'caption' => $p['caption'],
		'usage'   => $p['usage'],
		'object'  => $p['object'],
		'src'     => mm_media_url( $p['image'] ),
	);
}
// Character offsets as server-rendered by the original (re-randomised client-side).
$offsets = array( array( -1, -0.5 ), array( -1, -0.5 ), array( 0.75, -0.25 ), array( 0, -0.25 ), array( -0.75, 0.25 ), array( 1, 1 ), array( 0.25, -0.25 ) );
$first   = $places[0];
?>
<section class="c-particles" string="progress" string-id="places-particles" string-enter-vp="top" string-exit-vp="bottom" data-mm-component="places-particles" data-places="<?php echo esc_attr( wp_json_encode( $data ) ); ?>"<?php echo mm_v( 'e3595c40' ) . $v; ?>>
	<div class="stick"<?php echo $v; ?>>
		<div class="scatter-container" style="--v70bc81ea:transparent" string-copy-from="places-welcome"<?php echo $v . mm_v( '15ee1313' ); ?>>
			<canvas class="webgl-canvas"<?php echo mm_v( '15ee1313' ); ?>></canvas>
		</div>
		<div class="path -h3 -m-h6"<?php echo $v; ?>>
			<span<?php echo $v; ?>></span>
			<?php foreach ( $places as $i => $p ) : ?>
				<div style="--order:<?php echo (int) $i; ?>" class="<?php echo 0 === $i ? '-active i' : 'i'; ?>"<?php echo $v; ?>><span<?php echo $v; ?>><?php echo (int) $i + 1; ?></span></div>
			<?php endforeach; ?>
		</div>
		<?php echo mm_row_open( $s ); ?>
			<span class="place-name -lrg -m-h1"<?php echo $v; ?>>
				<?php foreach ( $places as $i => $p ) : ?>
					<?php $o = $offsets[ $i % count( $offsets ) ]; ?>
					<span string="split" string-split="char[random(0,10)]" style="--dx:<?php echo esc_attr( $o[0] ); ?>;--dy:<?php echo esc_attr( $o[1] ); ?>" class="<?php echo 0 === $i ? '-active' : ''; ?>"<?php echo $v; ?>><?php echo esc_html( $p['name'] ); ?></span>
				<?php endforeach; ?>
			</span>
			<span class="-m status" style="--t-delay:0" data-mm-swap="status"<?php echo $v; ?>><?php echo esc_html( $first['status'] ); ?></span>
			<span class="-m caption" style="--t-delay:1" data-mm-swap="caption"<?php echo $v; ?>><?php echo esc_html( $first['caption'] ); ?></span>
			<span class="-m usage" style="--t-delay:2" data-mm-swap="usage"<?php echo $v; ?>><?php echo esc_html( $first['usage'] ); ?></span>
			<span class="-m object" style="--t-delay:3" data-mm-swap="object"<?php echo $v; ?>><?php echo esc_html( $first['object'] ); ?></span>
		</div>
	</div>
</section>
