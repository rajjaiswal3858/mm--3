<?php
/**
 * First-run setup: creates the site's pages (with their templates), the static front page, the primary
 * menu and pretty permalinks. Safe to re-run: existing pages / menus are reused, never overwritten.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

/** Pages the design expects: slug => [ title, template file, content ]. */
function mm_required_pages() {
	return array(
		'home'                    => array( 'Home', '', '' ),
		'places'                  => array( 'Places', 'templates/template-places.php', '' ),
		'objects'                 => array( 'Objects', 'templates/template-objects.php', '' ),
		'people'                  => array( 'People', 'templates/template-people.php', '' ),
		'about'                   => array( 'About', 'templates/template-about.php', '' ),
		'imagine-possible-policy' => array( 'Imagine Possible Policy', '', mm_default_policy_content() ),
	);
}

/** Original policy copy (editable afterwards in the page editor). */
function mm_default_policy_content() {
	return <<<HTML
<h3>1. Scope</h3>
<p>This website operates as part of the Imagine Possible initiative developed by <a href="https://fiddle.digital/" target="_blank" rel="noopener">Fiddle.Digital</a>.</p>
<p>The initiative is an exploratory program. Certain interactive elements presented within this website, including forms and submission interfaces, may be non-operational and exist for conceptual or structural purposes only.</p>
<hr>
<h3>2. Data Collection</h3>
<p>This website does not collect, store, transmit, or process personal data submitted through non-operational interfaces.</p>
<p>Any form elements presented as part of the Imagine Possible initiative are not connected to active data processing systems unless explicitly stated otherwise.</p>
<hr>
<h3>3. Operational Interfaces</h3>
<p>Where functional services are introduced in the future, such services will be clearly identified. Separate terms or policies may apply where data processing becomes operational.</p>
<p>In the absence of such explicit notice, no personal data is collected through this website.</p>
<hr>
<h3>4. Use of Content</h3>
<p>All materials presented within the Imagine Possible initiative, including text, images, structural concepts, and object references, are part of an exploratory design program.</p>
<p>Content may evolve over time without prior notice.</p>
<hr>
<h3>5. Contact</h3>
<p>For general inquiries related to the initiative, contact information may be provided where applicable.</p>
<hr>
<div class="contacts"><a href="https://fiddle.digital/" target="_blank" rel="noopener">Fiddle.Digital</a><span>hello@fiddle.digital</span></div>
HTML;
}

/** Create missing pages, front page, menu and permalinks. Returns the number of pages created. */
function mm_run_setup() {
	$created = 0;
	$ids     = array();
	foreach ( mm_required_pages() as $slug => $page ) {
		list( $title, $template, $content ) = $page;
		$existing = get_page_by_path( $slug, OBJECT, 'page' );
		if ( $existing ) {
			$ids[ $slug ] = $existing->ID;
			continue;
		}
		$id = wp_insert_post(
			array(
				'post_type'    => 'page',
				'post_status'  => 'publish',
				'post_title'   => $title,
				'post_name'    => $slug,
				'post_content' => $content,
			)
		);
		if ( $id && ! is_wp_error( $id ) ) {
			if ( $template ) {
				update_post_meta( $id, '_wp_page_template', $template );
			}
			$ids[ $slug ] = $id;
			++$created;
		}
	}

	if ( ! empty( $ids['home'] ) && ! get_option( 'page_on_front' ) ) {
		update_option( 'show_on_front', 'page' );
		update_option( 'page_on_front', $ids['home'] );
	}

	// Pretty permalinks are required for the /places/-style URLs; only set when still on "Plain".
	if ( '' === get_option( 'permalink_structure' ) ) {
		update_option( 'permalink_structure', '/%postname%/' );
	}
	flush_rewrite_rules();

	// Primary menu.
	$locations = get_theme_mod( 'nav_menu_locations', array() );
	if ( empty( $locations['primary'] ) ) {
		$menu    = wp_get_nav_menu_object( 'Primary' );
		$menu_id = $menu ? $menu->term_id : wp_create_nav_menu( 'Primary' );
		if ( $menu_id && ! is_wp_error( $menu_id ) && ! $menu ) {
			$items = array(
				array( 'places', 'Places' ),
				array( 'objects', 'Objects' ),
				array( 'about', 'About' ),
				array( 'contacts', 'Contacts' ),
				array( 'people', 'People' ),
			);
			foreach ( $items as $pos => $item ) {
				list( $slug, $title ) = $item;
				$args = array(
					'menu-item-title'    => $title,
					'menu-item-classes'  => $slug,
					'menu-item-status'   => 'publish',
					'menu-item-position' => $pos + 1,
				);
				if ( isset( $ids[ $slug ] ) ) {
					$args['menu-item-object-id'] = $ids[ $slug ];
					$args['menu-item-object']    = 'page';
					$args['menu-item-type']      = 'post_type';
				} else {
					$args['menu-item-url']  = '#';
					$args['menu-item-type'] = 'custom';
				}
				wp_update_nav_menu_item( $menu_id, 0, $args );
			}
		}
		if ( $menu_id && ! is_wp_error( $menu_id ) ) {
			$locations['primary'] = $menu_id;
			set_theme_mod( 'nav_menu_locations', $locations );
		}
	}

	update_option( 'mm_setup_done', MM_VERSION );
	return $created;
}

add_action( 'after_switch_theme', 'mm_run_setup' );
