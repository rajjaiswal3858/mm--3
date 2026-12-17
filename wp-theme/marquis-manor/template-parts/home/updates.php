<?php
/**
 * Home › Updates (Updates.vue, scope 86cabee1): three image columns (prev / current / next) driven by
 * "updates-sequencer" and text slots that swap with word-split transitions. The text slots are
 * server-rendered for the initial state and re-rendered by the runtime (home-updates controller).
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

$s      = '86cabee1';
$v      = mm_v( $s );
$items  = mm_rows( 'updates.items' );
$n      = count( $items );
$active = 1 % max( 1, $n );
$data   = array_map(
	function ( $it ) {
		return array(
			'status'      => $it['status'],
			'title'       => $it['title'],
			'description' => $it['description'],
			'button'      => $it['button'],
		);
	},
	$items
);

/** One text slot (status / title / caption / button) for an item. */
$slot = function ( $slot_n, $item ) use ( $v ) {
	$text = function ( $value, $delay ) use ( $v ) {
		return '<span string="split" string-split="line|word" style="--t-delay:' . (int) $delay . '"' . $v . '>' . esc_html( $value ) . '</span>';
	};
	$out  = '<span class="update-status u-s-' . $slot_n . ' -hm -m-hp"' . $v . '>' . $text( $item['status'], 1 ) . '</span>';
	$out .= '<span class="update-title u-t-' . $slot_n . ' -m -up -m-h6"' . $v . '>' . $text( $item['title'], 2 ) . '</span>';
	$out .= '<p class="update-caption u-c-' . $slot_n . ' -mm -m-m"' . $v . '>' . $text( $item['description'], 3 ) . '</p>';
	$out .= '<div class="update-button u-b-' . $slot_n . '"' . $v . '>';
	if ( '' !== trim( $item['button'] ) ) {
		$out .= '<div' . $v . '>' . mm_button( array( 'text' => $item['button'], 'action' => 'toggle-form' ) ) . '</div>';
	}
	return $out . '</div>';
};
$offsets = array( 1, 0, $n - 1 );
?>
<section class="c-updates" data-mm-component="home-updates" data-items="<?php echo esc_attr( wp_json_encode( $data ) ); ?>"<?php echo mm_v( 'a76684eb' ) . $v; ?>>
	<?php echo mm_row_open( $s, 'figure-holder', array( 'string-copy-from' => 'connection-figure-w', 'string' => 'sequence', 'string-entering-duration' => 'updates-sequencer[50]', 'string-leaving-duration' => 'updates-sequencer[1500]', 'string-active-step' => 'updates-sequencer[' . $active . ']' ) ); ?>
		<span class="title -lrg" string="split|parallax" string-split="char[random(0,10)]" string-parallax="0.05"<?php echo $v; ?>><?php mm_e( 'updates.title' ); ?></span>
		<span class="subtitle -h5 -m-h6" string="parallax" string-parallax="0.1"<?php echo $v; ?>><?php mm_e( 'updates.subtitle' ); ?></span>
		<?php foreach ( $offsets as $col => $offset ) : ?>
			<?php
			$trigger = 1 === $offset ? 'updates-sequencer[prev|loop]' : ( $n - 1 === $offset && 0 !== $offset ? 'updates-sequencer[next|loop]' : '' );
			?>
			<div class="figure-sequence f-s-<?php echo (int) $col + 1; ?>" string-sequence-trigger="<?php echo esc_attr( $trigger ); ?>"<?php echo $v; ?>>
				<?php
				foreach ( $items as $i => $item ) {
					echo mm_image( mm_media_url( $item['image'] ), array( 'scope' => $s, 'fit' => true, 'alt' => $item['title'], 'attrs' => array( 'string' => 'sequence', 'string-sequence' => 'updates-sequencer[' . ( ( $i + $offset ) % $n ) . ']' ) ) );
				}
				if ( 0 === $col ) {
					echo mm_only( 'desktop', '<div class="prev-icon arrow"' . $v . '>' . mm_icon( 'icon-50_arrow-left', $s ) . '</div>' );
				}
				if ( 2 === $col ) {
					echo mm_only( 'desktop', '<div class="next-icon arrow"' . $v . '>' . mm_icon( 'icon-50_arrow-right', $s ) . '</div>' );
				}
				?>
			</div>
		<?php endforeach; ?>
		<?php
		foreach ( array( ( $active - 1 + $n ) % $n, $active, ( $active + 1 ) % $n ) as $k => $idx ) {
			echo $slot( $k + 1, $items[ $idx ] );
		}
		?>
		<nav class="sequence-nav -hm"<?php echo $v; ?>>
			<?php
			for ( $i = 0; $i < $n; $i++ ) {
				$d = abs( $i - $active );
				$d = $d > $n / 2 ? $n - $d : $d;
				$c = 0 === $d ? ' -active -state-active-main' : ( 1 === $d ? ' -state-active-neighbor' : '' );
				echo '<span class="num' . $c . '" string="sequence" string-sequence-trigger="updates-sequencer[' . $i . ']"' . $v . '><span' . $v . '>' . ( $i + 1 ) . '</span></span>';
			}
			?>
		</nav>
	</div>
</section>
