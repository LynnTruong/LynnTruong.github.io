// Shared behaviour: language toggle, mobile menu, charts.
(function () {
  // LANGUAGE. English is the page itself; Vietnamese sits in data-vi.
  const items = [...document.querySelectorAll('[data-vi]')];
  items.forEach(el => { el._en = el.innerHTML; });
  const buttons = [...document.querySelectorAll('.lang button')];
  function setLang(lang) {
    items.forEach(el => {
      const vi = el.getAttribute('data-vi');
      el.innerHTML = lang === 'vi' && vi ? vi : el._en;
    });
    document.documentElement.lang = items.length ? lang : 'en';
    buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    try { localStorage.setItem('lang', lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }
  buttons.forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  // MOBILE MENU
  const burger = document.querySelector('.burger'), links = document.querySelector('.links');
  if (burger) {
    const setMenu = open => { links.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
    const isOpen = () => links.classList.contains('open');
    const close = document.createElement('button');
    close.type = 'button'; close.className = 'menu-close'; close.setAttribute('aria-label', 'Close menu');
    close.innerHTML = '<svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12 13 2l11 10"/></svg>';
    links.append(close);
    burger.addEventListener('click', () => setMenu(!isOpen()));
    close.addEventListener('click', () => { setMenu(false); burger.focus({ preventScroll: true }); });
    links.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('click', e => { if (isOpen() && !e.target.closest('.top')) setMenu(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { setMenu(false); burger.focus(); } });
  }

  // TOOLTIP
  const tip = document.createElement('div');
  tip.className = 'tip'; tip.hidden = true; document.body.append(tip);
  function showTip(x, y, title, text) {
    tip.replaceChildren();
    const b = document.createElement('b'); b.textContent = title;
    tip.append(b, text); tip.hidden = false;
    tip.style.left = Math.max(8, Math.min(x + 14, innerWidth - tip.offsetWidth - 8)) + 'px';
    tip.style.top = Math.max(8, y - tip.offsetHeight - 12) + 'px';
  }
  const hideTip = () => { tip.hidden = true; };
  addEventListener('scroll', hideTip, { passive: true });

  // BAR CHART. rows: [{name, value, tip, flag}]. Negative values grow left from zero.
  function bars(el, rows, fmt) {
    const max = Math.max(0, ...rows.map(r => r.value)), min = Math.min(0, ...rows.map(r => r.value));
    const left = min < 0 ? 28 : 0, room = 100 - left;   // left space holds negative labels
    const span = (max - min) || 1, zero = left + (-min / span) * room;
    const old = new Map([...el.children].map(n => [n.dataset.name, n]));
    rows.forEach(r => {
      let n = old.get(r.name);
      if (!n) {
        n = document.createElement('div'); n.className = 'row'; n.dataset.name = r.name; n.tabIndex = 0;
        n.setAttribute('role', 'img');
        n.innerHTML = '<span></span><div class="track"><div class="zero"></div><div class="fill"></div><div class="val"></div></div>';
        n.firstChild.textContent = r.name;
        n.addEventListener('pointermove', e => showTip(e.clientX, e.clientY, n._t[0], n._t[1]));
        n.addEventListener('pointerleave', hideTip);
        n.addEventListener('focus', () => { const q = n.getBoundingClientRect(); showTip(q.left + 90, q.top, n._t[0], n._t[1]); });
        n.addEventListener('blur', hideTip);
      }
      old.delete(r.name);
      const w = Math.abs(r.value) / span * room, neg = r.value < 0;
      const fill = n.querySelector('.fill'), val = n.querySelector('.val');
      n.querySelector('.zero').style.left = zero + '%';
      fill.style.left = (neg ? zero - w : zero) + '%'; fill.style.width = w + '%';
      fill.style.borderRadius = neg ? '4px 0 0 4px' : '0 4px 4px 0';
      fill.style.background = r.flag ? 'var(--loss)' : 'var(--bar)';
      val.textContent = fmt(r.value);
      val.style.left = (neg ? zero - w : zero + w) + '%';
      val.style.transform = neg ? 'translateX(-100%)' : '';
      n._t = [fmt(r.value), r.name + (r.tip ? '. ' + r.tip : '')];
      n.setAttribute('aria-label', r.name + ': ' + fmt(r.value));
      el.append(n);
    });
    old.forEach(n => n.remove());
  }

  // Row of toggle buttons
  function segment(el, onPick) {
    const bs = [...el.querySelectorAll('button')];
    bs.forEach(b => b.addEventListener('click', () => {
      bs.forEach(x => x.setAttribute('aria-pressed', x === b)); onPick(b.dataset.key);
    }));
  }
  // Table twin of a chart: every number readable without hovering
  function table(el, head, rows) {
    const t = document.createElement('table');
    const add = (cells, tag) => {
      const tr = t.insertRow();
      cells.forEach(c => { const x = document.createElement(tag); x.textContent = c; tr.append(x); });
    };
    add(head, 'th'); rows.forEach(r => add(r, 'td')); el.replaceChildren(t);
  }
  const money = v => (v < 0 ? '-$' : '$') + (Math.abs(v) >= 1e6 ? (Math.abs(v) / 1e6).toFixed(2) + 'M'
    : Math.abs(v) >= 1e3 ? (Math.abs(v) / 1e3).toFixed(1) + 'K' : Math.abs(v).toFixed(0));
  const pct = v => v.toFixed(1) + '%';

  window.site = { bars, segment, table, money, pct, lang: () => document.documentElement.lang };
  let saved = 'en'; try { saved = localStorage.getItem('lang') || 'en'; } catch (e) {}
  if (buttons.length) addEventListener('DOMContentLoaded', () => setLang(saved));
})();
