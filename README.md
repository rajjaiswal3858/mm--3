# Marquis Manor — Next.js site

The Marquis Manor website (bespoke luxury furniture, https://themarquismanor.com) built on a Next.js 15
(App Router, TypeScript) port of the Obsidian Assembly design and motion system (original Nuxt 3 build
mirrored in `../obsidianassembly.com`).

**Content:** all copy lives in `src/content/marquis.ts` (brand, contact, collections, products, team, form) and
`src/content/privacyPolicy.ts`; media in `public/images/marquis/` and `public/videos/`. See
[CONTENT_MAPPING.md](CONTENT_MAPPING.md) for the source of every section, image and video.

Routes: `/`, `/collections`, `/furniture`, `/about`, `/team`, `/contact`, `/privacy-policy` (old Obsidian paths
redirect). Appointment forms validate in the browser and open the visitor's e-mail app with the request
addressed to Info@marquismanor.com (`src/lib/enquiry.ts`) — there is no server-side form handler.

```bash
npm install
npm run dev        # http://localhost:3100
npm run build && npm start
```

## How fidelity is achieved

- **Original styles, untouched.** `npm run extract` (`scripts/extract-css.mjs`) pulls every Vue scoped stylesheet
  out of the mirrored HTML/CSS into `src/styles/original/<Component>.css` and copies images/fonts/favicons to
  `public/` (re-running it would restore the Obsidian Assembly favicons and share image — keep the Marquis ones). Components render the same `data-v-xxxxxxxx` attributes as the Vue build, so selectors such as
  `.c-welcome .stone[data-v-6c6a6d99]` apply exactly. Don't edit those files; put additions in `src/styles/app.css`.
- **Same motion engine.** The original drives scroll, split-text reveals, parallax, progress variables, sequences,
  lazy images, spotlight, cursor vars and form validation with **StringTune** (`@fiddle-digital/string-tune`).
  `src/lib/stringTune.ts` registers the same modules in the same order and restores the original
  smooth-scroll physics. Markup keeps the `string-*` attributes verbatim. (GSAP/Lenis are not used — the
  original doesn't use them, and StringTune already provides smooth scrolling.)
- **Custom effects ported line-by-line:** WebGL stone relief (`src/lib/reliefLamp.ts`), WebGL2 particle
  scatter on /places (`src/components/places/scatterEngine.ts`), canvas cursor trail (`src/lib/cursorTrail.ts`),
  header light/dark switching (`src/lib/headerColor.ts`), cookie consent widget (`src/lib/cookieConsent.ts`).
- **Vue `<Transition>` semantics** (`-enter-from/-active/-to`, `-leave-…`) via `src/components/app/VTransition.tsx`
  (`VTransition`, `KeyedTransition`) so the original transition CSS works unchanged.
- **Page transitions / intro:** `src/components/app/AppShell.tsx` reproduces the layout: overlay wipe in (1.2s) →
  route swap → scroll reset + StringTune rebuild → wipe out (1.5s). Internal links use `TLink`.

## Typography & contrast

- **One type scale** (`src/styles/original/global.css`): `--p` is 1rem (16px below 1024px, 20–28px above) and the
  headings step up by 1.25. Use the utility classes (`-lrg`, `-h0`…`-h6`, `-p`, `-hp`, `-m`, `-mm`, with `-mid-` and
  `-m-` breakpoint variants) rather than ad-hoc font sizes.
- **Readable small text:** `-m`/`-hm` and `-mm` use `--fs-m` / `--fs-mm` = `max(--m, 14px)` / `max(--mm, 12px)`, so body
  copy is ≥ 14px and labels ≥ 12px on every screen. (`--m`/`--mm` stay as spacing units.) This is applied by
  `scripts/typography-patch.mjs`, which `npm run extract` runs automatically.
- **Contrast (WCAG AA):** text colours are full-strength `--c-black` / `--c-yellow` (cream) or ≥ 75% of them. When
  text sits over photography, tone the image (brightness / wash) instead of recolouring the text; the header scrim
  follows the header's text colour (cream band for dark text, brown band for cream text). Every section needs a
  `data-header-color` that matches what is under the header. The overrides and their reasons are in the
  "Readability & contrast" block of `src/styles/app.css`.

## Images & loading speed

- After adding or replacing an image, run `npm run optimize:images`. It shrinks heavy files at the **same pixel
  dimensions** and file name, keeps the untouched original in `/image-originals` (git-ignored: back it up yourself), and
  refreshes `src/content/imageSizes.json`, which reserves each image's space before it loads.
- `src/lib/nearLazy.ts` replaces StringTune's `StringLazy` (which downloads every image at page start): images load
  when they are within one screen of the viewport, visible ones first. Markup stays `string="lazy" string-lazy="…"`.
- The same command also writes smaller copies of very large photos to `public/images/_display`. `nearLazy.ts` shows the
  smallest copy that still covers the box at the screen's full sharpness, and the full-size photo when none does, so the
  browser does not unpack an 8192 px photo for a small card in the middle of a scroll. Do not edit that folder by hand.
- Collections page: each collection also needs two 4:5 close-ups, `public/images/marquis/collections/details/<name>-1.webp` and
  `-2.webp` (cut from the full-size photo), and an entry in `LOOKS` in `src/components/collections/CollectionChapters.tsx`.
- `/images`, `/models`, `/videos`, `/fonts` and `/fav` are cached by browsers for a day (`next.config.mjs`). To show a
  replaced image to returning visitors at once, give it a new file name.

## Conventions

- Elements that StringTune touches (anything with `string*` attributes) must not have their children or
  classes re-rendered by React unless the original Vue component did the same; toggle via refs otherwise.
- `scope` props pass the parent component's Vue scope id to single-root children (as Vue does).
- `scripts/html2jsx.mjs` converts the original SSR markup to JSX (keeps attributes and exact whitespace).

## Layout

```
src/app/                 routes: /, /collections, /furniture, /team, /about, /contact, /privacy-policy
src/content              Marquis Manor copy (marquis.ts, privacyPolicy.ts)
src/components/app       AppShell (layout, transitions), TLink, VTransition
src/components/base      BaseButton, BaseImage/GridRow/GridContent/BaseIcon, BaseInput
src/components/layout    MainHeader (menu + request form), MainFooter, Vault (SVG sprite)
src/components/<page>    page sections (folders keep the original names: places = collections,
                         objects = furniture, people = team, policy = article pages)
src/lib                  StringTune bootstrap, event bus, WebGL/canvas effects
```
