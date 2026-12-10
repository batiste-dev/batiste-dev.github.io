/* Contenido de las secciones (experience, projects, education, skills) desde JSON, y control de lo ya escrito en index.html.
   Mismo origen que ai-projects.js: assets/data/projects.json (público) + IndexedDB (lo del propietario).
   Entrada nueva:    { "section": "experience", "name": "unico", "es": {date,title,sub,desc,bullets[]}, "en": {...}, "img", "video" }
   Reemplazar uno existente: igual, con "replaces": "<id>" (ver AIP.builtins). Ocultarlo: { "section", "name", "hide": "<id>" }. */
(() => {
  const A = window.AIP;
  if (!A || !A.idb) return;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const base = v => String(v).split(/[\\/]/).pop();
  const bul = b => Array.isArray(b) && b.length ? b.map(x => `<li>${esc(x)}</li>`) : [];
  const media = (e, cls) => e.video
    ? `<video class="${cls}" src="${esc(e.video)}"${e.img ? ` poster="${esc(e.img)}"` : ''} controls muted playsinline preload="none"></video>`
    : e.img ? `<img class="${cls}" src="${esc(e.img)}" alt="${esc(e.name)}" loading="lazy" decoding="async" data-zoom tabindex="0" role="button" onerror="this.remove()">` : '';

  // sección -> [dónde se añade, cómo se pinta, selector de cada elemento, sufijo i18n -> campo]
  const S = {
    experience: ['#experience .timeline', (e, c, d) => `<li class="timeline__item" data-extra><div class="timeline__date">${esc(c.date)}</div><div class="timeline__content"><h3 class="timeline__role">${esc(c.title)}${d}</h3>` +
      `<p class="timeline__company">${esc(c.sub)}</p>${c.desc ? `<p>${esc(c.desc)}</p>` : ''}<ul class="timeline__bullets">${bul(c.bullets).join('')}</ul>${media(e, '')}</div></li>`,
      '.timeline__item', { Date: 'date', Role: 'title', Company: 'sub' }],
    education: ['#education .section__body', (e, c, d) => `<div class="edu" data-extra><div class="edu__period">${esc(c.date)}</div><div class="edu__body"><h3>${esc(c.title)}${d}</h3><p>${esc(c.sub)}</p></div></div>`,
      '.edu', { Period: 'date', Title: 'title', Inst: 'sub' }],
    skills: ['#skills .skills', (e, c, d) => `<div class="skill-block" data-extra><div class="skill-block__head"><h3 class="skill-block__title">${esc(c.title)}${d}</h3></div><ul>${bul(c.bullets).join('')}</ul></div>`,
      '.skill-block', { Title: 'title' }],
    projects: ['#projects .cases', (e, c, d) => `<article class="stage case spot" data-extra><div class="stage__txt"><p class="stage__name"><span>${esc(c.date)}</span>${d}</p><h3>${esc(c.title)}</h3>` +
      `<p class="case__role">${esc(c.sub)}</p>${c.desc ? `<p>${esc(c.desc)}</p>` : ''}</div>${media(e, 'stage__img')}${c.bullets ? `<ul class="case__did">${bul(c.bullets).join('')}</ul>` : ''}</article>`,
      '.case', { Date: 'date', Title: 'title', Role: 'sub', Desc: 'desc' }]
  };

  let items = [];
  const isObj = o => o && typeof o === 'object' && !Array.isArray(o);
  const valid = j => j && j.name && S[j.section] && isObj(j.es);
  const tomb = j => j && j.name && S[j.section] && j.hide;
  const plain = v => String(v ?? '').replace(/<[^>]+>/g, '').trim();

  // Elementos ya escritos en index.html: id estable por posición (shortcut: si se reordenan en el HTML, los ids cambian).
  // Devuelve [{id, section, node, label, hidden, entry}]; entry es lo que se carga en el formulario para editarlo.
  function builtins() {
    const out = [], I = window.I18N || {};
    Object.entries(S).forEach(([sec, [hs, , is, map]]) => {
      const host = document.querySelector(hs);
      if (!host) return;
      [...host.children].filter(n => n.matches(is) && !n.hasAttribute('data-extra')).forEach((node, i) => {
        const id = `${sec}-${i}`;
        const key = [...node.querySelectorAll('[data-i18n],[data-i18n-html]')].map(x => x.dataset.i18n || x.dataset.i18nHtml).find(k => /^\w+\.[a-z]\d+[A-Z]/.test(k));
        const pre = key && key.match(/^\w+\.([a-z]\d+)/)[1];
        const entry = { section: sec, name: id, replaces: id };
        ['es', 'en'].forEach(L => {
          const g = (I[L] || {})[sec] || {}, o = {}, bs = [];
          Object.keys(g).forEach(k => {
            const m = pre && k.match(new RegExp(`^${pre}([A-Z]\\w*)$`));
            if (!m) return;
            if (map[m[1]]) o[map[m[1]]] = plain(g[k]);
            else if (/^B\d+$/.test(m[1])) bs.push([+m[1].slice(1), plain(g[k])]);
          });
          if (sec === 'skills') node.querySelectorAll('li').forEach(li => bs.push([bs.length, plain(li.textContent)]));
          if (bs.length) o.bullets = bs.sort((a, b) => a[0] - b[0]).map(x => x[1]);
          entry[L] = o;
        });
        out.push({ id, section: sec, node, entry, hidden: node.style.display === 'none', label: entry.es.title || plain(node.querySelector('h3')?.textContent) || id });
      });
    });
    return out;
  }
  A.builtins = builtins;

  async function load() {
    const pub = await fetch('assets/data/projects.json').then(r => r.ok ? r.json() : []).catch(() => []);
    const saved = await A.idb('readonly', s => s.get('data')).catch(() => null);
    const urls = Object.fromEntries(Object.entries(saved?.files || {}).map(([n, b]) => [n, URL.createObjectURL(b)]));
    const fix = v => v ? urls[base(v)] || v : v;
    const own = (saved?.json || []).filter(j => valid(j) || tomb(j)).map(j => ({ ...j, up: true, img: fix(j.img), video: fix(j.video) }));
    const names = new Set(own.map(j => j.name));
    items = [...pub.filter(j => (valid(j) || tomb(j)) && !names.has(j.name)), ...own]; // lo subido pisa al fichero (mismo name)
    render();
  }

  function render() {
    document.querySelectorAll('[data-extra]').forEach(n => n.remove());
    const lang = document.documentElement.lang || 'es', all = builtins();
    all.forEach(b => { b.node.style.display = ''; });
    const byId = Object.fromEntries(all.map(b => [b.id, b]));
    // oculta lo ocultado y lo reemplazado
    items.forEach(e => { const b = byId[e.hide || e.replaces]; if (b) b.node.style.display = 'none'; });
    items.filter(valid).forEach(e => {
      const [sel, draw] = S[e.section], host = document.querySelector(sel);
      if (!host) return;
      const c = e[lang] || e.en || e.es;
      const d = A.admin && e.up ? ` <button type="button" class="ai-del" data-name="${esc(e.name)}">${lang === 'es' ? 'Eliminar' : 'Delete'}</button>` : '';
      const orig = byId[e.replaces]; // el reemplazo ocupa el sitio del original
      if (orig) orig.node.insertAdjacentHTML('beforebegin', draw(e, c, d)); else host.insertAdjacentHTML('beforeend', draw(e, c, d));
    });
    document.dispatchEvent(new Event('aip:rendered'));
  }

  document.addEventListener('click', async ev => {
    const b = ev.target.closest('[data-extra] .ai-del');
    if (!b) return;
    if (!confirm((document.documentElement.lang || 'es') === 'es' ? `¿Eliminar «${b.dataset.name}»?` : `Delete "${b.dataset.name}"?`)) return;
    const d = await A.idb('readonly', s => s.get('data')).catch(() => null);
    if (d) await A.idb('readwrite', s => s.put({ ...d, json: d.json.filter(j => j.name !== b.dataset.name) }, 'data')).catch(() => {});
    document.dispatchEvent(new Event('aip:change'));
  });
  document.addEventListener('aip:change', load);
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  load();
  window.AIP.extras = { valid };
})();
