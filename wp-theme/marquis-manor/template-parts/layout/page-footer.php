<?php
/**
 * Page footer (MainFooter.vue, scope a41b36d1). Rendered as the last child of every page's <main>.
 *
 * Args: id (string-id suffix), home (bool, "-home" variant), scope (page scope id).
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

$args  = wp_parse_args( $args ?? array(), array( 'id' => 'footer', 'home' => false, 'scope' => '' ) );
$v     = mm_v( 'a41b36d1' );
$sid   = 'main-footer-' . $args['id'];
$words = mm_logo_words();
$copy  = array( 'string-copy-from' => $sid );
?>
<footer class="<?php echo $args['home'] ? 'page-footer -home' : 'page-footer'; ?>" string="progress" string-self-disable="" string-id="<?php echo esc_attr( $sid ); ?>" string-enter-vp="bottom" string-exit-vp="bottom"<?php echo mm_v( $args['scope'] ) . $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<span class="underlay"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>></span>
	<?php echo mm_row_open( 'a41b36d1', 'block' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		<span class="-mm no-so-me"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php mm_se( 'footer.no_social' ); ?></span>
		<span class="-hp independent"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php mm_se( 'footer.independent' ); ?></span>
		<span class="-h4 -m-h6 operating"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php echo mm_spans( mm_s( 'footer.operating' ), 'a41b36d1' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
		<nav<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php echo mm_nav_links( 'a41b36d1' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></nav>
		<span class="-m copy"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>© <span<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php echo esc_html( gmdate( 'Y' ) ); ?></span></span>
		<span class="-m expression"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php mm_se( 'footer.expression' ); ?></span>
		<?php if ( mm_s( 'footer.credits' ) ) : ?>
			<a href="<?php echo esc_url( mm_url( mm_s( 'footer.credits_url' ) ) ); ?>" rel="noopener noreferrer" target="_blank" class="-m credits"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php mm_se( 'footer.credits' ); ?></a>
		<?php endif; ?>
	</div>
	<?php echo mm_row_open( 'a41b36d1', 'after' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		<a<?php echo mm_link_attrs( home_url( '/' ), '-nl' ) . ' string-copy-from="' . esc_attr( $sid ) . '"' . $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
			<span class="-h5 the"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php echo esc_html( $words[0] ); ?></span>
			<span class="-h5 obsidian"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php echo esc_html( $words[1] ); ?></span>
			<span class="-h5 assembly"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php echo esc_html( $words[2] ); ?></span>
		</a>
		<span class="-m -m-lrg slash" string-copy-from="<?php echo esc_attr( $sid ); ?>"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>/</span>
		<p class="ip-1" string-copy-from="<?php echo esc_attr( $sid ); ?>"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php echo mm_rich( mm_s( 'footer.ip_1' ), 'a41b36d1' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></p>
		<p class="-m ip-2" string-copy-from="<?php echo esc_attr( $sid ); ?>"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php mm_se( 'footer.ip_2' ); ?></p>
		<?php echo mm_image( mm_simg( 'footer.figure' ), array( 'scope' => 'a41b36d1', 'attrs' => $copy ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
	</div>
	<?php echo mm_image( mm_simg( 'footer.stone' ), array( 'scope' => 'a41b36d1', 'class' => 'stone-3', 'attrs' => $copy ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
</footer>
