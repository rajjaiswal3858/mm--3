<?php
/**
 * Home › "The Connection" (Connection.vue, scope f3038ea5) — two root nodes like the original fragment.
 * The runtime sets string-offset-top to -25% below 1024px before StringTune starts.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

$s = 'f3038ea5';
$v = mm_v( $s );
?>
<div class="connection-figure" string="progress" string-key="--connection-progress" string-self-disable="" string-id="connection-figure" string-exit-el="top" string-offset-top="0%" string-easing="cubic-bezier(0.5,.5,0.4,0.8)" data-mm-mobile-offset="-25%"<?php echo $v; ?>>
	<div class="-w" data-header-color="light" string="" string-repeat="" string-id="connection-bg" string-enter-vp="top"<?php echo $v; ?>>
		<?php echo mm_image( mm_img( 'connection.image' ), array( 'scope' => $s, 'fit' => true, 'attrs' => array( 'string' => 'progress' ) ) ); ?>
		<svg class="connection-path" viewBox="0 0 1420 1080" preserveAspectRatio="none"<?php echo $v; ?>>
			<linearGradient id="connection-path-gradient" x1="0" y1="0" x2="1" y2="1"<?php echo $v; ?>>
				<stop offset="0" stop-color="#7b513660"<?php echo $v; ?>></stop>
				<stop offset=".5" stop-color="#f1eade00"<?php echo $v; ?>></stop>
				<stop offset="1" stop-color="#7b5136"<?php echo $v; ?>></stop>
			</linearGradient>
			<path fill="none" stroke="url(#connection-path-gradient)" stroke-width="1" d="M1420.1,454.2c-14-241-309-11-450,198-141,209-573-160-591-99-18,61,546-89,783-218,156.3-85.1,232,61,23,61S476.1,58.2,206.1,267.2C57.9,381.9-10.7,586.2.1,880.2" vector-effect="non-scaling-stroke"<?php echo $v; ?>></path>
		</svg>
		<svg class="connection-order" viewBox="0 0 880 880"<?php echo $v; ?>>
			<path d="M334.5,880h211l-67.8-70.3V71.1L545.5.8h-211l67.8,70.3v738.5l-67.8,70.4h0Z"<?php echo $v; ?>></path>
		</svg>
	</div>
</div>
<div class="s-wrapper"<?php echo $v; ?>>
	<section class="c-connection"<?php echo $v; ?>>
		<?php echo mm_row_open( $s, 'figure-holder' ); ?>
			<span class="title -lrg" string="split|parallax" string-split="char[random(0,10)]" string-parallax="-0.1"<?php echo $v; ?>><?php mm_e( 'connection.title' ); ?></span>
			<span class="article -h2 -m-h4 -a-to-bottom" string="parallax" string-parallax="-0.1"<?php echo $v; ?>><?php mm_e( 'connection.article' ); ?></span>
			<span class="label -hp"<?php echo $v; ?>><?php echo mm_spans( mm( 'connection.label' ), $s ); ?></span>
		</div>
		<?php echo mm_row_open( $s, '', array( 'data-header-color' => 'dark', 'data-header-debug' => 'true', 'string' => '', 'string-repeat' => '', 'string-self-disable' => '', 'string-id' => 'connection-description-w', 'string-enter-vp' => 'top' ) ); ?>
			<p class="caption c-1 -h4 -m-h5" string="split" string-split="line"<?php echo $v; ?>><span class="indent"<?php echo $v; ?>></span><?php mm_e( 'connection.caption_1' ); ?> </p>
			<p class="caption c-2 -h4 -m-h5" string="split" string-split="line"<?php echo $v; ?>> <?php mm_e( 'connection.caption_2' ); ?> </p>
			<?php echo mm_image( mm_img( 'connection.figure' ), array( 'scope' => $s ) ); ?>
		</div>
	</section>
</div>
