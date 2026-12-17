// Readability patch for the original type scale (src/styles/original/global.css).
//
// The scale divides small sizes down from --p (16px below 1024px, 20px+ above):
//   --m  = p / 1.25  → 12.8px on phones   (body copy, captions)
//   --mm = m / 1.25  → 10.24px on phones  (labels, buttons, nav)
// --m and --mm are also used for spacing (padding, gaps, radii), so they stay as they are. Instead the
// nine utility classes that set text in these sizes (.-m/.-hm/.-mm and their -mid-/-m- breakpoint
// variants) read dedicated font-size tokens with readable floors. Desktop sizes are unchanged
// (16px / 12.8px are already above the floors); phones and tablets get 14px / 12px.
//
// Applied by scripts/extract-css.mjs on every extraction; idempotent.
export const TYPE_TOKENS = '--fs-m:max(var(--m),14px);--fs-mm:max(var(--mm),12px);';

export function patchGlobalCss(css) {
  let out = css;
  if (!out.includes('--fs-m:')) out = out.replace(':root{--type-step', `:root{${TYPE_TOKENS}--type-step`);
  out = out
    .replace(/(\.-(?:mid-|m-)?h?m)\{font-size:var\(--m\)\}/g, '$1{font-size:var(--fs-m)}')
    .replace(/(\.-(?:mid-|m-)?mm\{font-family:var\(--font-b-medium\);)font-size:var\(--mm\)/g, '$1font-size:var(--fs-mm)');
  return out;
}

// CLI: node scripts/typography-patch.mjs  → patches src/styles/original/global.css in place.
if (import.meta.url === `file:///${process.argv[1]?.replace(/\\/g, '/')}` || process.argv[1]?.endsWith('typography-patch.mjs')) {
  const fs = await import('node:fs');
  const file = new URL('../src/styles/original/global.css', import.meta.url);
  const before = fs.readFileSync(file, 'utf8');
  const after = patchGlobalCss(before);
  fs.writeFileSync(file, after);
  const n = (s) => (s.match(/var\(--fs-mm?\)/g) || []).length;
  console.log(`global.css: ${n(after)} small-text rules use the readable tokens (${n(after) - n(before)} changed)`);
}
