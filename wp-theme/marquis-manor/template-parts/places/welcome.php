<?php
/**
 * Places › Welcome (PlacesWelcome.vue, scope 29826783) with the lazy walk-through video (BaseVideo.vue).
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

$s     = '29826783';
$v     = mm_v( $s );
$video = mm_media_url( mm( 'welcome.video' ) );
?>
<section class="c-welcome" string="progress" string-repeat="" string-id="places-welcome" string-self-disable="" string-enter-vp="top" string-exit-vp="top" data-header-color="dark"<?php echo mm_v( 'e3595c40' ) . $v; ?>>
	<svg class="places-welcome-path" viewBox="0 0 1440 1080" preserveAspectRatio="none"<?php echo $v; ?>>
		<linearGradient id="places-welcome-path-gradient" x1="0" y1="0" x2="1" y2="0"<?php echo $v; ?>>
			<stop offset="0" stop-color="#f1eade"<?php echo $v; ?>></stop>
			<stop offset=".5" stop-color="#c6a76a"<?php echo $v; ?>></stop>
			<stop offset="1" stop-color="#f1eade"<?php echo $v; ?>></stop>
		</linearGradient>
		<path fill="none" stroke="url(#places-welcome-path-gradient)" stroke-width="1" d="M0,1070.2c246-1389.9,431-530.3,403-229.7-63.1,677.8-94-723.7,475-742.8,195.6-6.6,141-314-86,264.2-62.6,159.5,197.7-298.2,648-289.1" vector-effect="non-scaling-stroke"<?php echo $v; ?>></path>
	</svg>
	<?php echo mm_row_open( $s ); ?>
		<span class="title -lrg" style="--dx:0.25;--dy:-1" string="split" string-split="char[random(0,10)]" string-copy-from="places-welcome"<?php echo $v; ?>><?php mm_e( 'welcome.title' ); ?></span>
		<h1 class="screen-reader-text"><?php mm_e( 'welcome.title' ); ?></h1>
		<div class="video-wrap" string-copy-from="places-welcome" data-mm-video="<?php echo esc_url( $video ); ?>"<?php echo $v . mm_v( '32fe59fd' ); ?>>
			<video muted playsinline loop preload="none"<?php echo mm_v( '32fe59fd' ); ?>></video>
		</div>
		<p class="-h4 -m-h6 subtitle" string="split" string-split="line" string-copy-from="places-welcome"<?php echo $v; ?>><?php mm_e( 'welcome.subtitle' ); ?></p>
		<p class="p-1 -m-m" string="split" string-split="line"<?php echo $v; ?>><?php mm_e( 'welcome.text' ); ?></p>
	</div>
</section>
