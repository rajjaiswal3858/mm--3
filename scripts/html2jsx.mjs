// Converts server-rendered HTML from the original build into JSX, preserving every attribute
// (Vue scope ids `data-v-*`, StringTune `string-*` attributes, inline CSS custom properties)
// and exact text whitespace (StringTune's split module works on text content).
//
// Usage:
//   node scripts/html2jsx.mjs <file.html> <cssSelectorLikeTag> [outFile]
// The second argument picks root nodes: "main>*" emits each child of <main> as a section,
// "header", "footer", etc. emit the first match.
import fs from 'node:fs';
import { parse } from 'parse5';

const SVG_ATTRS = {
  'stroke-width': 'strokeWidth', 'stop-color': 'stopColor', 'stop-opacity': 'stopOpacity',
  'vector-effect': 'vectorEffect', 'fill-rule': 'fillRule', 'clip-rule': 'clipRule',
  'stroke-linecap': 'strokeLinecap', 'stroke-linejoin': 'strokeLinejoin', 'clip-path': 'clipPath',
  'xmlns:xlink': 'xmlnsXlink', 'xlink:href': 'xlinkHref', 'stroke-dasharray': 'strokeDasharray',
  'stroke-dashoffset': 'strokeDashoffset', 'fill-opacity': 'fillOpacity', 'stroke-opacity': 'strokeOpacity',
  'stroke-miterlimit': 'strokeMiterlimit', 'font-size': 'fontSize', 'text-anchor': 'textAnchor',
};
const RENAME = { class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength', crossorigin: 'crossOrigin', autoplay: 'autoPlay', playsinline: 'playsInline', srcset: 'srcSet', ...SVG_ATTRS };
const BOOL = new Set(['muted', 'loop', 'autoplay', 'playsinline', 'disabled', 'checked', 'controls', 'required']);
const VOID = new Set(['img', 'br', 'input', 'hr', 'meta', 'link', 'source', 'path', 'polygon', 'stop', 'use', 'circle', 'rect', 'line', 'ellipse']);

const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const styleToObj = (s) => {
  const parts = s.split(';').map((p) => p.trim()).filter(Boolean);
  const props = parts.map((p) => {
    const i = p.indexOf(':');
    const k = p.slice(0, i).trim();
    const v = p.slice(i + 1).trim();
    const key = k.startsWith('--') ? JSON.stringify(k) : camel(k);
    return `${key}: ${JSON.stringify(v)}`;
  });
  return `{{ ${props.join(', ')} } as React.CSSProperties}`;
};
const escText = (t) => {
  if (!/[{}<>]/.test(t) && t === t.trim() && !t.includes('\n')) return t;
  return `{${JSON.stringify(t)}}`;
};

function attrs(node) {
  const out = [];
  for (const a of node.attrs || []) {
    let name = a.prefix ? `${a.prefix}:${a.name}` : a.name;
    let v = a.value;
    if (name === 'style') { if (v.trim()) out.push(`style=${styleToObj(v)}`); continue; }
    if (node.tagName === 'input' && name === 'value') { out.push(`defaultValue=${JSON.stringify(v)}`); continue; }
    if (node.tagName === 'input' && name === 'checked') { out.push('defaultChecked'); continue; }
    if (BOOL.has(name)) { out.push(RENAME[name] || name); continue; }
    if (name === 'decoding' && node.tagName !== 'img') { out.push(`{...{ decoding: ${JSON.stringify(v)} }}`); continue; }
    name = RENAME[name] || name;
    // HTTrack rewrote absolute asset paths/routes to relative files; restore the original URLs.
    if (['src', 'string-lazy', 'poster'].includes(name) && /^(images|videos|fonts)\//.test(v)) v = '/' + v;
    if (name === 'href' && /^[\w-]+\.html$/.test(v)) v = v === 'index.html' ? '/' : '/' + v.replace(/\.html$/, '');
    out.push(`${name}=${JSON.stringify(v)}`);
  }
  return out.length ? ' ' + out.join(' ') : '';
}

function toJsx(node, ind = '') {
  if (node.nodeName === '#comment') return '';
  if (node.nodeName === '#text') {
    const t = node.value;
    if (!t.trim()) return t.includes('\n') ? '' : `${ind}{" "}\n`;
    return `${ind}${escText(t)}\n`;
  }
  const tag = node.tagName;
  const a = attrs(node);
  let kids = node.childNodes || [];
  if (tag === 'template') kids = node.content.childNodes;
  if (tag === 'textarea') {
    const val = kids.map((k) => k.value || '').join('');
    return `${ind}<textarea${a}${val ? ` defaultValue=${JSON.stringify(val)}` : ''} />\n`;
  }
  const body = kids.map((k) => toJsx(k, ind + '  ')).join('');
  if (!body.trim()) return VOID.has(tag) || !kids.length ? `${ind}<${tag}${a} />\n` : `${ind}<${tag}${a}></${tag}>\n`;
  return `${ind}<${tag}${a}>\n${body}${ind}</${tag}>\n`;
}

function findAll(node, pred, acc = []) {
  if (pred(node)) acc.push(node);
  for (const c of node.childNodes || []) findAll(c, pred, acc);
  return acc;
}

const [, , file, sel, outFile] = process.argv;
const doc = parse(fs.readFileSync(file, 'utf8'));
let roots;
if (sel.endsWith('>*')) {
  const parent = findAll(doc, (n) => n.tagName === sel.slice(0, -2))[0];
  roots = parent.childNodes.filter((n) => n.tagName);
} else {
  const [tag, cls] = sel.split('.');
  roots = findAll(doc, (n) => n.tagName === tag && (!cls || (n.attrs || []).some((x) => x.name === 'class' && x.value.split(' ').includes(cls)))).slice(0, 1);
}
const out = roots.map((r, i) => `// ---- [${i}] <${r.tagName} class="${(r.attrs.find((x) => x.name === 'class') || {}).value || ''}">\n${toJsx(r, '')}`).join('\n');
if (outFile) fs.writeFileSync(outFile, out); else process.stdout.write(out);
