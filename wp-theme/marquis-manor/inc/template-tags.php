<?php
/**
 * Markup helpers mirroring the original base components (BaseButton, BaseImage, GridRow, GridContent,
 * BaseIcon, BaseInput). The `data-v-*` scope attributes are kept so the original scoped CSS applies.
 *
 * @package MarquisManor
 */

defined( 'ABSPATH' ) || exit;

/** Scope attributes: mm_v( 'a76684eb', 'ec47b9e2' ) → ' data-v-a76684eb="" data-v-ec47b9e2=""'. */
function mm_v( ...$scopes ) {
	$out = '';
	foreach ( $scopes as $s ) {
		if ( is_array( $s ) ) {
			$out .= mm_v( ...$s );
		} elseif ( $s ) {
			$out .= ' data-v-' . preg_replace( '/^data-v-/', '', $s ) . '=""';
		}
	}
	return $out;
}

/** Arbitrary attribute map → escaped attribute string. Null values are skipped; '' renders as attr="". */
function mm_attrs( $attrs ) {
	$out = '';
	foreach ( (array) $attrs as $k => $v ) {
		if ( null === $v || false === $v ) {
			continue;
		}
		$out .= ' ' . $k . '="' . esc_attr( $v ) . '"';
	}
	return $out;
}

/** Path of a URL, normalised for comparisons. */
function mm_path( $url ) {
	$path = wp_parse_url( $url, PHP_URL_PATH );
	return '/' . trim( (string) $path, '/' );
}

/** Whether a URL points at the current request. */
function mm_is_current( $url ) {
	if ( ! $url || '#' === $url[0] ) {
		return false;
	}
	$host = wp_parse_url( $url, PHP_URL_HOST );
	if ( $host && wp_parse_url( home_url(), PHP_URL_HOST ) !== $host ) {
		return false;
	}
	$req = isset( $_SERVER['REQUEST_URI'] ) ? wp_unslash( $_SERVER['REQUEST_URI'] ) : '/'; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized
	return mm_path( $url ) === mm_path( $req );
}

/** Router-link classes for internal links ("-active -exact-active" + aria-current on the current page). */
function mm_link_attrs( $url, $class = '' ) {
	$active = mm_is_current( $url );
	$cls    = trim( ( $active ? '-active -exact-active ' : '' ) . $class );
	return ' href="' . esc_url( $url ) . '"' . ( $cls ? ' class="' . esc_attr( $cls ) . '"' : '' ) . ( $active ? ' aria-current="page"' : '' );
}

/**
 * BaseButton.
 *
 * @param array $a {
 *   text, href (renders a link), action (data-mm-action for <button>), reverse, big, secondary, disabled,
 *   extra (extra modifier class), class, type, children (raw HTML appended inside), attrs (extra attributes).
 * }
 */
function mm_button( $a ) {
	$a    = wp_parse_args(
		$a,
		array(
			'text'      => '',
			'href'      => '',
			'action'    => '',
			'reverse'   => false,
			'big'       => false,
			'secondary' => false,
			'disabled'  => false,
			'extra'     => '',
			'class'     => '',
			'type'      => '',
			'children'  => '',
			'attrs'     => array(),
			'label'     => '',
		)
	);
	$mods = trim( implode( ' ', array_filter( array( $a['secondary'] ? '-secondary' : '', $a['disabled'] ? '-disabled' : '', $a['big'] ? '-big' : '', $a['reverse'] ? '-reverse' : '', $a['extra'] ) ) ) );
	$v    = mm_v( 'f52f19c3' );
	$text = '' !== $a['text'] ? '<span class="text -mm -up" string="split" string-split="char[center]"' . $v . '>' . esc_html( $a['text'] ) . '</span>' : '';
	$aria = ' aria-label="' . esc_attr( $a['label'] ) . '" title="' . esc_attr( $a['label'] ) . '"';
	if ( $a['href'] ) {
		$cls = trim( 'button -p -m-m ' . $mods . ' ' . $a['class'] );
		return '<a' . mm_link_attrs( $a['href'], $cls ) . $aria . mm_attrs( $a['attrs'] ) . $v . '>' . $text . $a['children'] . '</a>';
	}
	$cls    = trim( $mods . ' button -p -m-m ' . $a['class'] );
	$action = $a['action'] ? ' data-mm-action="' . esc_attr( $a['action'] ) . '"' : '';
	$type   = $a['type'] ? ' type="' . esc_attr( $a['type'] ) . '"' : '';
	return '<button' . $aria . ' class="' . esc_attr( $cls ) . '"' . ( $a['disabled'] ? ' disabled' : '' ) . $type . $action . mm_attrs( $a['attrs'] ) . $v . '>' . $text . $a['children'] . '</button>';
}

/**
 * BaseImage: <figure> with a StringTune lazy image.
 *
 * @param string $src   Image URL.
 * @param array  $a     class, fit, scope (string|array), attrs (array), nolazy, alt.
 */
function mm_image( $src, $a = array() ) {
	$a   = wp_parse_args(
		$a,
		array(
			'class'  => '',
			'fit'    => false,
			'scope'  => array(),
			'attrs'  => array(),
			'nolazy' => false,
			'alt'    => '',
		)
	);
	$alt = '' !== $a['alt'] ? $a['alt'] : mm_s( 'brand.tagline' );
	$cls = trim( $a['class'] . ( $a['fit'] ? ' -fit' : '' ) );
	$img = $a['nolazy']
		? '<img src="' . esc_url( $src ) . '" alt="' . esc_attr( $alt ) . '"' . mm_v( 'ec47b9e2' ) . '>'
		: '<img string="lazy" string-lazy="' . esc_url( $src ) . '" alt="' . esc_attr( $alt ) . '"' . mm_v( 'ec47b9e2' ) . '>';
	return '<figure class="' . esc_attr( $cls ) . '"' . mm_v( $a['scope'] ) . mm_v( 'ec47b9e2' ) . mm_attrs( $a['attrs'] ) . '>' . $img . '</figure>';
}

/** GridRow opening tag (<div class="-w">). */
function mm_row_open( $scope = array(), $class = '', $attrs = array() ) {
	return '<div class="' . esc_attr( trim( '-w ' . $class ) ) . '"' . mm_v( $scope ) . mm_v( 'e764b164' ) . mm_attrs( $attrs ) . '>';
}

/** GridContent opening tag; columns are applied client-side (desktop cols ≥1024px, mobile mcols). */
function mm_grid_open( $scope, $cols, $mcols, $class = '', $attrs = array() ) {
	return '<div class="' . esc_attr( trim( '-gc ' . $class ) ) . '" style="--columns:1;--rows:1" data-mm-cols="' . esc_attr( $cols ) . '" data-mm-mcols="' . esc_attr( $mcols ) . '"' . mm_v( $scope ) . mm_v( '3a044df5' ) . mm_attrs( $attrs ) . '>';
}

/** BaseIcon: sprite reference. */
function mm_icon( $id, $scope = array(), $class = '' ) {
	return '<svg' . ( $class ? ' class="' . esc_attr( $class ) . '"' : '' ) . mm_v( $scope ) . '><use href="#' . esc_attr( $id ) . '"></use></svg>';
}

/** One <span> per line (used for stacked labels). */
function mm_spans( $value, $scope ) {
	$out = '';
	foreach ( mm_lines( $value ) as $line ) {
		$out .= '<span' . mm_v( $scope ) . '>' . esc_html( $line ) . '</span>';
	}
	return $out;
}

/** Lines joined with <br>. */
function mm_br_lines( $value, $scope ) {
	return implode( '<br' . mm_v( $scope ) . '>', array_map( 'esc_html', mm_lines( $value ) ) );
}

/**
 * Conditionally rendered markup. Vue/React rendered some nodes only on desktop or only on mobile
 * (StringTune's `screen:mobile`, ≤1024px). They are shipped inside <template> and mounted by the theme
 * runtime for the matching breakpoint.
 */
function mm_only( $breakpoint, $html ) {
	return '<template data-mm-only="' . esc_attr( $breakpoint ) . '">' . $html . '</template>';
}

/**
 * BaseInput: animated-placeholder text field / textarea, validated by StringTune's form module.
 *
 * @param array $a cols, label (string) or label_lines (array), placeholder, id, textarea, min, rules,
 *                 key, class, style, string_input, scope.
 */
function mm_input( $a ) {
	$a        = wp_parse_args(
		$a,
		array(
			'cols'         => '1',
			'label'        => '',
			'label_lines'  => array(),
			'placeholder'  => '',
			'id'           => '',
			'textarea'     => false,
			'min'          => false,
			'rules'        => '',
			'key'          => '',
			'class'        => '',
			'style'        => '',
			'string_input' => '',
			'scope'        => array(),
		)
	);
	$v        = mm_v( '8910626f' );
	$ta       = $a['textarea'];
	$min      = $a['min'];
	$label_c  = ! $ta ? ( $min ? '-hm' : '-hp -m-hm' ) : ( $min ? '-h6 -m-hp' : '-h4 -m-hp' );
	$ph_c     = ! $ta ? ( $min ? '-h5 -m-h6' : '-h2 -m-h6' ) : ( $min ? '-h6 -m-h6' : '-h4 -m-h6' );
	$style    = '--columns:' . $a['cols'] . ( $a['style'] ? ';' . $a['style'] : '' );
	$html     = '<div class="' . esc_attr( trim( 'field ' . $a['class'] ) ) . '" style="' . esc_attr( $style ) . '" string-input="' . esc_attr( $a['string_input'] ) . '"' . mm_v( $a['scope'] ) . $v . '>';
	if ( '' !== $a['label'] ) {
		$html .= '<label class="' . $label_c . '" for="' . esc_attr( $a['id'] ) . '"' . $v . '>' . esc_html( $a['label'] ) . '</label>';
	}
	if ( $a['label_lines'] ) {
		$html .= '<label class="' . $label_c . '" for="' . esc_attr( $a['id'] ) . '"' . $v . '>';
		foreach ( $a['label_lines'] as $l ) {
			$html .= '<span' . $v . '>' . esc_html( $l ) . '</span>';
		}
		$html .= '</label>';
	}
	// Placeholder: mounted/unmounted with the "-t-placeholder" transition while the field is empty.
	$html .= '<template data-mm-placeholder><span class="placeholder ' . $ph_c . '"' . $v . '>' . esc_html( $a['placeholder'] ) . '</span></template>';
	if ( $ta ) {
		$html .= '<textarea class="' . ( $min ? '-h6' : '-h4 -m-h6' ) . '" rows="4" id="' . esc_attr( $a['id'] ) . '" name="' . esc_attr( $a['key'] ) . '" placeholder="" string-input="' . esc_attr( $a['rules'] ) . '"' . $v . '></textarea>';
	} else {
		// type="text" like the original: validation is StringTune's, not the browser's.
		$html  .= '<input class="' . ( $min ? '-h5 -m-h6' : '-h2 -m-h6' ) . '" id="' . esc_attr( $a['id'] ) . '" type="text" name="' . esc_attr( $a['key'] ) . '" placeholder="" title="error" string-input="' . esc_attr( $a['rules'] ) . '"' . $v . '>';
	}
	$html .= '<div class="string-errors -mm -m-mm validation" string-input="error[' . esc_attr( $a['key'] ) . ']"' . $v . '></div>';
	return $html . '</div>';
}

/**
 * Navigation items: the "Primary" menu when assigned, otherwise the original five entries.
 * Each item: [ 'label', 'url' (empty → non-link span), 'class' ].
 */
function mm_nav_items() {
	$locations = get_nav_menu_locations();
	if ( ! empty( $locations['primary'] ) ) {
		$items = wp_get_nav_menu_items( $locations['primary'] );
		if ( $items ) {
			$out = array();
			foreach ( $items as $item ) {
				if ( (int) $item->menu_item_parent ) {
					continue;
				}
				$url   = in_array( $item->url, array( '', '#' ), true ) ? '' : $item->url;
				$out[] = array(
					'label'  => $item->title,
					'url'    => $url,
					'class'  => trim( implode( ' ', array_filter( (array) $item->classes ) ) ),
					'target' => $item->target,
				);
			}
			return $out;
		}
	}
	return mm_default_nav_items();
}

/** The original navigation. */
function mm_default_nav_items() {
	return array(
		array( 'label' => 'Places', 'url' => home_url( '/places/' ), 'class' => 'places', 'target' => '' ),
		array( 'label' => 'Objects', 'url' => home_url( '/objects/' ), 'class' => 'objects', 'target' => '' ),
		array( 'label' => 'About', 'url' => home_url( '/about/' ), 'class' => 'about', 'target' => '' ),
		array( 'label' => 'Contacts', 'url' => '', 'class' => 'contacts', 'target' => '' ),
		array( 'label' => 'People', 'url' => home_url( '/people/' ), 'class' => 'people', 'target' => '' ),
	);
}

/**
 * Render navigation links (full-screen menu and footer share the markup).
 *
 * @param string $scope  Scope id of the host component.
 * @param bool   $delays Add --l-delay (menu) and the close action.
 */
function mm_nav_links( $scope, $delays = false ) {
	$out = '';
	$i   = 1;
	foreach ( mm_nav_items() as $item ) {
		$cls   = '-h0 -mid-h1 -m-h2 -nl ' . $item['class'];
		$style = $delays ? ' style="--l-delay:' . $i . '"' : '';
		$close = $delays ? ' data-mm-action="toggle-menu"' : '';
		if ( $item['url'] ) {
			$target = $item['target'] ? ' target="' . esc_attr( $item['target'] ) . '" rel="noopener"' : '';
			$out   .= '<a' . mm_link_attrs( $item['url'], $cls ) . $style . $target . ' string="split" string-split="char"' . ( $delays ? ' data-mm-close-menu' : '' ) . mm_v( $scope ) . '>' . esc_html( $item['label'] ) . '</a>';
		} else {
			$out .= '<span class="' . esc_attr( $cls ) . '"' . $style . ' string="split" string-split="char"' . $close . mm_v( $scope ) . '>' . esc_html( $item['label'] ) . '</span>';
		}
		++$i;
	}
	return $out;
}

/** Three-word logo used by the header, footer and transition overlay. */
function mm_logo_words() {
	return array( mm_s( 'brand.logo_1' ), mm_s( 'brand.logo_2' ), mm_s( 'brand.logo_3' ) );
}

/** "Seek Admission" form markup (home section + header pop-up share the fields). */
function mm_admission_fields( $popup ) {
	$scope = $popup ? '81ce8483' : '4b3f08f7';
	$sfx   = $popup ? '_pop' : '';
	$fields = array(
		array( 'name', 'name', 'required|min:2', 'full_name' ),
		array( 'email', 'email', 'required|email', 'email_address' ),
		array( 'country', 'country', 'required', 'country' ),
		array( 'city', 'city', 'required', 'city' ),
		array( 'context', 'context', 'required|min:10', 'context_for_admission' ),
	);
	$html = '';
	$i    = 1;
	foreach ( $fields as $f ) {
		list( $setting, $key, $rules, $id ) = $f;
		$lines = mm_lines( mm_s( 'form.' . $setting . '_label' ) );
		$is_ta = 'context' === $key;
		$args  = array(
			'scope'        => $scope,
			'class'        => 'context' === $key ? 'tta' : $key,
			'cols'         => $popup ? ( $is_ta ? '6' : '4' ) : '6',
			'min'          => $popup,
			'placeholder'  => mm_s( 'form.' . $setting . '_placeholder' ),
			'id'           => $id . $sfx,
			'textarea'     => $is_ta,
			'rules'        => $rules,
			'key'          => $key,
			'string_input' => 'admission-form[' . $key . ']',
			'style'        => $popup ? '--l-delay:' . $i : '',
		);
		// Pop-up shows the label on one line, the home form splits multi-line labels into spans.
		if ( $popup || count( $lines ) < 2 ) {
			$args['label'] = implode( ' ', $lines );
		} else {
			$args['label_lines'] = $lines;
		}
		$html .= mm_input( $args );
		++$i;
	}
	$v      = mm_v( $scope );
	$cb_id  = 'agreement' . $sfx;
	$html  .= '<div class="agreement checkbox-wrap -m" string-input="admission-form[agreement]"' . ( $popup ? ' style="--l-delay:6"' : '' ) . $v . '>';
	$html  .= '<input type="checkbox" name="agreement" value="1" id="' . $cb_id . '" string-input="checked"' . $v . '>';
	$html  .= '<span class="checkmark"' . $v . '></span>';
	$html  .= '<label for="' . $cb_id . '"' . $v . '>' . esc_html( mm_s( 'form.agreement' ) ) . '<br' . $v . '><a' . mm_link_attrs( mm_url( mm_s( 'form.policy_link' ) ) ) . $v . '>' . esc_html( mm_s( 'form.policy_label' ) ) . '</a></label>';
	$html  .= '<div class="string-errors -mm -m-m validation"' . ( $popup ? ' style="position:absolute;bottom:-1.5em;left:0"' : '' ) . ' string-input="error[agreement]"' . $v . '></div>';
	$html  .= '</div>';
	// Honeypot (hidden from people, filled by bots).
	$html .= '<input type="text" name="mm_website" value="" tabindex="-1" autocomplete="off" aria-hidden="true" class="mm-hp">';
	$html .= '<div class="button-wrap"' . ( $popup ? ' style="--l-delay:7"' : '' ) . $v . '>' . mm_button( array( 'text' => mm_s( 'form.submit' ), 'big' => true, 'type' => 'submit' ) ) . '</div>';
	return $html;
}
