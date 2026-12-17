<?php
/**
 * Home › Welcome (Welcome.vue, scope 6c6a6d99): split title, spotlight stone, scroll-driven arch.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

$s = '6c6a6d99';
$v = mm_v( $s );
?>
<section class="c-welcome" string="progress" string-id="welcome" string-self-disable="" string-enter-vp="top" data-header-color="light" data-mm-component="home-welcome"<?php echo mm_v( 'a76684eb' ) . $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<svg width="0" height="0"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
		<defs<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
			<clipPath id="arch" clipPathUnits="objectBoundingBox"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
				<path d="M 0 1 L 0 0.75 Q 0.5 0 1 0.75 L 1 1 Z" data-mm-arch<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>></path>
			</clipPath>
		</defs>
	</svg>
	<?php echo mm_row_open( $s ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		<span class="-lrg title line-1" aria-hidden="true" string="split" string-split="char[random(0,10)]"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php mm_e( 'welcome.line_1' ); ?></span>
		<span class="-lrg title line-2" aria-hidden="true" string="split" string-copy-from="welcome" string-split="char[random(0,10)]"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php mm_e( 'welcome.line_2' ); ?></span>
		<span class="-lrg title line-3" aria-hidden="true" string="split" string-copy-from="welcome" string-split="char[random(0,10)]"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php mm_e( 'welcome.line_3' ); ?></span>
		<h1 class="screen-reader-text"><?php echo esc_html( trim( mm( 'welcome.line_1' ) . ' ' . mm( 'welcome.line_2' ) . ' ' . mm( 'welcome.line_3' ) ) ); ?></h1>
		<p class="-mm line-1-m -a-to-top" style="--l-delay:0.3" string=""<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php echo mm_br_lines( mm( 'welcome.note_1' ), $s ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></p>
		<p class="-mm line-2-m -a-to-top" style="--l-delay:0.45" string=""<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php echo mm_br_lines( mm( 'welcome.note_2' ), $s ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></p>
		<div class="cta -a-to-top" style="--l-delay:0.6" string=""<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
			<span class="cta-label -hp"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php echo mm_spans( mm( 'welcome.cta_label' ), $s ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
			<?php echo mm_button( array( 'text' => mm( 'welcome.cta_button' ), 'big' => true, 'action' => 'toggle-form' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		</div>
		<div class="stone" string="spotlight" string-copy-from="welcome"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
			<img src="<?php echo esc_url( mm_img( 'welcome.stone' ) ); ?>" alt="<?php mm_se( 'brand.tagline' ); ?>"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
			<?php echo mm_only( 'desktop', '<span class="hover-1"' . $v . '></span><span class="hover-2"' . $v . '></span>' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		</div>
		<?php echo mm_image( mm_img( 'welcome.image_places' ), array( 'scope' => $s, 'fit' => true, 'class' => 'places', 'attrs' => array( 'string-copy-from' => 'welcome' ) ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		<?php echo mm_image( mm_img( 'welcome.image_items' ), array( 'scope' => $s, 'fit' => true, 'class' => 'items', 'attrs' => array( 'string-copy-from' => 'welcome' ) ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
	</div>
	<svg class="welcome-path" viewBox="0 0 1440 1080" preserveAspectRatio="none" string="cursor"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
		<linearGradient id="welcome-path-gradient" x1="0" y1="0" x2="0" y2="1"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
			<stop offset="0" stop-color="#A68773"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>></stop>
			<stop offset=".5" stop-color="#9FAF9B"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>></stop>
			<stop offset="1" stop-color="#151415"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>></stop>
		</linearGradient>
		<path fill="none" stroke="url(#welcome-path-gradient)" stroke-width="1" d="M859,0c513,94.4,377,448.9-79,595.4-424,136.3-685,299.7-263,484.6" vector-effect="non-scaling-stroke"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>></path>
	</svg>
</section>
