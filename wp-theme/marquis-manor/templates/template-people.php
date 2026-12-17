<?php
/**
 * Template Name: People
 *
 * People page (pages/people.vue, scope 59f76b32): welcome (2c3bce60), spotlight (24d6f4e3), CTA (599117dc).
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

get_header();

$page = mm_v( '59f76b32' );
$w    = mm_v( '2c3bce60' );
$a    = mm_v( '24d6f4e3' );
$c    = mm_v( '599117dc' );
?>
<main class="page people-page"<?php echo $page; ?>>
	<section class="c-welcome" string="progress" string-repeat="" string-id="people-welcome" string-self-disable="" string-enter-vp="top" string-exit-vp="top" data-header-color="dark"<?php echo $page . $w; ?>>
		<div class="figure-sculpture" string-copy-from="people-welcome"<?php echo $w; ?>>
			<?php echo mm_image( mm_img( 'welcome.image' ), array( 'scope' => '2c3bce60', 'fit' => true ) ); ?>
		</div>
		<?php echo mm_row_open( '2c3bce60' ); ?>
			<span class="-lrg tt-red" style="--dx:-0.25;--dy:1" aria-hidden="true" string="split" string-split="char[random(0,10)]" string-copy-from="people-welcome"<?php echo $w; ?>><?php mm_e( 'welcome.title' ); ?></span>
			<h1 class="screen-reader-text"><?php mm_e( 'welcome.title' ); ?></h1>
			<p class="-up -m-mm tt-1 -tac" string="split" string-split="line" string-copy-from="people-welcome"<?php echo $w; ?>><?php mm_e( 'welcome.tt_1' ); ?></p>
			<p class="-up -m-mm tt-2 -tac" string="split" string-split="line" string-copy-from="people-welcome"<?php echo $w; ?>><?php mm_e( 'welcome.tt_2' ); ?></p>
			<div class="cta -a-to-top" string="" string-copy-from="people-welcome"<?php echo $w; ?>>
				<?php echo mm_button( array( 'text' => mm( 'welcome.button' ), 'big' => true, 'action' => 'toggle-form' ) ); ?>
			</div>
		</div>
		<svg class="people-welcome-path" viewBox="0 0 1440 1080" preserveAspectRatio="none" string-copy-from="objects-welcome"<?php echo $w; ?>>
			<linearGradient id="people-welcome-path-gradient" x1="0" y1="0" x2="0" y2="1"<?php echo $w; ?>>
				<stop offset="0" stop-color="#f0e9dd"<?php echo $w; ?>></stop>
				<stop offset=".3" stop-color="#c6a76a"<?php echo $w; ?>></stop>
				<stop offset="0.6" stop-color="#f1eade"<?php echo $w; ?>></stop>
			</linearGradient>
			<path fill="none" stroke="url(#people-welcome-path-gradient)" stroke-width="1" d="M958.7,0c445.2,409.9-349.8,259.6-441.8,512.4-92,252.7,638,77.4-63,375.7-701,298.3,950.8-555.6,675.8,191.9" vector-effect="non-scaling-stroke"<?php echo $w; ?>></path>
		</svg>
	</section>

	<section class="c-about" string="" string-repeat="" string-id="people-about" string-enter-vp="top" data-header-color="light"<?php echo $page . $a; ?>>
		<span class="underlay"<?php echo $a; ?>></span>
		<?php echo mm_row_open( '24d6f4e3', '', array( 'string' => 'progress' ) ); ?>
			<div class="stone" string="spotlight"<?php echo $a; ?>>
				<img src="<?php echo esc_url( mm_img( 'about.stone' ) ); ?>" alt="<?php mm_se( 'brand.tagline' ); ?>"<?php echo $a; ?>>
				<?php echo mm_only( 'desktop', '<span class="hover-1"' . $a . '></span><span class="hover-2"' . $a . '></span>' ); ?>
			</div>
			<p class="subtitle -p-h6 -m-m" string="split|parallax" string-split="line" string-parallax="0.1"<?php echo $a; ?>><?php mm_e( 'about.subtitle' ); ?></p>
		</div>
		<svg class="people-about-path" viewBox="0 0 1440 1080" preserveAspectRatio="none" string-copy-from="objects-welcome"<?php echo $a; ?>>
			<linearGradient id="people-welcome-path-gradient" x1="0" y1="0" x2="0" y2="1"<?php echo $a; ?>>
				<stop offset="0" stop-color="#f1eade"<?php echo $a; ?>></stop>
				<stop offset=".5" stop-color="#7b5136"<?php echo $a; ?>></stop>
				<stop offset="1" stop-color="#151415"<?php echo $a; ?>></stop>
			</linearGradient>
			<path fill="none" stroke="url(#people-welcome-path-gradient)" stroke-width="1" d="M20,1057.5c378.7,164.8-183-634.6,410.8-288.6C1024.7,1114.8-104.6,113.8,497.1,477.1c601.7,363.4,1132.3-281.5,206.4-252.8C-222.4,253,625.6,440.3,1420,.1" vector-effect="non-scaling-stroke"<?php echo $a; ?>></path>
		</svg>
	</section>

	<section class="c-cta" string="" string-repeat="" string-id="places-cta" string-enter-vp="top"<?php echo $page . $c; ?>>
		<?php echo mm_row_open( '599117dc' ); ?>
			<?php echo mm_image( mm_img( 'cta.image' ), array( 'scope' => '599117dc', 'attrs' => array( 'string-copy-from' => 'main-footer' ) ) ); ?>
			<p class="-h4 -m-h6 subtitle" string="split" string-split="line"<?php echo $c; ?>><?php mm_e( 'cta.subtitle' ); ?></p>
			<div class="cta -a-to-top" string=""<?php echo $c; ?>>
				<span class="cta-label -hp"<?php echo $c; ?>><?php echo mm_spans( mm( 'cta.cta_label' ), '599117dc' ); ?></span>
				<?php echo mm_button( array( 'text' => mm( 'cta.cta_button' ), 'big' => true, 'action' => 'toggle-form' ) ); ?>
			</div>
		</div>
	</section>
	<?php get_template_part( 'template-parts/layout/page-footer', null, array( 'scope' => '59f76b32' ) ); ?>
</main>
<?php
get_footer();
