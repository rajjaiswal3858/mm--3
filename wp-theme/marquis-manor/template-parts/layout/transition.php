<?php
/**
 * Page-transition overlay. Rendered visible on every page load (it is the intro "loader"); the runtime
 * wipes it out once the page is ready and wipes it back in before navigating away.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

$words = mm_logo_words();
?>
<div class="page-transition" style="--top-position:0" data-mm-overlay>
	<div class="g">
		<span style="--order:1;--order-back:4"></span>
		<span style="--order:2;--order-back:3"></span>
		<span style="--order:3;--order-back:2"></span>
		<span style="--order:4;--order-back:1"></span>
	</div>
	<div class="t">
		<span>
			<span class="-h5 the" style="--order:1"><?php echo esc_html( $words[0] ); ?></span><span class="-h5 obsidian" style="--order:2">&nbsp;<?php echo esc_html( $words[1] ); ?></span><span class="-h5 assembly" style="--order:3">&nbsp;<?php echo esc_html( $words[2] ); ?></span>
		</span>
	</div>
</div>
<div class="m-transition-underlay" style="--top-position:0" data-mm-overlay-m></div>
