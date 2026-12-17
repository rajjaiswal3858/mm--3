<?php
/**
 * Home › Admission (Admission.vue, scope 4b3f08f7): cross-fading image pairs (auto-advance every 6s,
 * paused on hover) and the admission form (validated by StringTune, submitted by the runtime).
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

$s      = '4b3f08f7';
$v      = mm_v( $s );
$images = mm_rows( 'admission.images' );
?>
<section class="c-admission" string="" string-repeat="" string-id="admission" data-header-color="dark" data-mm-component="home-admission"<?php echo mm_v( 'a76684eb' ) . $v; ?>>
	<div class="sequence-canvas" string="sequence" string-leaving-duration="admission-sequencer[3000]" string-entering-duration="admission-sequencer[0]" string-active-step="admission-sequencer[0]"<?php echo $v; ?>>
		<?php
		// Class pattern of the original: i-1, i-2, i-2 (blurred) then i-c i-1, i-c i-2, i-c i-2 (sharp).
		foreach ( array( 'blurred' => 'i', 'sharp' => 'i-c' ) as $field => $base ) {
			foreach ( $images as $i => $pair ) {
				echo mm_image( mm_media_url( $pair[ $field ] ), array( 'scope' => $s, 'fit' => true, 'class' => $base . ' ' . ( 0 === $i ? 'i-1' : 'i-2' ), 'attrs' => array( 'string' => 'sequence', 'string-sequence-trigger' => 'admission-sequencer[' . $i . ']' ) ) );
			}
		}
		?>
	</div>
	<svg class="addmission-path" viewBox="0 0 1440 1080" preserveAspectRatio="none"<?php echo $v; ?>>
		<linearGradient id="addmission-path-gradient" x1="0" y1="0" x2="0" y2="1"<?php echo $v; ?>>
			<stop offset="0" stop-color="#f1eade"<?php echo $v; ?>></stop>
			<stop offset=".35" stop-color="#fff"<?php echo $v; ?>></stop>
			<stop offset="0.7" stop-color="#fff"<?php echo $v; ?>></stop>
			<stop offset="1" stop-color="#f1eade"<?php echo $v; ?>></stop>
		</linearGradient>
		<path fill="none" stroke="url(#addmission-path-gradient)" stroke-width="1" d="M545.1,144c-1556.1,171,838.3,414,874.4,310,20.7-59.5-656.2,120-1036.9,41s951.1,62,596,441" vector-effect="non-scaling-stroke"<?php echo $v; ?>></path>
	</svg>
	<div class="title"<?php echo $v; ?>>
		<span class="-lrg-max" style="--dx:0.25;--dy:-1" aria-hidden="true" string="split" string-split="char[random(0,10)]"<?php echo $v; ?>><?php mm_e( 'admission.title' ); ?></span>
		<h2 class="screen-reader-text"><?php mm_e( 'admission.title' ); ?></h2>
	</div>
	<?php echo mm_row_open( $s, '', array( 'string' => 'sequence' ) ); ?>
		<form action="" novalidate string="form" string-id="admission-form" data-mm-admission="inline"<?php echo $v; ?>>
			<?php echo mm_admission_fields( false ); ?>
		</form>
	</div>
</section>
