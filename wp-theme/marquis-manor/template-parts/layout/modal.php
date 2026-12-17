<?php
/**
 * "Thank you" submission modal (mounted by the runtime after a successful admission request).
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
?>
<template data-mm-modal>
	<div class="submission-modal" string-isolation="" role="dialog" aria-modal="true">
		<span class="overlay" data-mm-action="close-modal"></span>
		<div class="content">
			<span class="-h3"><?php mm_se( 'form.modal_title' ); ?></span>
			<p class="tt-1"><?php echo mm_rich( mm_s( 'form.modal_text_1' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></p>
			<p class="tt-2"><?php echo mm_rich( mm_s( 'form.modal_text_2' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></p>
			<?php echo mm_button( array( 'text' => mm_s( 'form.modal_close' ), 'big' => true, 'action' => 'close-modal' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		</div>
	</div>
</template>
