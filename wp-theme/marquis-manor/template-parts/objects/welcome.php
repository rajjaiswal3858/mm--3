<?php
/**
 * Objects › Welcome (ObjectsWelcome.vue, scope 263c9f6a). Desktop shows blurred + sharp composites;
 * below 1024px a single mobile composite is used and the progress offset becomes 0% (runtime).
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

$s    = '263c9f6a';
$v    = mm_v( $s );
$copy = array( 'string-copy-from' => 'objects-welcome' );
?>
<section class="c-welcome" string="progress" string-repeat="" string-id="objects-welcome" string-self-disable="" string-enter-vp="top" string-exit-vp="top" string-offset-top="-50%" data-mm-mobile-offset="0%" data-header-color="dark"<?php echo mm_v( 'e734a846' ) . $v; ?>>
	<div class="sticky-wrapper"<?php echo $v; ?>>
		<div class="sticky-holder"<?php echo $v; ?>>
			<?php
			echo mm_only( 'desktop', mm_image( mm_img( 'welcome.blurred' ), array( 'scope' => $s, 'fit' => true, 'class' => 'blured', 'attrs' => $copy ) ) . mm_image( mm_img( 'welcome.sharp' ), array( 'scope' => $s, 'fit' => true, 'class' => 'sharp', 'attrs' => $copy ) ) );
			echo mm_only( 'mobile', mm_image( mm_img( 'welcome.mobile' ), array( 'scope' => $s, 'fit' => true, 'class' => 'sharp', 'attrs' => $copy ) ) );
			?>
			<span class="title -lrg" string="split" string-split="char[random(0,10)]" string-copy-from="objects-welcome"<?php echo $v; ?>><?php mm_e( 'welcome.title_1' ); ?><span class="m-break"<?php echo $v; ?>></span><?php mm_e( 'welcome.title_2' ); ?></span>
			<h1 class="screen-reader-text"><?php echo esc_html( mm( 'welcome.title_1' ) . ' ' . mm( 'welcome.title_2' ) ); ?></h1>
			<?php echo mm_row_open( $s, '', $copy ); ?>
				<p class="-up -m-mm tt-1 -tac" string="split" string-split="line"<?php echo $v; ?>><?php mm_e( 'welcome.tt_1' ); ?></p>
				<p class="-up -m-mm tt-2 -tac" string="split" string-split="line"<?php echo $v; ?>><?php mm_e( 'welcome.tt_2' ); ?></p>
			</div>
			<svg class="objects-welcome-path" viewBox="0 0 1440 1080" preserveAspectRatio="none" string-copy-from="objects-welcome"<?php echo $v; ?>>
				<linearGradient id="objects-welcome-path-gradient" x1="0" y1="0" x2="0" y2="1"<?php echo $v; ?>>
					<stop offset="0" stop-color="#f1eade"<?php echo $v; ?>></stop>
					<stop offset=".5" stop-color="#c6a76a"<?php echo $v; ?>></stop>
					<stop offset="1" stop-color="#f1eade"<?php echo $v; ?>></stop>
				</linearGradient>
				<path fill="none" stroke="url(#objects-welcome-path-gradient)" stroke-width="1" d="M0,905.7C291,1634.7,657.7-336.8,214,245.7-110,671.2,233,23.1,802,9.8c195.6-4.6,555,182.9,328,583.1-62.6,110.4-140.3-92.5,310-86.1" vector-effect="non-scaling-stroke"<?php echo $v; ?>></path>
			</svg>
		</div>
	</div>
</section>
