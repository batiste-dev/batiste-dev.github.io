/* Panel del propietario (solo con ?admin=1): añadir, editar y eliminar contenido sin escribir JSON.
   Guarda en IndexedDB de ESTE navegador, igual que la importación: {json:[...], files:{nombre: File}}.
   Para publicar: "Descargar .json" + copiar los medios a assets/ (ver README). */
(() => {
  const A = window.AIP;
  if (!A) return;
  const base = v => String(v).split(/[\\/]/).pop();
  const slug = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'item';
  const uniq = (b, taken) => { const t = new Set(taken); let n = b; for (let i = 2; t.has(n); i++) n = `${b}-${i}`; return n; };
  const txt = v => String(v ?? '').trim();
  const lines = v => String(v ?? '').split('\n').map(x => x.trim()).filter(Boolean);
  const pairs = v => lines(v).filter(l => l.includes('|')).map(l => { const i = l.indexOf('|'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; });
  const TXT = ['date', 'title', 'sub', 'desc'];

  // formulario plano (nombres de campo) -> entrada JSON; omite lo vacío
  function toEntry(f) {
    let e;
    if (f.section && f.section !== 'ia') {
      const lang = p => { const o = {}; TXT.forEach(k => { if (txt(f[p + k])) o[k] = txt(f[p + k]); }); const b = lines(f[p + 'bullets']); if (b.length) o.bullets = b; return o; };
      e = { section: f.section, name: f.name, es: lang('es_') };
      const en = lang('en_'); if (Object.keys(en).length) e.en = en;
    } else {
      e = { name: f.name, cat: f.cat, st: f.st, t: +f.t, s: +f.s, es: [txt(f.es0), txt(f.es1)] };
      const tags = txt(f.tags).split(',').map(x => x.trim()).filter(Boolean); if (tags.length) e.tags = tags;
      if (txt(f.en0) || txt(f.en1)) e.en = [txt(f.en0), txt(f.en1)];
      if (txt(f.h_es) || txt(f.h_en)) e.h = [txt(f.h_es), txt(f.h_en)];
      const d = { es: lines(f.d_es), en: lines(f.d_en) }; if (d.es.length || d.en.length) e.d = d;
      if (f.pin) e.pin = true; if (txt(f.o)) e.o = +f.o;
      const sp = { es: pairs(f.sp_es), en: pairs(f.sp_en) }; if (sp.es.length || sp.en.length) e.sp = sp;
      Object.keys(e).forEach(k => { if (e[k] === undefined || e[k] !== e[k]) delete e[k]; });
    }
    ['img', 'video'].forEach(k => { if (typeof f[k] === 'string' && f[k]) e[k] = f[k]; });
    return e;
  }
  // entrada JSON -> formulario plano (inversa de toEntry)
  function fromEntry(e) {
    const o = { section: e.section || 'ia', name: e.name, img: e.img, video: e.video };
    if (e.section && e.section !== 'ia') {
      ['es', 'en'].forEach(l => { const c = e[l] || {}; TXT.forEach(k => { o[`${l}_${k}`] = c[k] || ''; }); o[`${l}_bullets`] = (c.bullets || []).join('\n'); });
      return o;
    }
    const sp = l => ((e.sp || {})[l] || []).map(([k, v]) => `${k} | ${v}`).join('\n');
    return Object.assign(o, { cat: e.cat, st: e.st, t: e.t, s: e.s, pin: !!e.pin, o: e.o ?? '', d_es: ((e.d || {}).es || []).join('\n'), d_en: ((e.d || {}).en || []).join('\n'), tags: (e.tags || []).join(', '), es0: e.es[0], es1: e.es[1] || '',
      en0: (e.en || [])[0] || '', en1: (e.en || [])[1] || '', h_es: (e.h || [])[0] || '', h_en: (e.h || [])[1] || '', sp_es: sp('es'), sp_en: sp('en') });
  }
  A.editor = { slug, uniq, toEntry, fromEntry };

  if (!A.admin) return;
  const host = document.getElementById('ai-projects');
  if (!host) return;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const SEC = { ia: 'Proyecto de IA', experience: 'Experiencia', projects: 'Proyectos', education: 'Formación', skills: 'Habilidades' };
  const opts = (a, lab = x => x) => a.map(x => `<option value="${x}">${lab(x)}</option>`).join('');
  const fld = (label, name, o = {}) => `<label${o.df ? ` data-for="${o.df}"` : ''}>${label}` +
    (o.area ? `<textarea name="${name}" rows="${o.area}"${o.req ? ' required' : ''}></textarea>` : `<input name="${name}" type="${o.type || 'text'}"${o.accept ? ` accept="${o.accept}"` : ''}${o.req ? ' required' : ''}>`) + '</label>';
  const lang = (p, L) => fld(`${L} · fecha`, p + 'date', { df: 'experience projects education' }) + fld(`${L} · título *`, p + 'title', { req: p === 'es_' }) +
    fld(`${L} · subtítulo`, p + 'sub', { df: 'experience projects education' }) + fld(`${L} · descripción`, p + 'desc', { area: 3, df: 'experience projects' }) +
    fld(`${L} · puntos (uno por línea)`, p + 'bullets', { area: 4, df: 'experience projects skills' });

  const el = document.createElement('details');
  el.className = 'editor';
  el.innerHTML = `<summary class="btn btn--ghost">Añadir / editar contenido</summary><form class="editor__form" tabindex="-1">` +
    `<label>Sección<select name="section">${opts(Object.keys(SEC), k => SEC[k])}</select></label>` +
    `<fieldset data-for="ia">${fld('Título visible *', 'name', { req: true })}` +
    `<label>Categoría<select name="cat">${opts(['apps', 'industrial', 'rag', 'trading', 'research', 'study'])}</select></label>` +
    `<label>Estado<select name="st">${opts(['active', 'paused', 'done', 'doc', 'proto'])}</select></label>` +
    `<label>Nivel (1 grande, 2, 3 plegado)<select name="t">${opts([1, 2, 3]).replace('value="2"', 'value="2" selected')}</select></label>` +
    `<label><input type="checkbox" name="pin"> Siempre visible (aunque sea nivel 3)</label>` + fld('Orden dentro del nivel (1 = primero)', 'o', { type: 'number' }) + +
    `<label>Complejidad (1-5)<select name="s">${opts([1, 2, 3, 4, 5])}</select></label>` +
    fld('Etiquetas (separadas por comas)', 'tags') + fld('Qué es (es) *', 'es0', { area: 2, req: true }) + fld('Problema (es)', 'es1', { area: 2 }) +
    fld('Qué es (en)', 'en0', { area: 2 }) + fld('Problema (en)', 'en1', { area: 2 }) +
    fld('Detalles de la tarjeta grande (es) · uno por línea', 'd_es', { area: 5 }) + fld('Detalles de la tarjeta grande (en)', 'd_en', { area: 5 }) +
    fld('Titular, solo nivel 1 (es)', 'h_es') + fld('Titular, solo nivel 1 (en)', 'h_en') +
    fld('Datos clave, solo nivel 1 (es) · «Clave | Valor» por línea', 'sp_es', { area: 4 }) + fld('Datos clave, solo nivel 1 (en)', 'sp_en', { area: 4 }) + `</fieldset>` +
    `<fieldset data-for="experience projects education skills">${lang('es_', 'Español')}${lang('en_', 'Inglés')}</fieldset>` +
    fld('Imagen', 'img', { type: 'file', accept: 'image/*', df: 'ia experience projects' }) + fld('Vídeo', 'video', { type: 'file', accept: 'video/*', df: 'ia experience projects' }) +
    `<label data-for="ia">Más imágenes (galería, se añaden a las que ya tenga)<input name="imgs" type="file" accept="image/*" multiple></label><label data-for="ia" data-q="imgs"><input type="checkbox" name="quitar_imgs"> Quitar la galería</label>` +
    `<label data-for="ia experience projects" data-q="img"><input type="checkbox" name="quitar_img"> Quitar imagen</label>` +
    `<label data-for="ia experience projects" data-q="video"><input type="checkbox" name="quitar_video"> Quitar vídeo</label>` +
    `<button type="submit" class="btn">Guardar</button> <button type="button" class="btn btn--ghost" data-cancel>Cancelar edición</button> <span role="status"></span></form>` +
    `<ul class="editor__list"></ul><details class="editor__builtin"><summary>Contenido ya publicado (editar u ocultar)</summary><ul class="editor__list" data-builtin></ul></details><p class="editor__tools"><button type="button" class="btn btn--ghost" data-dl>Descargar .json</button> ` +
    `<label class="btn btn--ghost">Importar .json…<input type="file" accept=".json,image/*,video/*" multiple hidden></label> ` +
    `<button type="button" class="btn btn--ghost" data-wipe>Borrar todo lo guardado</button></p>`;
  host.before(el);

  const form = el.querySelector('form'), sel = form.elements.section, st = el.querySelector('[role=status]'), ul = el.querySelector('ul'), bul = el.querySelector('[data-builtin]');
  const say = m => { st.textContent = m; };
  let cur = null; // entrada que se está editando
  const get = () => A.idb('readonly', s => s.get('data')).catch(() => null).then(d => ({ json: [], files: {}, ...d }));
  const put = d => A.idb('readwrite', s => s.put(d, 'data')).then(() => true, () => false);
  const gc = (json, files) => { const used = new Set(json.flatMap(j => [j.img, j.video, ...(j.imgs || []).map(x => typeof x === 'string' ? x : x.src)]).filter(Boolean).map(base)); return Object.fromEntries(Object.entries(files).filter(([n]) => used.has(n))); };

  // hidden + disabled: un required oculto bloquearía el envío y disabled lo saca de FormData
  function sync() {
    el.querySelectorAll('[data-for]').forEach(n => {
      const on = n.dataset.for.split(' ').includes(sel.value);
      n.hidden = !on; n.disabled = !on;
      n.querySelectorAll('input,textarea,select').forEach(c => { c.disabled = !on; });
    });
    form.querySelectorAll('[data-q]').forEach(n => {
      const show = !n.hidden && cur && (n.dataset.q === 'imgs' ? (cur.imgs || []).length : cur[n.dataset.q]);
      n.hidden = !show; n.querySelector('input').disabled = !show;
    });
  }
  const clear = () => { form.reset(); delete form.dataset.edit; cur = null; sel.disabled = false; form.elements.name.readOnly = false; sync(); };
  let BL = []; // lo ya publicado que se puede editar u ocultar
  const aiEntry = p => ({ name: p.name, cat: p.cat, st: p.st, t: p.t, s: p.s, pin: p.pin, o: p.o, tags: p.tags, d: p.d, imgs: p.imgs, es: p.es, en: p.en, h: p.h, sp: p.sp, img: p.src, video: p.video });
  async function draw() {
    const { json } = await get();
    const mod = j => j.replaces || A.base.has(j.name);
    ul.innerHTML = json.map(j => {
      const off = j.hide || j.hidden;
      return `<li>${off ? 'Oculto' : mod(j) ? 'Modificado' : SEC[j.section || 'ia']} · ${esc(j.hide || j.name)} ` +
        (off ? '' : `<button type="button" data-edit="${esc(j.name)}">Editar</button> `) +
        `<button type="button" data-del="${esc(j.name)}">${off || mod(j) ? 'Restaurar' : 'Eliminar'}</button></li>`;
    }).join('');
    BL = [...(A.P || []).filter(p => !p.up && A.base.has(p.name)).map(p => ({ label: `IA · ${p.name}`, entry: aiEntry(p), hide: { name: p.name, hidden: true } })),
      ...(A.builtins ? A.builtins() : []).filter(b => !b.hidden && !json.some(j => j.replaces === b.id)).map(b => ({ label: `${SEC[b.section]} · ${b.label}`, entry: b.entry, hide: { section: b.section, name: 'hide-' + b.id, hide: b.id } }))];
    bul.innerHTML = BL.map((b, k) => `<li>${esc(b.label)} <button type="button" data-bedit="${k}">Editar</button> <button type="button" data-bhide="${k}">Ocultar</button></li>`).join('');
  }
  function startEdit(e) {
    clear(); cur = e; sel.value = e.section || 'ia'; sel.disabled = true; form.elements.name.readOnly = true;
    form.dataset.edit = e.name; sync();
    Object.entries(fromEntry(e)).forEach(([k, v]) => { const c = form.elements[k]; if (c && c.type !== 'file' && v !== undefined) { if (c.type === 'checkbox') c.checked = !!v; else c.value = v; } });
    el.open = true; form.focus(); say(`Editando «${e.name}»`);
  }
  sel.onchange = sync;
  sync(); draw();
  el.querySelector('[data-cancel]').onclick = () => { clear(); say(''); el.open = false; };

  form.onsubmit = async ev => {
    ev.preventDefault();
    const fd = new FormData(form), f = Object.fromEntries(fd), sec = sel.value, edit = form.dataset.edit;
    f.section = sec;
    const { json: pj, files: pf } = await get();
    const names = pj.map(j => j.name);
    if (edit) f.name = edit;
    else if (sec === 'ia') {
      f.name = txt(f.name);
      if (names.includes(f.name) || (A.P || []).some(p => p.name === f.name)) return say(`Ya existe «${f.name}»`);
    } else f.name = uniq(`${sec}-${slug(f.es_title)}`, names);
    delete f.img; delete f.video;
    const e = toEntry(f), old = edit && (pj.find(j => j.name === edit) || cur), files = { ...pf };
    if (cur && cur.replaces) e.replaces = cur.replaces;
    for (const [k, dir] of [['img', 'assets/img/projects/'], ['video', 'assets/video/']]) {
      const c = form.elements[k], file = !c.disabled && c.files[0];
      if (file) {
        if (pj.some(j => j.name !== e.name && [j.img, j.video].some(v => v && base(v) === file.name))) return say(`Renombra el archivo «${file.name}»`);
        files[file.name] = file; e[k] = dir + file.name;
      } else if (old && old[k] && !form.elements['quitar_' + k].checked) e[k] = old[k];
    }
    // galería: se conserva la anterior (salvo «quitar») y se suman las nuevas
    const gi = form.elements.imgs, keep = old && old.imgs && !form.elements.quitar_imgs.checked ? old.imgs : [], add = [];
    for (const file of (gi && !gi.disabled ? [...gi.files] : [])) {
      if (pj.some(j => j.name !== e.name && [j.img, j.video, ...(j.imgs || []).map(x => typeof x === 'string' ? x : x.src)].some(v => v && base(v) === file.name))) return say(`Renombra el archivo «${file.name}»`);
      files[file.name] = file; add.push({ src: 'assets/img/projects/' + file.name });
    }
    if (keep.length || add.length) e.imgs = [...keep, ...add];
    const json = edit && pj.some(j => j.name === edit) ? pj.map(j => j.name === edit ? e : j) : [...pj, e];
    if (!await put({ json, files: gc(json, files) })) return say('No se ha guardado');
    document.dispatchEvent(new Event('aip:change'));
    clear(); draw();
    say('Guardado.');
  };

  ul.onclick = async ev => {
    const b = ev.target.closest('button'); if (!b) return;
    const { json, files } = await get();
    if (b.dataset.edit) {
      const e = json.find(j => j.name === b.dataset.edit); if (e) startEdit(e);
    } else if (b.dataset.del && confirm(`¿Eliminar «${b.dataset.del}»?`)) {
      const rest = json.filter(j => j.name !== b.dataset.del);
      if (!await put({ json: rest, files: gc(rest, files) })) return say('No se ha guardado');
      if (cur && cur.name === b.dataset.del) clear();
      document.dispatchEvent(new Event('aip:change')); draw();
    }
  };

  bul.onclick = async ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.bedit) return startEdit(JSON.parse(JSON.stringify(BL[+b.dataset.bedit].entry)));
    if (!b.dataset.bhide || !confirm('¿Ocultar este contenido? Podrás restaurarlo desde la lista de arriba.')) return;
    const { json, files } = await get(), h = BL[+b.dataset.bhide].hide;
    if (!await put({ json: [...json.filter(j => j.name !== h.name), h], files })) return say('No se ha guardado');
    document.dispatchEvent(new Event('aip:change'));
  };
  document.addEventListener('aip:rendered', draw);

  el.querySelector('[data-dl]').onclick = async () => {
    const pub = await fetch('assets/data/projects.json').then(r => r.ok ? r.json() : []).catch(() => []);
    const all = [...new Map([...pub, ...(await get()).json].filter(j => j && j.name).map(j => [j.name, j])).values()]; // lo guardado gana
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([JSON.stringify(all, null, 2)], { type: 'application/json' })), download: 'projects.json' });
    a.click(); URL.revokeObjectURL(a.href);
  };
  el.querySelector('[data-wipe]').onclick = async () => {
    if (!confirm('¿Borrar todo lo guardado en este navegador?')) return;
    await A.idb('readwrite', s => s.delete('data')).catch(() => {});
    clear(); document.dispatchEvent(new Event('aip:change')); draw();
  };

  // importar: mismo parseo/merge que antes vivía en ai-projects.js
  const imp = el.querySelector('.editor__tools input');
  imp.onchange = async () => {
    const fs = [...imp.files], js = fs.filter(f => /\.json$/i.test(f.name));
    imp.value = '';
    if (!js.length) return say('Falta el archivo .json.');
    let list = [];
    try { for (const f of js) list = list.concat(JSON.parse(await f.text())); } catch { return say('El JSON no es válido.'); }
    const prev = await get();
    const byName = new Map([...prev.json, ...list].filter(j => j && j.name).map(j => [j.name, j]));
    const saved = { json: [...byName.values()], files: { ...prev.files, ...Object.fromEntries(fs.filter(f => !js.includes(f)).map(f => [f.name, f])) } };
    const kept = await put(saved);
    document.dispatchEvent(new Event('aip:change')); draw();
    say(`${list.filter(j => j && j.name).length} entrada(s) importadas${kept ? ' y guardadas en este navegador' : ' (sin guardar)'}.`);
  };
})();
