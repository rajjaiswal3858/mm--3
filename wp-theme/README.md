# Marquis Manor — WordPress + WooCommerce theme

A classic PHP WordPress theme that reproduces this repository's Next.js site (pages, sections, styles,
StringTune motion, WebGL relief/particles, page transitions, menus, forms) with all copy and imagery
editable from the dashboard, plus WooCommerce templates and styling. Next.js is not used at runtime.

```
wp-theme/
  marquis-manor/        ← the installable theme (upload this folder / the zip)
  src/js/               ← front-end runtime sources (TypeScript) → assets/js/theme.js
  src/css/              ← theme.css, woocommerce.css, admin.css (copied into assets/css)
  build.mjs             ← builds marquis-manor/assets from this repo
  dist/marquis-manor.zip
```

## Install

Requirements: WordPress 6.4+, PHP 7.4+ (tested on PHP 8.3, WordPress 6.8, WooCommerce 10.x), WooCommerce (optional).

1. **Appearance → Themes → Add New → Upload** `dist/marquis-manor.zip` (or copy `marquis-manor/` into
   `wp-content/themes/`) and activate it.
2. Activation runs the one-time setup (safe to re-run from **Appearance → Theme Settings → Setup**):
   creates the pages *Home, Places, Objects, People, About, Imagine Possible Policy* with their templates,
   sets *Home* as the static front page, builds the *Primary* menu and switches permalinks to
   `/%postname%/` if they were still "Plain". Existing pages/menus are never overwritten.
3. Install and activate **WooCommerce** (Plugins → Add New) for the shop, then run its setup wizard
   (store address, currency, payment and shipping methods).

No other plugins are required.

### What you need to provide (not included / not invented)

| Item | Where |
| --- | --- |
| Hosting with PHP 7.4+ and MySQL 5.7+/MariaDB 10.4+ | your host |
| Database name, user, password, host | `wp-config.php` (WordPress installer asks for them) |
| Admin account | created during the WordPress install |
| Outgoing e-mail (SMTP) so admission notifications and WooCommerce e-mails are delivered | host mail, or an SMTP plugin |
| Payment gateway credentials (Stripe/PayPal/…) | WooCommerce → Settings → Payments |
| HTTPS certificate | your host |

## Editing content

* **Pages → Home / Places / Objects / People / About** — each designed template shows one box per
  section (titles, texts, images via the media library, lists such as Updates, Objects, Features).
  The block editor is intentionally switched off for these pages; their main content area is unused.
* **Appearance → Theme Settings**
  * *Brand* — logo words, tagline, meta description, social share image.
  * *Header & menu* — header buttons, menu captions/figure, WooCommerce cart button.
  * *Admission form* — field labels/placeholders, agreement text, thank-you modal,
    storage + notification e-mail.
  * *Footer*, *Cookie notice*.
  * *Places* — the seven places used by the home gallery and the Places particle slideshow.
* **Appearance → Menus → Primary** — full-screen menu and footer navigation. Give items the CSS classes
  `places`, `objects`, `about`, `contacts`, `people` to keep their designed positions (enable "CSS Classes"
  in Screen Options). An item with URL `#` renders as plain text (like "Contacts").
* **Admissions** (dashboard menu) — requests submitted through the "Seek Admission" forms
  (stored privately; also e-mailed when enabled).
* Any other page or post uses the article layout of the policy page and the normal editor.

"Restore default" next to an image puts back the original asset shipped with the theme.

## WooCommerce

* Shop, product, category pages render inside the site layout (`woocommerce.php`); cart, checkout and
  account pages use the wide article column. Block-based and shortcode cart/checkout are both styled.
* Header cart button with live item count (AJAX fragments). Toggle it in Theme Settings → Header.
* Objects page carousel: set a product ID on an object (Objects page → *Object carousel*) and a
  "View object" button links the active object to its product.
* WooCommerce's stylesheet is scoped to the shop content column so it never restyles the site header.

## Development

```bash
npm install                      # once, at the repository root
node wp-theme/build.mjs          # build marquis-manor/assets (fonts, images, CSS, JS, sprite)
node wp-theme/build.mjs --watch  # rebuild JS on change
npx tsc -p wp-theme/tsconfig.json  # type-check the runtime
```

`assets/css/original.css` is generated from `src/styles/original/*.css` (the original component styles,
scoped by their `data-v-*` attributes, which the PHP templates keep). Put additions in
`wp-theme/src/css/theme.css`.

### How the Next.js behaviour maps to WordPress

| Next.js | Theme |
| --- | --- |
| App Router pages | `front-page.php`, `templates/template-*.php`, `page.php` |
| React components | `template-parts/{layout,home,places,objects}/*.php` |
| Client-side route transition | links wipe the overlay in (1.2s), then load the next page, which starts covered and wipes out — same visuals, real page loads (`src/js/core/shell.ts`) |
| `VTransition` / keyed transitions | `src/js/core/vt.ts` (same `-enter-from/-active/-to` classes) |
| `mobile && …` conditional rendering | `<template data-mm-only>` mounted per breakpoint (`src/js/core/responsive.ts`) |
| Component effects (sequences, card stack, updates, particles, carousel, relief) | `src/js/components/*.ts` |
| Hard-coded copy | `inc/schema.php` defaults, editable in the dashboard |
| Non-operational admission form | REST endpoint `marquis-manor/v1/admission` with validation, honeypot, rate limit, storage, e-mail |
