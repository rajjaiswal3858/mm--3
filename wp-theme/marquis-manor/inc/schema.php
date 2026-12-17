<?php
/**
 * Editable content definitions.
 *
 * Every piece of copy and imagery in the design is declared here with its default value (the original
 * site's content). Page fields are stored per page in the `_mm_content` post meta; global fields in the
 * `mm_settings` option. Keys are addressed as "section.field" (e.g. `welcome.line_1`).
 *
 * Field types:
 *   text      single line                       textarea  plain multi-line text
 *   lines     one item per line (rendered as separate spans / line breaks)
 *   rich      limited inline HTML (a, br, span, em, strong)
 *   image     media library attachment (default: path inside the theme's /assets)
 *   video     media library attachment (default: path inside the theme's /assets)
 *   url       URL or site-relative path           email     e-mail address
 *   checkbox  on/off                            repeater  list of rows with sub-fields
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

/** Field factory. */
function mm_f( $type, $label, $default = '', $extra = array() ) {
	return array_merge(
		array(
			'type'    => $type,
			'label'   => $label,
			'default' => $default,
		),
		$extra
	);
}

/** Shared CTA label used on several sections. */
function mm_default_cta_label() {
	return "Commitment\nPrecedes\nEntry /";
}

/**
 * Page templates that carry designed sections, keyed by slug.
 * `file` is the template file (relative to the theme), `home` marks the static front page.
 */
function mm_page_templates() {
	return array(
		'home'    => array( 'label' => __( 'Home', 'marquis-manor' ), 'file' => 'front-page.php' ),
		'places'  => array( 'label' => __( 'Places', 'marquis-manor' ), 'file' => 'templates/template-places.php' ),
		'objects' => array( 'label' => __( 'Objects', 'marquis-manor' ), 'file' => 'templates/template-objects.php' ),
		'people'  => array( 'label' => __( 'People', 'marquis-manor' ), 'file' => 'templates/template-people.php' ),
		'about'   => array( 'label' => __( 'About', 'marquis-manor' ), 'file' => 'templates/template-about.php' ),
	);
}

/** Page section schemas. */
function mm_page_schema( $template ) {
	$schemas = array(
		'home'    => array(
			'welcome'      => array(
				'title'  => 'Hero',
				'fields' => array(
					'line_1'        => mm_f( 'text', 'Title line 1', 'Nothing' ),
					'line_2'        => mm_f( 'text', 'Title line 2', 'Shown' ),
					'line_3'        => mm_f( 'text', 'Title line 3', 'First' ),
					'note_1'        => mm_f( 'lines', 'Left note', "Coordinates\nWithheld" ),
					'note_2'        => mm_f( 'lines', 'Right note', "A Private Assembly\nfor Makers" ),
					'cta_label'     => mm_f( 'lines', 'CTA label (one word per line)', mm_default_cta_label() ),
					'cta_button'    => mm_f( 'text', 'CTA button', 'Seek Admission' ),
					'stone'         => mm_f( 'image', 'Spotlight stone', 'images/home/stone.webp' ),
					'image_places'  => mm_f( 'image', 'Arch image (left)', 'images/offices/6.webp' ),
					'image_items'   => mm_f( 'image', 'Arch image (right)', 'images/offices/7.webp' ),
				),
			),
			'places'       => array(
				'title'       => 'Explore Places (gallery)',
				'description' => 'Place names and images come from Appearance → Theme Settings → Places.',
				'fields'      => array(
					'title_1' => mm_f( 'text', 'Title line 1', 'Explore' ),
					'title_2' => mm_f( 'text', 'Title line 2', 'Places' ),
					'caption' => mm_f( 'lines', 'Caption (one word group per line)', "Not\nEverything\nis Visible" ),
					'relief'  => mm_f( 'image', 'WebGL relief texture (desktop)', 'images/home/stone-wall.webp' ),
				),
			),
			'places_after' => array(
				'title'  => 'Not on a map',
				'fields' => array(
					'title'      => mm_f( 'lines', 'Title (one line per row)', "You Won’t\nFind Them\non a Map" ),
					'subtitle'   => mm_f( 'text', 'Subtitle', 'These places aren’t broadly announced.' ),
					'caption'    => mm_f( 'rich', 'Caption', 'There are <span class="-h5">7</span> in operation at the moment, each established within a specific context and maintained with discretion. Their presence is intentional, shaped by location rather than visibility. Access is considered, not assumed.' ),
					'cta_label'  => mm_f( 'lines', 'CTA label', "See if\nNearby /" ),
					'cta_button' => mm_f( 'text', 'CTA button', 'Seek Admission' ),
					'figure'     => mm_f( 'image', 'Figure map', 'images/home/figure-map.webp' ),
					'stone'      => mm_f( 'image', 'Stone', 'images/home/stone-2.webp' ),
				),
			),
			'objects'      => array(
				'title'  => 'Origin Objects (card stack)',
				'fields' => array(
					'title_1' => mm_f( 'text', 'Title word 1', 'Origin' ),
					'title_2' => mm_f( 'text', 'Title word 2', 'Objects' ),
					'tt_1'    => mm_f( 'text', 'Text 1', 'These items are formed within the places themselves.' ),
					'tt_2'    => mm_f( 'text', 'Text 2', 'Each originates on site, shaped by material, process, and circumstance.' ),
					'tt_3'    => mm_f( 'text', 'Text 3', 'Once completed, they leave their point of origin and circulate independently.' ),
					'button'  => mm_f( 'text', 'Button', 'Explore Objects' ),
					'link'    => mm_f( 'url', 'Button link', '/objects/' ),
					'items'   => mm_f(
						'repeater',
						'Objects (exactly 4)',
						array(
							array( 'image' => 'images/objects-init/object-4.webp', 'label' => '(V) The Fox Spirit' ),
							array( 'image' => 'images/objects-init/object-1.webp', 'label' => '(III) The Guardian' ),
							array( 'image' => 'images/objects-init/object-2.webp', 'label' => '(VI) The Elder' ),
							array( 'image' => 'images/objects-init/object-3.webp', 'label' => '(I) The Rabbit Keeper' ),
						),
						array(
							'fixed' => 4,
							'sub'   => array(
								'image' => mm_f( 'image', 'Image' ),
								'label' => mm_f( 'text', 'Label' ),
							),
						)
					),
				),
			),
			'connection'   => array(
				'title'  => 'The Connection',
				'fields' => array(
					'image'     => mm_f( 'image', 'Pinned background image', 'images/offices/1.webp' ),
					'title'     => mm_f( 'text', 'Title', 'Connection' ),
					'article'   => mm_f( 'text', 'Article', 'The' ),
					'label'     => mm_f( 'lines', 'Label', "Item Shown\nat Point\nof Origin." ),
					'caption_1' => mm_f( 'textarea', 'Caption 1', 'Places and Items are not separate. Each item originates within a specific place, shaped by its conditions, materials, and use.' ),
					'caption_2' => mm_f( 'textarea', 'Caption 2', 'Once removed, the item continues independently, carrying its point of origin without representing it directly.' ),
					'figure'    => mm_f( 'image', 'Figure', 'images/guys/g-1.webp' ),
				),
			),
			'updates'      => array(
				'title'  => 'Updates',
				'fields' => array(
					'title'    => mm_f( 'text', 'Title', 'Updates' ),
					'subtitle' => mm_f( 'text', 'Subtitle', 'Now Forming' ),
					'items'    => mm_f(
						'repeater',
						'Updates (3 or more)',
						array(
							array( 'status' => 'Place status', 'title' => 'Lower Hall – Operational', 'description' => 'Lower Hall has entered active operation and is now maintained on a regular cycle.', 'image' => 'images/home/updates/1.webp', 'button' => '' ),
							array( 'status' => 'Item release', 'title' => 'Item II – In Circulation', 'description' => 'Item 02 has been released externally and is now circulating beyond its point of origin.', 'image' => 'images/home/updates/2.webp', 'button' => '' ),
							array( 'status' => 'Formation / Process', 'title' => 'Interior V – Forming', 'description' => 'Work continues on Interior 05. Conditions are being refined prior to use.', 'image' => 'images/home/updates/3.webp', 'button' => '' ),
							array( 'status' => 'Admission-related', 'title' => 'Admission Cycle – Open', 'description' => 'A limited admission review period is currently underway.', 'image' => 'images/home/updates/4.webp', 'button' => 'Seek Admission' ),
							array( 'status' => 'System / structural change', 'title' => 'Operational Adjustment', 'description' => 'Changes to one location are in progress. No disruption expected.', 'image' => 'images/home/updates/5.webp', 'button' => '' ),
						),
						array(
							'min' => 3,
							'sub' => array(
								'status'      => mm_f( 'text', 'Status' ),
								'title'       => mm_f( 'text', 'Title' ),
								'description' => mm_f( 'textarea', 'Description' ),
								'image'       => mm_f( 'image', 'Image' ),
								'button'      => mm_f( 'text', 'Button text (opens the admission form; leave empty for none)' ),
							),
						)
					),
				),
			),
			'people'       => array(
				'title'  => 'Formed by People',
				'fields' => array(
					'title'   => mm_f( 'lines', 'Title (one word per line)', "Formed\nby\nPeople…" ),
					'stone'   => mm_f( 'text', 'Engraved word', 'People' ),
					'image'   => mm_f( 'image', 'Arch silhouette', 'images/home/people-silhouette.webp' ),
					'caption' => mm_f( 'textarea', 'Caption', 'These places and items are shaped by a small group of people working across locations and disciplines.' ),
					'ending'  => mm_f( 'text', 'Ending', 'Their involvement is ongoing and collaborative.' ),
				),
			),
			'admission'    => array(
				'title'       => 'Admission',
				'description' => 'Form labels are shared with the header pop-up form (Theme Settings → Admission form).',
				'fields'      => array(
					'title'  => mm_f( 'text', 'Title', 'Admission' ),
					'images' => mm_f(
						'repeater',
						'Background pairs (exactly 3)',
						array(
							array( 'blurred' => 'images/main/admission-1-blured.webp', 'sharp' => 'images/main/admission-1.webp' ),
							array( 'blurred' => 'images/main/admission-2-blured.webp', 'sharp' => 'images/main/admission-2.webp' ),
							array( 'blurred' => 'images/main/admission-3-blured.webp', 'sharp' => 'images/main/admission-3.webp' ),
						),
						array(
							'fixed' => 3,
							'sub'   => array(
								'blurred' => mm_f( 'image', 'Blurred' ),
								'sharp'   => mm_f( 'image', 'Sharp' ),
							),
						)
					),
				),
			),
		),
		'places'  => array(
			'welcome'  => array(
				'title'  => 'Welcome',
				'fields' => array(
					'title'    => mm_f( 'text', 'Title', 'Places' ),
					'video'    => mm_f( 'video', 'Walk-through video (MP4)', 'videos/walk-through.mp4' ),
					'subtitle' => mm_f( 'text', 'Subtitle', 'Places are controlled environments established for ongoing work.' ),
					'text'     => mm_f( 'text', 'Text', 'Each operates within a specific context and is maintained independently.' ),
				),
			),
			'particles' => array(
				'title'       => 'Particle slideshow',
				'description' => 'Names, statuses, captions and images come from Theme Settings → Places.',
				'fields'      => array(),
			),
			'features' => array(
				'title'  => 'Features',
				'fields' => array(
					'figure' => mm_f( 'image', 'Figure map', 'images/home/figure-map.webp' ),
					'items'  => mm_f(
						'repeater',
						'Features (exactly 5)',
						array(
							array( 'type' => 'These places aren’t broadly announced', 'caption' => 'Their presence is intentional.' ),
							array( 'type' => 'Each place operates under specific conditions', 'caption' => 'Their presence is intentional.' ),
							array( 'type' => 'No place functions as a public venue', 'caption' => 'They are maintained for work, not attendance.' ),
							array( 'type' => 'There are currently seven places in operation', 'caption' => 'Not all are active at the same time.' ),
							array( 'type' => 'Some places give rise to objects formed on site', 'caption' => 'Not every place produces an object.' ),
						),
						array(
							'fixed' => 5,
							'sub'   => array(
								'type'    => mm_f( 'text', 'Heading' ),
								'caption' => mm_f( 'text', 'Caption' ),
							),
						)
					),
					'figure_5' => mm_f( 'image', 'Feature 5 figure', 'images/guys/g-3.webp' ),
					'fox'      => mm_f( 'image', 'Fox image', 'images/places/fox.webp' ),
				),
			),
			'cta'      => array(
				'title'  => 'Call to action',
				'fields' => array(
					'image'      => mm_f( 'image', 'Figure', 'images/guys/g-1.webp' ),
					'subtitle'   => mm_f( 'text', 'Subtitle', 'Each object is tied to a specific place, which defines its origin.' ),
					'cta_label'  => mm_f( 'lines', 'CTA label', mm_default_cta_label() ),
					'cta_button' => mm_f( 'text', 'CTA button', 'Seek Admission' ),
				),
			),
		),
		'objects' => array(
			'welcome'    => array(
				'title'  => 'Welcome',
				'fields' => array(
					'blurred' => mm_f( 'image', 'Composite (blurred, desktop)', 'images/objects/items-together-blured.webp' ),
					'sharp'   => mm_f( 'image', 'Composite (sharp, desktop)', 'images/objects/items-together.webp' ),
					'mobile'  => mm_f( 'image', 'Composite (mobile)', 'images/objects/m-items-together.webp' ),
					'title_1' => mm_f( 'text', 'Title line 1', 'Origin' ),
					'title_2' => mm_f( 'text', 'Title line 2', 'Objects' ),
					'tt_1'    => mm_f( 'text', 'Text 1', 'Origin Objects are physical items formed within specific places.' ),
					'tt_2'    => mm_f( 'text', 'Text 2', 'Their form results from context, material, and use at the point of origin.' ),
				),
			),
			'principles' => array(
				'title'  => 'Principle',
				'fields' => array(
					'title'    => mm_f( 'text', 'Title', 'Principle' ),
					'subtitle' => mm_f( 'text', 'Subtitle', 'Objects are not designed first and placed later.' ),
					'p_1'      => mm_f( 'textarea', 'Paragraph 1', 'Objects are not designed first and placed later. They are formed within a place and only leave once complete.' ),
					'p_2'      => mm_f( 'textarea', 'Paragraph 2', 'After release, they circulate independently.' ),
				),
			),
			'sequence'   => array(
				'title'  => 'Object carousel',
				'fields' => array(
					'background' => mm_f( 'image', 'Background stone', 'images/objects/sequence-stone.webp' ),
					'items'      => mm_f(
						'repeater',
						'Objects (exactly 4)',
						array(
							array( 'object' => 'images/objects-init/object-1-transparent.webp', 'preview' => 'images/offices/1.webp', 'title' => 'Object I', 'subtitle' => 'The Rabbit Keeper', 'product' => '' ),
							array( 'object' => 'images/objects-init/object-3-transparent.webp', 'preview' => 'images/offices/3.webp', 'title' => 'Object III', 'subtitle' => 'The Guardian', 'product' => '' ),
							array( 'object' => 'images/objects-init/object-2-transparent.webp', 'preview' => 'images/offices/5.webp', 'title' => 'Object V', 'subtitle' => 'The Fox Spirit', 'product' => '' ),
							array( 'object' => 'images/objects-init/object-4-transparent.webp', 'preview' => 'images/offices/6.webp', 'title' => 'Object VI', 'subtitle' => 'The Elder', 'product' => '' ),
						),
						array(
							'fixed' => 4,
							'sub'   => array(
								'object'   => mm_f( 'image', 'Object (transparent PNG/WebP)' ),
								'preview'  => mm_f( 'image', 'Place preview' ),
								'title'    => mm_f( 'text', 'Ring title' ),
								'subtitle' => mm_f( 'text', 'Ring subtitle' ),
								'product'  => mm_f( 'text', 'WooCommerce product ID (optional – links the object to its shop page)' ),
							),
						)
					),
				),
			),
			'origin'     => array(
				'title'  => 'Origin',
				'fields' => array(
					'image'    => mm_f( 'image', 'Figure', 'images/guys/g-2.webp' ),
					'subtitle' => mm_f( 'text', 'Subtitle', 'Each object is tied to a specific place, which defines its origin.' ),
				),
			),
		),
		'people'  => array(
			'welcome' => array(
				'title'  => 'Welcome',
				'fields' => array(
					'image'  => mm_f( 'image', 'Sculpture', 'images/people/people-sculpture.webp' ),
					'title'  => mm_f( 'text', 'Title', 'People' ),
					'tt_1'   => mm_f( 'text', 'Text 1', 'Origin Objects are physical items formed within specific places.' ),
					'tt_2'   => mm_f( 'text', 'Text 2', 'Their form results from context, material, and use at the point of origin.' ),
					'button' => mm_f( 'text', 'Button', 'Seek Admission' ),
				),
			),
			'about'   => array(
				'title'  => 'Spotlight',
				'fields' => array(
					'stone'    => mm_f( 'image', 'Spotlight stone', 'images/home/stone.webp' ),
					'subtitle' => mm_f( 'text', 'Subtitle', 'The Assembly maintains the environments, not the work produced within them.' ),
				),
			),
			'cta'     => array(
				'title'  => 'Call to action',
				'fields' => array(
					'image'      => mm_f( 'image', 'Figure', 'images/guys/g-3.webp' ),
					'subtitle'   => mm_f( 'text', 'Subtitle', 'Each object is tied to a specific place, which defines its origin.' ),
					'cta_label'  => mm_f( 'lines', 'CTA label', mm_default_cta_label() ),
					'cta_button' => mm_f( 'text', 'CTA button', 'Seek Admission' ),
				),
			),
		),
		'about'   => array(
			'welcome'  => array(
				'title'  => 'Welcome',
				'fields' => array(
					'line_1' => mm_f( 'text', 'Title line 1', 'The' ),
					'line_2' => mm_f( 'text', 'Title line 2', 'Obsidian' ),
					'line_3' => mm_f( 'text', 'Title line 3', 'Assembly' ),
					'image'  => mm_f( 'image', 'Image', 'images/about/obsidian.webp' ),
				),
			),
			'brief'    => array(
				'title'  => 'Brief',
				'fields' => array(
					'figure'   => mm_f( 'image', 'Figure map', 'images/home/figure-map.webp' ),
					'caption'  => mm_f( 'textarea', 'Lead', 'The Obsidian Assembly is an independent organization coordinating distributed spaces, operations, and product development across multiple locations.' ),
					'subtitle' => mm_f( 'textarea', 'Subtitle', 'The Assembly exists to maintain coherence across distributed places and originating objects.' ),
					'p_1'      => mm_f( 'textarea', 'Paragraph', 'It provides continuity, coordination, and oversight without centralizing authorship or visibility.' ),
					'label_l'  => mm_f( 'text', 'Left label', 'Coherence' ),
					'label_r'  => mm_f( 'text', 'Right label', 'coordination' ),
					'item'     => mm_f( 'image', 'Object', 'images/objects-init/object-1-transparent.webp' ),
					'ring'     => mm_f( 'text', 'Ring text', 'The Assembly consists of individuals operating across locations and disciplines.' ),
					'ending'   => mm_f( 'text', 'Ending', 'Participation varies over time and is shaped by context.' ),
				),
			),
			'operates' => array(
				'title'  => 'How it operates',
				'fields' => array(
					'subtitle' => mm_f( 'textarea', 'Subtitle', 'The Obsidian Assembly operates through limited formation cycles and ongoing maintenance.' ),
					'trail'    => mm_f( 'lines', 'Scroll-revealed phrase (one fragment per line)', "Decisions\nare\nmade\nlocally\nwhere possible,\nand collectively where alignment\nis required." ),
				),
			),
		),
	);
	return isset( $schemas[ $template ] ) ? $schemas[ $template ] : array();
}

/** Global (site-wide) settings schema, shown under Appearance → Theme Settings. */
function mm_settings_schema() {
	return array(
		'brand'   => array(
			'title'  => 'Brand',
			'fields' => array(
				'logo_1'  => mm_f( 'text', 'Logo word 1', 'The' ),
				'logo_2'  => mm_f( 'text', 'Logo word 2', 'Obsidian' ),
				'logo_3'  => mm_f( 'text', 'Logo word 3', 'Assembly' ),
				'tagline' => mm_f( 'text', 'Logo tagline', 'Imagine Possible' ),
				'description' => mm_f( 'textarea', 'Meta description (SEO / social)', 'The Obsidian Assembly is an independent organization coordinating distributed spaces, operations, and product development across multiple locations.' ),
				'share'   => mm_f( 'image', 'Social share image', 'images/share-screen.jpg' ),
			),
		),
		'header'  => array(
			'title'  => 'Header & menu',
			'description' => 'Menu links are managed under Appearance → Menus (location “Primary”). Give menu items the CSS classes places / objects / about / contacts / people to keep their designed positions.',
			'fields' => array(
				'places_label'  => mm_f( 'text', 'Header link 1 label', 'Places' ),
				'places_link'   => mm_f( 'url', 'Header link 1 URL', '/places/' ),
				'objects_label' => mm_f( 'text', 'Header link 2 label', 'Objects' ),
				'objects_link'  => mm_f( 'url', 'Header link 2 URL', '/objects/' ),
				'request_label' => mm_f( 'text', 'Request button', 'send request' ),
				'menu_label'    => mm_f( 'text', 'Menu button', 'Menu' ),
				'close_label'   => mm_f( 'text', 'Close button', 'Close' ),
				'menu_title'    => mm_f( 'text', 'Menu caption', 'Navigation' ),
				'menu_image'    => mm_f( 'image', 'Menu figure', 'images/guys/g-1.webp' ),
				'home_label'    => mm_f( 'text', 'Mobile “Home” link', 'Home' ),
				'show_cart'     => mm_f( 'checkbox', 'Show WooCommerce cart button in the header (when WooCommerce is active)', '1' ),
				'cart_label'    => mm_f( 'text', 'Cart button', 'Cart' ),
			),
		),
		'form'    => array(
			'title'  => 'Admission form',
			'fields' => array(
				'title'             => mm_f( 'lines', 'Pop-up title', "Seek\nAdmission" ),
				'popup_image'       => mm_f( 'image', 'Pop-up background', 'images/main/admission-1.webp' ),
				'name_label'        => mm_f( 'lines', 'Name label (2 lines on home)', "Full\nName" ),
				'name_placeholder'  => mm_f( 'text', 'Name placeholder', 'Nick Harrison' ),
				'email_label'       => mm_f( 'lines', 'Email label', "Email\nAddress" ),
				'email_placeholder' => mm_f( 'text', 'Email placeholder', 'nick-h@gmail.com' ),
				'country_label'     => mm_f( 'text', 'Country label', 'Country' ),
				'country_placeholder' => mm_f( 'text', 'Country placeholder', 'Switzerland' ),
				'city_label'        => mm_f( 'text', 'City label', 'City' ),
				'city_placeholder'  => mm_f( 'text', 'City placeholder', 'Basel' ),
				'context_label'     => mm_f( 'lines', 'Context label', "Context for\nAdmission /" ),
				'context_placeholder' => mm_f( 'text', 'Context placeholder', 'I am an Artist, leaving in…' ),
				'agreement'         => mm_f( 'textarea', 'Agreement text', 'I understand that admission is reviewed selectively and responses may take time.' ),
				'policy_label'      => mm_f( 'text', 'Policy link label', 'Read ImaginePossible Poliy' ),
				'policy_link'       => mm_f( 'url', 'Policy link URL', '/imagine-possible-policy/' ),
				'submit'            => mm_f( 'text', 'Submit button', 'Submit Admission' ),
				'store'             => mm_f( 'checkbox', 'Store submissions (Dashboard → Admissions)', '1' ),
				'notify'            => mm_f( 'checkbox', 'E-mail each submission to the address below', '1' ),
				'notify_email'      => mm_f( 'email', 'Notification e-mail (empty = site admin e-mail)', '' ),
				'modal_title'       => mm_f( 'text', 'Thank-you title', 'Thank you' ),
				'modal_text_1'      => mm_f( 'rich', 'Thank-you text 1', 'Your request for admission has been received.' ),
				'modal_text_2'      => mm_f( 'rich', 'Thank-you text 2', 'Admission is reviewed selectively and responses may take time.' ),
				'modal_close'       => mm_f( 'text', 'Close button', 'Close' ),
			),
		),
		'footer'  => array(
			'title'  => 'Footer',
			'fields' => array(
				'no_social'   => mm_f( 'text', 'Top-left note', 'No Social Medias' ),
				'independent' => mm_f( 'text', 'Intro', 'Independent practice operating across locations.' ),
				'operating'   => mm_f( 'lines', 'Statement (one word group per line)', "Operating\nAcross\nLocations." ),
				'expression'  => mm_f( 'text', 'Bottom note', 'This website is an expression of the ImaginePossible initiative.' ),
				'credits'     => mm_f( 'text', 'Credits label', 'Website by Fiddle.Digital' ),
				'credits_url' => mm_f( 'url', 'Credits URL', 'https://fiddle.digital/' ),
				'ip_1'        => mm_f( 'rich', 'Initiative line', '<a href="/imagine-possible-policy/">Imagine Possible</a> is a design exploration initiative by Fiddle.Digital.' ),
				'ip_2'        => mm_f( 'textarea', 'Initiative text', 'It investigates alternative possibilities across systems, spaces, and objects, using speculative design as a way to question defaults and expand how things might otherwise be formed.' ),
				'figure'      => mm_f( 'image', 'Figure', 'images/guys/g-2.webp' ),
				'stone'       => mm_f( 'image', 'Stone', 'images/home/stone-3.webp' ),
			),
		),
		'places'  => array(
			'title'       => 'Places',
			'description' => 'Used by the home gallery and the Places particle slideshow. The design is tuned for 7 places.',
			'fields'      => array(
				'items' => mm_f(
					'repeater',
					'Places',
					array(
						array( 'name' => 'Lower Hall', 'status' => 'Operational', 'caption' => 'Subterranean interior maintained under controlled light conditions.', 'usage' => 'Used intermittently.', 'object' => 'Associated object: The Rabbit Keeper', 'image' => 'images/offices/1.webp', 'gallery' => 'images/offices/1.jpg' ),
						array( 'name' => 'Inner Chamber', 'status' => 'Operational', 'caption' => 'Enclosed space designed for focused, low-intervention work.', 'usage' => 'Used.', 'object' => 'No object associated.', 'image' => 'images/offices/2.webp', 'gallery' => 'images/offices/2.jpg' ),
						array( 'name' => 'The Passage', 'status' => 'Operational', 'caption' => 'Transitional environment connecting primary interiors.', 'usage' => 'Used intermittently.', 'object' => 'Associated object: The Guardian', 'image' => 'images/offices/3.webp', 'gallery' => 'images/offices/3.jpg' ),
						array( 'name' => 'Silent Room', 'status' => 'Limited use', 'caption' => 'Acoustically isolated interior with minimal visual variation.', 'usage' => 'Used intermittently.', 'object' => 'No object associated.', 'image' => 'images/offices/4.webp', 'gallery' => 'images/offices/4.jpg' ),
						array( 'name' => 'The Threshold', 'status' => 'Operational', 'caption' => 'Entry-adjacent space marking the transition between outside and inside conditions.', 'usage' => 'Used intermittently.', 'object' => 'Associated object: The Fox Spirit', 'image' => 'images/offices/5.webp', 'gallery' => 'images/offices/5.jpg' ),
						array( 'name' => 'The Vault', 'status' => 'Limited use', 'caption' => 'Secure interior with restricted access and minimal exposure.', 'usage' => 'Paused', 'object' => 'Associated object: The Elder', 'image' => 'images/offices/6.webp', 'gallery' => 'images/offices/6.jpg' ),
						array( 'name' => 'Back Space', 'status' => 'Forming', 'caption' => 'Secondary environment currently under development.', 'usage' => 'Unused.', 'object' => 'Object formation pending.', 'image' => 'images/offices/7.webp', 'gallery' => 'images/offices/7.jpg' ),
					),
					array(
						'min' => 2,
						'sub' => array(
							'name'    => mm_f( 'text', 'Name' ),
							'status'  => mm_f( 'text', 'Status' ),
							'caption' => mm_f( 'text', 'Caption' ),
							'usage'   => mm_f( 'text', 'Usage' ),
							'object'  => mm_f( 'text', 'Associated object' ),
							'image'   => mm_f( 'image', 'Image (WebP, used by the particle effect)' ),
							'gallery' => mm_f( 'image', 'Gallery image (home carousel)' ),
						),
					)
				),
			),
		),
		'cookies' => array(
			'title'  => 'Cookie notice',
			'fields' => array(
				'enabled'      => mm_f( 'checkbox', 'Show cookie banner', '1' ),
				'title'        => mm_f( 'text', 'Banner title', 'Cookies' ),
				'description'  => mm_f( 'textarea', 'Banner text', 'This website collects cookies to deliver better user experience and analyze our website traffic and performance; we never collect any personal data.' ),
				'setting_name' => mm_f( 'text', 'Optional cookie group name', 'Google Analytics' ),
				'setting_text' => mm_f( 'textarea', 'Optional cookie group description', 'Google Analytics cookies are used to collect information about how visitors interact with our website. These cookies track data such as the number of visitors, the pages they visit, and the sources that referred them to our site. The data gathered is aggregated and anonymized, helping us understand website usage patterns and improve user experience. These cookies do not identify individual users and all information is used for statistical analysis only.' ),
				'email'        => mm_f( 'email', 'Contact e-mail in cookie settings (empty = site admin e-mail)', '' ),
			),
		),
	);
}
