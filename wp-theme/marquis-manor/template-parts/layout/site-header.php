<?php
/**
 * Fixed header (MainHeader.vue, scope 81ce8483). Classes -scrolled / -dark / -hidden are toggled by the
 * theme runtime.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

$v     = mm_v( '81ce8483' );
$words = mm_logo_words();
$logo  = '<span class="-h5 the"' . $v . '>' . esc_html( $words[0] ) . '</span>'
	. '<span class="-h5 obsidian"' . $v . '>' . esc_html( $words[1] ) . '</span>'
	. '<span class="-h5 assembly"' . $v . '>' . esc_html( $words[2] ) . '</span>'
	. '<span class="-mm"' . $v . '>' . esc_html( mm_s( 'brand.tagline' ) ) . '</span>';

$desktop_links = mm_button( array( 'extra' => 'places', 'text' => mm_s( 'header.places_label' ), 'reverse' => true, 'href' => mm_url( mm_s( 'header.places_link' ) ) ) )
	. '<span class="sep"' . $v . '></span>'
	. mm_button( array( 'extra' => 'objects', 'text' => mm_s( 'header.objects_label' ), 'reverse' => true, 'href' => mm_url( mm_s( 'header.objects_link' ) ) ) );
?>
<header<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<?php echo mm_row_open( '81ce8483' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		<?php if ( is_front_page() ) : ?>
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="-nl" data-mm-reload<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php echo $logo; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></a>
		<?php else : ?>
			<a<?php echo mm_link_attrs( home_url( '/' ), '-nl' ) . $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><?php echo $logo; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></a>
		<?php endif; ?>
		<?php echo mm_only( 'desktop', $desktop_links ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		<?php echo mm_button( array( 'extra' => 'request', 'text' => mm_s( 'header.request_label' ), 'reverse' => true, 'action' => 'toggle-form' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		<?php
		if ( function_exists( 'mm_wc_header_cart' ) ) {
			echo mm_wc_header_cart(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
		}
		?>
		<div class="menu-wrap"<?php echo $v; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
			<?php
			echo mm_button( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
				array(
					'extra'    => 'menu',
					'text'     => mm_s( 'header.menu_label' ),
					'action'   => 'toggle-menu',
					'children' => '<span class="menu-icon"' . $v . ' data-v-f52f19c3-s=""></span>',
					'attrs'    => array( 'aria-haspopup' => 'dialog' ),
				)
			);
			?>
		</div>
	</div>
</header>
