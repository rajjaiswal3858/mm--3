<?php
/**
 * "Seek Admission" pop-up form (MainHeader.vue, scope 81ce8483), mounted by the runtime.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

$v = mm_v( '81ce8483' );
?>
<template data-mm-form>
	<div class="full-screen-form" string-isolation="" style="--top-position:0"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?> role="dialog" aria-modal="true">
		<span class="overlay" data-mm-action="toggle-form"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>></span>
		<div class="oy"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
			<?php echo mm_row_open( '81ce8483' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				<button class="button-close" data-mm-action="toggle-form"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><span class="-h2 -m-h4"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php mm_se( 'header.close_label' ); ?></span></button>
				<span class="close" data-mm-action="toggle-form"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>></span>
				<div class="underlay"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
					<div<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
						<?php echo mm_image( mm_simg( 'form.popup_image' ), array( 'scope' => '81ce8483', 'fit' => true, 'class' => 'i-c i-1', 'attrs' => array( 'string' => 'sequence', 'string-sequence-trigger' => 'admission-sequencer[0]' ) ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
					</div>
				</div>
				<form action="" novalidate string="form" string-id="admission-form-header" data-mm-admission="popup"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
					<span class="-h1 -m-h3 title"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
						<?php foreach ( mm_lines( mm_s( 'form.title' ) ) as $word ) : ?>
							<span string="split" string-split="char[random(0,10)]"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php echo esc_html( $word ); ?></span>
						<?php endforeach; ?>
					</span>
					<?php echo mm_admission_fields( true ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				</form>
			</div>
		</div>
	</div>
</template>
