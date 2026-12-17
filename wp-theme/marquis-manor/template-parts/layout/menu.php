<?php
/**
 * Full-screen navigation (MainHeader.vue, scope 81ce8483), mounted by the runtime on "Menu".
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

$v = mm_v( '81ce8483' );
?>
<template data-mm-menu>
	<div class="full-screen-menu" string-isolation="" style="--top-position:0"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?> role="dialog" aria-modal="true">
		<span class="overlay" data-mm-action="toggle-menu"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>></span>
		<div class="oy"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
			<?php echo mm_row_open( '81ce8483' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				<button class="button-close" data-mm-action="toggle-menu"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><span class="-h2 -m-h4"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php mm_se( 'header.close_label' ); ?></span></button>
				<span class="close" data-mm-action="toggle-menu"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>></span>
				<div class="underlay"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><div<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>></div></div>
				<nav<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
					<div class="guy"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
						<?php echo mm_image( mm_simg( 'header.menu_image' ), array( 'scope' => '81ce8483' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
						<span class="-h5 -m-hp" string="split" string-split="char[random(0,10)]"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php mm_se( 'header.menu_title' ); ?></span>
					</div>
					<?php
					echo mm_only( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
						'mobile',
						'<a' . mm_link_attrs( home_url( '/' ), '-h0 -mid-h1 -m-h2 -nl back-home' ) . ' style="--l-delay:1" string="split" string-split="char" data-mm-close-menu' . $v . '>' . esc_html( mm_s( 'header.home_label' ) ) . '</a>'
					);
					echo mm_nav_links( '81ce8483', true ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
					?>
				</nav>
			</div>
		</div>
	</div>
</template>
