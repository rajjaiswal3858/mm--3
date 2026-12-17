<?php
/**
 * Template Name: About
 *
 * About page (pages/about.vue, scope 431658d2): welcome (3d2952d6), brief with the travelling text ring
 * (5662d5ad), "operates" scroll-revealed phrase (e3b67d9c).
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- markup helpers return escaped HTML.

get_header();

$page = mm_v( '431658d2' );
$w    = mm_v( '3d2952d6' );
$b    = mm_v( '5662d5ad' );
$o    = mm_v( 'e3b67d9c' );
$ring = ' ' . mm( 'brief.ring' ) . ' ';
?>
<main class="page about-page"<?php echo $page; ?>>
	<section class="c-welcome" string="progress" string-id="about_welcome" string-self-disable="" string-enter-vp="top" data-header-color="dark"<?php echo $page . $w; ?>>
		<?php echo mm_row_open( '3d2952d6' ); ?>
			<span class="-lrg title line-1" aria-hidden="true" string="split" string-split="char[random(0,10)]"<?php echo $w; ?>><?php mm_e( 'welcome.line_1' ); ?></span>
			<span class="-lrg title line-2" aria-hidden="true" string="split" string-copy-from="about_welcome" string-split="char[random(0,10)]"<?php echo $w; ?>><?php mm_e( 'welcome.line_2' ); ?></span>
			<span class="-lrg title line-3" aria-hidden="true" string="split" string-copy-from="about_welcome" string-split="char[random(0,10)]"<?php echo $w; ?>><?php mm_e( 'welcome.line_3' ); ?></span>
			<h1 class="screen-reader-text"><?php echo esc_html( trim( mm( 'welcome.line_1' ) . ' ' . mm( 'welcome.line_2' ) . ' ' . mm( 'welcome.line_3' ) ) ); ?></h1>
		</div>
		<?php echo mm_image( mm_img( 'welcome.image' ), array( 'scope' => '3d2952d6', 'attrs' => array( 'string-copy-from' => 'about_welcome' ) ) ); ?>
		<svg class="about-welcome-path" viewBox="0 0 1440 1080" preserveAspectRatio="none"<?php echo $w; ?>>
			<linearGradient id="about-welcome-path-gradient" x1="0" y1="0" x2="1" y2="0"<?php echo $w; ?>>
				<stop offset="0" stop-color="#f1eade"<?php echo $w; ?>></stop>
				<stop offset=".5" stop-color="#c6a76a"<?php echo $w; ?>></stop>
				<stop offset="1" stop-color="#f1eade"<?php echo $w; ?>></stop>
			</linearGradient>
			<path fill="none" stroke="url(#about-welcome-path-gradient)" stroke-width="1" d="M0,514.2C247,1278.2,253-290.3,225,62.5c-27.5,347.1,58,698.4,253,873.5,182.8,164.2,572.2,213.6,592-62.4,32-444.9-488.6-579.4-470-532.6,33,83.1,266-379.8,840-83.1" vector-effect="non-scaling-stroke"<?php echo $w; ?>></path>
		</svg>
	</section>

	<section class="c-brief" data-mm-component="about-brief"<?php echo $page . $b; ?>>
		<div class="figure-map" string="progress"<?php echo $b; ?>>
			<?php echo mm_image( mm_img( 'brief.figure' ), array( 'scope' => '5662d5ad' ) ); ?>
		</div>
		<?php echo mm_row_open( '5662d5ad' ); ?>
			<p class="caption c-1 -h2 -m-h4" string="split" string-split="line"<?php echo $b; ?>><span class="indent"<?php echo $b; ?>></span><?php mm_e( 'brief.caption' ); ?></p>
			<p class="-h4 -m-h6 subtitle" string="split" string-split="line"<?php echo $b; ?>><?php mm_e( 'brief.subtitle' ); ?></p>
			<p class="p-1 -m" string="split" string-split="line"<?php echo $b; ?>><?php mm_e( 'brief.p_1' ); ?></p>
			<span class="-m -m-mm -up -l"<?php echo $b; ?>><?php mm_e( 'brief.label_l' ); ?></span>
			<span class="-m -m-mm -up -r"<?php echo $b; ?>><?php mm_e( 'brief.label_r' ); ?></span>
			<?php echo mm_image( mm_img( 'brief.item' ), array( 'scope' => '5662d5ad', 'class' => 'item' ) ); ?>
			<div class="title-path" string="progress" string-id="about-brief" string-self-disable=""<?php echo $b; ?>>
				<svg class="about-brief_title" viewBox="0 0 2 3"<?php echo $b; ?>>
					<defs<?php echo $b; ?>>
						<path id="about-brief_title-curve" d="M 0 2 L 0 1 Q 0 0 1 0 Q 2 0 2 1 L 2 2 Q 2 3 1 3 Q 0 3 0 2 Z" fill="none" stroke="red" stroke-width="1" vector-effect="non-scaling-stroke"<?php echo $b; ?>></path>
					</defs>
					<text class="curve-text"<?php echo $b; ?>>
						<textPath href="#about-brief_title-curve" startOffset="0%" data-mm-ring="a"<?php echo $b; ?>><?php echo esc_html( $ring ); ?></textPath>
						<textPath href="#about-brief_title-curve" startOffset="-100%" data-mm-ring="b"<?php echo $b; ?>><?php echo esc_html( $ring ); ?></textPath>
					</text>
				</svg>
			</div>
			<span class="lines"<?php echo $b; ?>></span>
			<span class="-m ending"<?php echo $b; ?>><?php mm_e( 'brief.ending' ); ?></span>
		</div>
	</section>

	<section class="c-operates"<?php echo $page . $o; ?>>
		<?php echo mm_row_open( 'e3b67d9c' ); ?>
			<p class="-h2 -m-h4 subtitle" string="split" string-split="line"<?php echo $o; ?>><?php mm_e( 'operates.subtitle' ); ?></p>
			<span class="-h2 -m-h4 -tac trail" string="progress"<?php echo $o; ?>>
				<?php foreach ( mm_lines( mm( 'operates.trail' ) ) as $i => $phrase ) : ?>
					<span style="--i:<?php echo (int) $i; ?>"<?php echo $o; ?>><?php echo esc_html( $phrase ); ?></span>
				<?php endforeach; ?>
			</span>
		</div>
	</section>
	<?php get_template_part( 'template-parts/layout/page-footer', null, array( 'id' => 'about', 'home' => true, 'scope' => '431658d2' ) ); ?>
</main>
<?php
get_footer();
