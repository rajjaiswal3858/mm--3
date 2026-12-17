// BaseInput behaviour (animated placeholder + `-active` state) and admission form submission.
// Validation itself is StringTune's form module (`string-input` rules); a valid submit fires
// `form:submit:<string-id>`, after which the data is posted to the theme's REST endpoint.
import { VT } from './vt';

type Field = { root: HTMLElement; input: HTMLInputElement | HTMLTextAreaElement; ph: VT | null; focused: boolean };
const fields = new WeakMap<HTMLElement, Field>();

const update = (f: Field) => {
  const empty = f.input.value.length === 0;
  f.root.classList.toggle('-active', f.focused || !empty);
  if (f.ph) f.ph.toggle(empty);
};

/** Wire every `.field` inside `root` (page forms on boot, pop-up form when mounted). */
export function initFields(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('.field').forEach((el) => {
    if (fields.has(el)) return;
    const input = el.querySelector<HTMLInputElement | HTMLTextAreaElement>('input, textarea');
    if (!input) return;
    const tpl = el.querySelector<HTMLTemplateElement>('template[data-mm-placeholder]');
    const ph = tpl ? new VT({ template: tpl, name: '-t-placeholder', enter: 3000, leave: 3000 }) : null;
    const f: Field = { root: el, input, ph, focused: false };
    fields.set(el, f);
    if (ph && !input.value) ph.mountStatic();
    input.addEventListener('focus', () => { f.focused = true; update(f); });
    input.addEventListener('blur', () => { f.focused = false; update(f); });
    input.addEventListener('input', () => update(f));
    update(f);
  });
}

/** Clear a form after a successful send (BaseInput's `form-send` handler). */
export function resetForm(form: HTMLFormElement) {
  form.querySelectorAll<HTMLElement>('.field').forEach((el) => {
    const f = fields.get(el);
    if (!f) return;
    f.input.value = '';
    f.input.dispatchEvent(new Event('input', { bubbles: true }));
    f.focused = false;
    update(f);
  });
  form.querySelectorAll<HTMLInputElement>('input[type="checkbox"]').forEach((c) => (c.checked = false));
}

type Config = { submitUrl: string; i18n: { error: string } };

/** POST the form; resolves true on success, otherwise shows the message under the submit button. */
export async function submitAdmission(form: HTMLFormElement, cfg: Config): Promise<boolean> {
  const data: Record<string, string> = {};
  new FormData(form).forEach((v, k) => { data[k] = String(v); });
  const box = form.querySelector('.agreement input[type="checkbox"]') as HTMLInputElement | null;
  data.agreement = box && box.checked ? '1' : '0';
  setMessage(form, '');
  form.classList.add('-sending');
  try {
    const res = await fetch(cfg.submitUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(data),
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json.ok) return true;
    const first = json.errors ? Object.values(json.errors)[0] : json.message;
    setMessage(form, String(first || cfg.i18n.error));
    return false;
  } catch {
    setMessage(form, cfg.i18n.error);
    return false;
  } finally {
    form.classList.remove('-sending');
  }
}

function setMessage(form: HTMLFormElement, text: string) {
  let el = form.querySelector<HTMLElement>('.mm-form-message');
  if (!el) {
    el = document.createElement('p');
    el.className = 'mm-form-message -mm';
    el.setAttribute('role', 'alert');
    form.querySelector('.button-wrap')?.appendChild(el);
  }
  el.textContent = text;
  el.hidden = !text;
}
