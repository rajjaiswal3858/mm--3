// Cookie consent banner + settings popup ("fdcm" widget), ported from the original design.
// Markup/classes match the original so the extracted `.fdcm--*` styles apply unchanged.

type Setting = { accept: () => void; deny: () => void; value: boolean; description: string; readOnly?: boolean };

const safeStorage = {
  get(k: string): string | null { try { return localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } },
  remove(k: string) { try { localStorage.removeItem(k); } catch { /* storage unavailable */ } },
};

// Expiring key/value store used by the original ("StringStorage").
const store = {
  get(key: string, def = '') {
    this.check(key);
    const raw = safeStorage.get(key);
    return raw == null ? def : JSON.parse(raw).value;
  },
  set(key: string, value: string, days = 30) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    safeStorage.set(key, JSON.stringify({ timestamp: d.getTime(), value }));
  },
  has(key: string) { this.check(key); return safeStorage.get(key) !== null; },
  check(key: string) {
    const raw = safeStorage.get(key);
    if (!raw) return;
    try { if (JSON.parse(raw).timestamp < Date.now()) safeStorage.remove(key); } catch { safeStorage.remove(key); }
  },
};

const el = (tag: string, cls?: string, html?: string) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
};

class CookieConsent {
  private settings: Record<string, Setting> = {};
  private handlers: Record<string, Array<(arg?: any) => void>> = {};

  use(name: string, s: Setting) { this.settings[name] = s; }
  on(ev: string, fn: (arg?: any) => void) { (this.handlers[ev] ||= []).push(fn); }
  private fire(ev: string, arg?: any) { (this.handlers[ev] || []).forEach((f) => f(arg)); }

  acceptAll() { safeStorage.set('cookieConsent', 'acceptAll'); this.fire('acceptAll'); }
  deny() {
    safeStorage.set('cookieConsent', 'deny');
    this.fire('deny');
    document.cookie.split(';').forEach((c) => {
      const i = c.indexOf('=');
      document.cookie = (i > -1 ? c.slice(0, i) : c) + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT';
    });
  }

  private removeLater(node: Element | null, ms = 300) {
    if (!node) return;
    setTimeout(() => node.parentNode && node.parentNode.removeChild(node), ms);
  }

  show(title: string, description: string) {
    const box = el('div', 'fdcm--container fdcm--setup -light-theme');
    box.id = 'cookie-consent-container';
    box.appendChild(el('div', 'fdcm--title', title));
    const desc = el('div', 'fdcm--description', description);
    const custom = el('button', 'fdcm--link', 'Customize Settings');
    custom.id = 'fdcm--open-advanced';
    custom.onclick = () => this.fire('openSettings');
    desc.appendChild(custom);
    box.appendChild(desc);
    const actions = el('div', 'fdcm--actions');
    const accept = el('button', 'accept-all fdcm--button -primary', 'Accept all');
    accept.onclick = () => { this.acceptAll(); box.className += ' -leave'; this.removeLater(box); };
    const reject = el('button', 'reject-all fdcm--button -secondary', 'Reject all');
    reject.onclick = () => { this.deny(); box.className += ' -leave'; this.removeLater(box); };
    actions.append(accept, reject);
    box.appendChild(actions);
    document.body.appendChild(box);
  }

  showSettings({ title, subtitle, description, email }: { title: string; subtitle: string; description: string; email: string }) {
    const popup = el('div', 'fdcm--popup fdcm--setup -light-theme');
    const overlay = el('span', 'fdcm--overlay');
    setTimeout(() => (overlay.className = 'fdcm--overlay -ready'), 0);
    overlay.onclick = () => popup.remove();
    const cont = el('div', 'fdcm--setting-container');
    cont.id = 'cookie-settings-container';
    setTimeout(() => (cont.className = 'fdcm--setting-container -ready'), 0);

    const close = () => {
      overlay.className = 'fdcm--overlay -leave';
      cont.className = 'fdcm--setting-container -leave';
      this.removeLater(popup);
    };
    const dismissBanner = () => {
      const b = document.getElementById('cookie-consent-container');
      if (b) { b.classList.add('-leave'); this.removeLater(b); }
    };

    const header = el('div', 'fdcm--header');
    header.appendChild(el('div', 'fdcm--title', title));
    const x = el('button', 'fdcm--icon-close');
    x.onclick = close;
    header.appendChild(x);
    cont.appendChild(header);

    const body = el('div', 'fdcm--body');
    const scroll = el('div', 'fdcm--body-scroll');
    scroll.appendChild(el('div', 'fdcm--title', subtitle));
    scroll.appendChild(el('div', 'fdcm--description', description));
    const list = el('div', 'fdcm--settings');
    for (const [name, s] of Object.entries(this.settings)) {
      const item = el('div', 'fdcm--settings-item' + (s.readOnly ? ' -readonly' : ''));
      const head = el('div', 'fdcm--item-head');
      head.addEventListener('click', () => item.classList.toggle('-opened'));
      const label = el('label', 'fdcm--label-wrap');
      const tc = el('div', 'fdcm--toggle-container');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = s.value;
      input.setAttribute('data-key', name);
      input.onchange = (e) => { (e.target as HTMLInputElement).checked ? s.accept() : s.deny(); this.fire('settingsChange'); };
      tc.append(input, el('div', 'fdcm--toggle'));
      label.append(tc, el('span', 'fdcm--toggle-label fdcm--subtitle', name));
      head.append(label, el('div', 'fdcm--icon-dropdown'));
      const content = el('div', 'fdcm--item-conent');
      content.appendChild(el('p', undefined, s.description));
      item.append(head, content);
      list.appendChild(item);
    }
    scroll.appendChild(list);
    const contact = el('div', 'fdcm--contact', 'For any queries in relation to our policy on cookies and your choices, please ');
    const mail = el('a', 'fdcm--link -secondary', 'contact us') as HTMLAnchorElement;
    mail.href = `mailto:${email}`;
    contact.appendChild(mail);
    scroll.appendChild(contact);
    body.appendChild(scroll);
    cont.appendChild(body);

    const actions = el('div', 'fdcm--actions');
    const all = el('button', 'accept-all fdcm--button -primary', 'Accept all');
    all.onclick = () => { this.acceptAll(); dismissBanner(); close(); };
    const none = el('button', 'regect-all fdcm--button -secondary', 'Reject all');
    none.onclick = () => { this.deny(); dismissBanner(); close(); };
    const save = el('button', 'save-settings fdcm--button -secondary', 'Save settings');
    save.onclick = () => {
      const boxes = Array.from(list.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'));
      this.fire('saveSettings', {
        enabled: boxes.filter((b) => b.checked).map((b) => b.dataset.key),
        disabled: boxes.filter((b) => !b.checked).map((b) => b.dataset.key),
      });
      dismissBanner();
      close();
    };
    actions.append(all, none, save);
    cont.appendChild(actions);
    popup.append(overlay, cont);
    document.body.appendChild(popup);
  }
}

let started = false;
export function startCookieConsent() {
  if (started) return;
  started = true;
  const cc = new CookieConsent();
  const description =
    'This website collects cookies to deliver better user experience and analyze our website traffic and performance; we never collect any personal data.';
  cc.use('Google Analytics', {
    accept: () => store.set('gaAccept', '1'),
    deny: () => store.set('gaAccept', '0'),
    value: true,
    description:
      'Google Analytics cookies are used to collect information about how visitors interact with our website. These cookies track data such as the number of visitors, the pages they visit, and the sources that referred them to our site. The data gathered is aggregated and anonymized, helping us understand website usage patterns and improve user experience. These cookies do not identify individual users and all information is used for statistical analysis only.',
  });
  if (!store.has('cookies-accept')) cc.show('Cookies', description);
  cc.on('openSettings', () => cc.showSettings({ title: 'Cookies settings', subtitle: 'Cookies', description, email: 'Info@marquismanor.com' }));
  cc.on('acceptAll', () => { store.set('gaAccept', '1'); store.set('cookies-accept', 'true'); });
  cc.on('deny', () => store.set('cookies-accept', 'true'));
  cc.on('saveSettings', () => store.set('cookies-accept', 'true'));
}
