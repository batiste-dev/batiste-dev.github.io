/* =========================================================
   Títulos y certificados · datos + rejilla con filtros + visor
   Para añadir uno: copia un objeto de C, guarda las imágenes en
   assets/img/titulos/<id>.webp (grande) y <id>-t.webp (miniatura).
   Fechas ISO (se formatean según el idioma). fr/de usan el texto en inglés.
   ========================================================= */
(() => {
  const C = [
    { id: 'unir-titulo', pages: ['unir-titulo', 'unir-programa'], cat: 'master', date: '2026-09-23',
      issuer: 'UNIR · Universidad Internacional de La Rioja', title: 'Programa Profesional en Inteligencia Artificial en Procesos Industriales y Manufactura',
      es: 'Título Propio · Sobresaliente (9,11) · 1.500 h · 60 ECTS · 13 nov 2025 – 26 jul 2026',
      en: 'UNIR own degree · Outstanding (9.11) · 1,500 h · 60 ECTS · 13 Nov 2025 – 26 Jul 2026' },
    { id: 'fp-tecnico-superior', pages: ['fp-tecnico-superior'], cat: 'fp', date: '2019-06-26',
      issuer: 'Generalitat Valenciana · IES Bernat Guinovart (Algemesí)', title: 'Título de Técnico Superior en Automatización y Robótica Industrial',
      es: 'Título oficial de Formación Profesional · calificación 7,80', en: 'Official vocational (VET) degree · grade 7.80' },
    { id: 'prl-electricidad-20h', pages: ['prl-electricidad-20h', 'prl-electricidad-20h-programa'], cat: 'electricidad', date: '2026-06-04',
      issuer: 'Terrassa Serveis de Prevenció', title: '2º Ciclo en Electricidad (montaje y mantenimiento en instalaciones eléctricas de alta y baja tensión)',
      es: '20 horas · 2–4 jun 2026 · convenios de la construcción y del metal', en: '20 hours · 2–4 Jun 2026 · construction and metal sector agreements' },
    { id: 'pemp-operador', pages: ['pemp-operador', 'pemp-operador-programa'], cat: 'electricidad', date: '2026-06-09',
      issuer: 'Formació Impro Terrassa (FORIMTE) · certificada por OCA CERT', title: 'Operador de PEMP · Norma UNE 58923:2020',
      es: '8 horas (4 teóricas y 4 prácticas) · tipos 3-A móvil vertical y 3-B móvil de brazo · válido hasta 9 jun 2031',
      en: 'Mobile elevating work platform (MEWP) operator · 8 hours (4 theory, 4 practice) · types 3-A vertical and 3-B boom · valid until 9 Jun 2031' },
    { id: 'kuka-college', pages: ['kuka-college-p2', 'kuka-college-p2-temario'], cat: 'robotica', date: '2023-02-24',
      issuer: 'KUKA College', title: 'Programación de robots 2 (KSS 8.x · KR C4 / KR C5)',
      es: '20–24 feb 2023 · impartido en MAFELEC Automation Technology', en: '20–24 Feb 2023 · held at MAFELEC Automation Technology' },
    { id: 'kuka-fdi-p2', pages: ['kuka-fdi-p2'], cat: 'robotica', date: '2023-02-24',
      issuer: 'Fundación para el Desarrollo y la Innovación', title: 'Programador KUKA P2',
      es: '35 horas · 20–24 feb 2023 · Almussafes', en: '35 hours · 20–24 Feb 2023 · Almussafes' },
    { id: 'ur-profesional', pages: ['ur-profesional'], cat: 'robotica', date: '2022-11-20',
      issuer: 'Universal Robots Academy', title: 'Itinerario profesional de e-Series', es: 'Certificado de participación', en: 'Certificate of participation' },
    { id: 'ur-aplicaciones', pages: ['ur-aplicaciones'], cat: 'robotica', date: '2022-11-20',
      issuer: 'Universal Robots Academy', title: 'Itinerario de aplicaciones de e-Series', es: 'Certificado de participación', en: 'Certificate of participation' },
    { id: 'ur-basico', pages: ['ur-basico'], cat: 'robotica', date: '2022-09-28',
      issuer: 'Universal Robots Academy', title: 'Itinerario básico de e-Series', es: 'Certificado de participación', en: 'Certificate of participation' },
    { id: 'bigschool-agentes', pages: ['bigschool-agentes'], cat: 'ia', date: '2026-06-28',
      issuer: 'BIG school · mouredev', title: 'Desarrollo con IA: Programa con Agentes', es: '6 horas', en: '6 hours' },
    { id: 'bigschool-ciberseguridad', pages: ['bigschool-ciberseguridad'], cat: 'ia', date: '2026-04-10',
      issuer: 'BIG school · mouredev', title: 'Ciberseguridad y Hacking Ético', es: '6 horas · detección de vulnerabilidades y defensa digital', en: '6 hours · vulnerability detection and digital defence' },
    { id: 'bigschool-de-0-a-produccion', pages: ['bigschool-de-0-a-produccion'], cat: 'ia', date: '2026-03-14',
      issuer: 'BIG school · mouredev', title: 'Desarrollo con IA: de 0 a Producción', es: '6 horas', en: '6 hours' },
    { id: 'anthropic-claude-code', pages: ['anthropic-claude-code'], cat: 'ia', date: '2026-02-08',
      issuer: 'Anthropic', title: 'Claude Code in Action', es: 'Certificado de finalización', en: 'Certificate of completion' },
    { id: 'racks-ai-specialist', pages: ['racks-ai-specialist'], cat: 'ia', date: '',
      issuer: 'Racks Academy', title: 'Basic Certification AI Specialist', es: 'Asistencia a las sesiones Racks Sprint AI', en: 'Attendance of the Racks Sprint AI sessions' },
    { id: 'bigschool-iniciacion-ia', pages: ['bigschool-iniciacion-ia'], cat: 'ia', date: '2025-10-06',
      issuer: 'BIG school · mouredev', title: 'Curso de Iniciación al Desarrollo con IA', es: '6 horas', en: '6 hours' },
    { id: 'ingelearn-industria-4', pages: ['ingelearn-industria-4'], cat: 'industria', date: '2025-12-03',
      issuer: 'Ingelearn', title: 'Proyecto 4.0: Automatización e Industria 4.0', es: '8 horas · PLC, Node-RED y Python aplicados a la industria · 1–3 dic 2025', en: '8 hours · PLC, Node-RED and Python applied to industry · 1–3 Dec 2025' },
    { id: 'ifm-io-link', pages: ['ifm-io-link'], cat: 'industria', date: '2025-12-18',
      issuer: 'ifm electronic', title: 'Webinar: Inteligencia Artificial en tus sensores IO-Link', es: 'Certificado de participación', en: 'Certificate of participation' }
  ];

  // Textos en francés y alemán (es/en van en cada objeto de C)
  const TX = {"unir-titulo": {"fr": "Titre propre UNIR · Excellent (9,11) · 1 500 h · 60 ECTS · 13 nov. 2025 – 26 juil. 2026", "de": "UNIR-Eigenabschluss · Ausgezeichnet (9,11) · 1.500 Std. · 60 ECTS · 13.11.2025 – 26.07.2026"}, "fp-tecnico-superior": {"fr": "Titre officiel de formation professionnelle · note 7,80", "de": "Staatlich anerkannter Berufsabschluss · Note 7,80"}, "kuka-college": {"fr": "20–24 févr. 2023 · dispensé chez MAFELEC Automation Technology", "de": "20.–24. Feb. 2023 · durchgeführt bei MAFELEC Automation Technology"}, "kuka-fdi-p2": {"fr": "35 heures · 20–24 févr. 2023 · Almussafes", "de": "35 Stunden · 20.–24. Feb. 2023 · Almussafes"}, "ur-profesional": {"fr": "Certificat de participation", "de": "Teilnahmezertifikat"}, "ur-aplicaciones": {"fr": "Certificat de participation", "de": "Teilnahmezertifikat"}, "ur-basico": {"fr": "Certificat de participation", "de": "Teilnahmezertifikat"}, "ingelearn-industria-4": {"fr": "8 heures · automates, Node-RED et Python appliqués à l’industrie · 1–3 déc. 2025", "de": "8 Stunden · SPS, Node-RED und Python in der Industrie · 1.–3. Dez. 2025"}, "ifm-io-link": {"fr": "Certificat de participation", "de": "Teilnahmezertifikat"}, "anthropic-claude-code": {"fr": "Certificat de réussite", "de": "Abschlusszertifikat"}, "bigschool-agentes": {"fr": "6 heures", "de": "6 Stunden"}, "bigschool-ciberseguridad": {"fr": "6 heures · détection de vulnérabilités et défense numérique", "de": "6 Stunden · Erkennung von Schwachstellen und digitale Verteidigung"}, "bigschool-de-0-a-produccion": {"fr": "6 heures", "de": "6 Stunden"}, "bigschool-iniciacion-ia": {"fr": "6 heures", "de": "6 Stunden"}, "racks-ai-specialist": {"fr": "Participation aux sessions Racks Sprint AI", "de": "Teilnahme an den Racks-Sprint-AI-Sessions"}, "prl-electricidad-20h": {"fr": "20 heures · 2–4 juin 2026 · conventions de la construction et de la métallurgie", "de": "20 Stunden · 2.–4. Juni 2026 · Tarifverträge Bau und Metall"}, "pemp-operador": {"fr": "Opérateur de PEMP (plateformes élévatrices mobiles de personnes) · 8 heures (4 théorie, 4 pratique) · types 3-A vertical et 3-B à bras · valable jusqu’au 9 juin 2031", "de": "Bediener von Hubarbeitsbühnen (PEMP) · 8 Stunden (4 Theorie, 4 Praxis) · Typen 3-A vertikal und 3-B Ausleger · gültig bis 9. Juni 2031"}};
  C.forEach(c => Object.assign(c, TX[c.id]));
  // Títulos y entidades traducidos (el original en español va en title/issuer). Los dos títulos oficiales enseñan además el nombre original.
  const TI = {"unir-titulo": {"en": "Professional Programme in Artificial Intelligence in Industrial and Manufacturing Processes", "fr": "Programme professionnel en intelligence artificielle dans les processus industriels et de fabrication", "de": "Berufsprogramm für Künstliche Intelligenz in Industrie- und Fertigungsprozessen"}, "fp-tecnico-superior": {"en": "Higher Vocational Technician in Industrial Automation and Robotics", "fr": "Technicien supérieur en automatisation et robotique industrielle", "de": "Höherer Techniker für Automatisierung und Industrierobotik"}, "prl-electricidad-20h": {"en": "Electricity, 2nd cycle (assembly and maintenance of high- and low-voltage electrical installations)", "fr": "Électricité, 2e cycle (montage et maintenance d’installations électriques haute et basse tension)", "de": "Elektrotechnik, 2. Zyklus (Montage und Wartung von Hoch- und Niederspannungsanlagen)"}, "pemp-operador": {"en": "MEWP operator · UNE 58923:2020 standard", "fr": "Opérateur de PEMP · norme UNE 58923:2020", "de": "Bediener von Hubarbeitsbühnen (PEMP) · Norm UNE 58923:2020"}, "kuka-college": {"en": "Robot programming 2 (KSS 8.x · KR C4 / KR C5)", "fr": "Programmation de robots 2 (KSS 8.x · KR C4 / KR C5)", "de": "Roboterprogrammierung 2 (KSS 8.x · KR C4 / KR C5)"}, "kuka-fdi-p2": {"en": "KUKA P2 Programmer", "fr": "Programmeur KUKA P2", "de": "KUKA-P2-Programmierer"}, "ur-profesional": {"en": "e-Series Professional pathway", "fr": "Parcours professionnel e-Series", "de": "e-Series Profi-Lernpfad"}, "ur-aplicaciones": {"en": "e-Series Applications pathway", "fr": "Parcours applications e-Series", "de": "e-Series Anwendungs-Lernpfad"}, "ur-basico": {"en": "e-Series Basic pathway", "fr": "Parcours de base e-Series", "de": "e-Series Basis-Lernpfad"}, "ingelearn-industria-4": {"en": "Project 4.0: Automation and Industry 4.0", "fr": "Projet 4.0 : automatisation et Industrie 4.0", "de": "Projekt 4.0: Automatisierung und Industrie 4.0"}, "ifm-io-link": {"en": "Webinar: Artificial Intelligence in your IO-Link sensors", "fr": "Webinaire : intelligence artificielle dans vos capteurs IO-Link", "de": "Webinar: Künstliche Intelligenz in Ihren IO-Link-Sensoren"}, "bigschool-agentes": {"en": "Development with AI: Programming with Agents", "fr": "Développement avec l’IA : programmer avec des agents", "de": "Entwicklung mit KI: Programmieren mit Agenten"}, "bigschool-ciberseguridad": {"en": "Cybersecurity and Ethical Hacking", "fr": "Cybersécurité et hacking éthique", "de": "Cybersicherheit und Ethical Hacking"}, "bigschool-de-0-a-produccion": {"en": "Development with AI: from 0 to Production", "fr": "Développement avec l’IA : de 0 à la production", "de": "Entwicklung mit KI: von 0 bis zur Produktion"}, "bigschool-iniciacion-ia": {"en": "Introductory Course to Development with AI", "fr": "Cours d’initiation au développement avec l’IA", "de": "Einführungskurs in die Entwicklung mit KI"}};
  const IS = {"kuka-fdi-p2": {"en": "Foundation for Development and Innovation (FDI)", "fr": "Fondation pour le développement et l’innovation (FDI)", "de": "Stiftung für Entwicklung und Innovation (FDI)"}};
  const OFFICIAL = ['unir-titulo', 'fp-tecnico-superior'];


  // Orden de importancia: nivel de la titulación, carácter oficial, relevancia para un ingeniero de automatización y horas.
  const ORDER = ['unir-titulo', 'fp-tecnico-superior', 'kuka-college', 'kuka-fdi-p2', 'ur-profesional', 'ur-aplicaciones', 'ur-basico',
    'ingelearn-industria-4', 'ifm-io-link', 'anthropic-claude-code', 'bigschool-agentes', 'bigschool-ciberseguridad', 'bigschool-de-0-a-produccion',
    'bigschool-iniciacion-ia', 'racks-ai-specialist', 'prl-electricidad-20h', 'pemp-operador'];
  C.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));

  const root = document.getElementById('titulos-list');
  const dlg = document.getElementById('visor');
  if (!root || !dlg) return;
  let cat = 'all', idx = 0, flat = [];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lang = () => document.documentElement.lang || 'es';
  const dict = () => (window.I18N[lang()] || window.I18N.es).titulos;
  const fmt = d => d ? new Intl.DateTimeFormat(lang(), d.length > 7 ? { year: 'numeric', month: 'short', day: 'numeric' } : { year: 'numeric', month: 'short' }).format(new Date(d)) : '';
  const txt = c => c[lang()] || c.en;
  const ttl = c => (TI[c.id] && TI[c.id][lang()]) || c.title;
  const iss = c => (IS[c.id] && IS[c.id][lang()]) || c.issuer;
  const src = (p, t) => `assets/img/titulos/${p}${t ? '-t' : ''}.webp`;
  const list = () => C.filter(c => cat === 'all' || c.cat === cat);

  function render() {
    const t = dict(), cats = ['all', ...new Set(C.map(c => c.cat))];
    root.innerHTML =
      `<div class="ai-filters" role="group" aria-label="${esc(t.filter)}">${cats.map(k =>
        `<button type="button" class="ai-chip${k === cat ? ' is-active' : ''}" data-cat="${k}" aria-pressed="${k === cat}">${t.cat[k]} <small>${k === 'all' ? C.length : C.filter(c => c.cat === k).length}</small></button>`).join('')}</div>` +
      `<ul class="tit-grid">${list().map(c =>
        `<li class="tit-card${c.cat === 'master' || c.cat === 'fp' ? ' tit-card--feat' : ''}"><button type="button" class="tit-open" data-id="${c.id}" aria-label="${esc(t.view)}: ${esc(ttl(c))}">` +
        `<span class="tit-thumb"><img src="${src(c.pages[0], 1)}" alt="" loading="lazy">${c.pages.length > 1 ? `<span class="tit-pages">${c.pages.length} ${esc(t.pages)}</span>` : ''}</span>` +
        `<span class="tit-info"><span class="tit-issuer">${esc(iss(c))}</span><span class="tit-title">${esc(ttl(c))}</span>` +
        (lang() !== 'es' && OFFICIAL.includes(c.id) ? `<span class="tit-orig">${esc(c.title)}</span>` : '') +
        `<span class="tit-meta">${esc([fmt(c.date), txt(c)].filter(Boolean).join(' · '))}</span></span></button></li>`).join('')}</ul>`;
  }

  function show() {
    const t = dict(), { c, p, i } = flat[idx];
    dlg.querySelector('img').src = src(p); dlg.querySelector('img').alt = `${iss(c)}: ${ttl(c)}`;
    dlg.querySelector('.visor__cap').textContent = `${iss(c)} · ${ttl(c)}${c.pages.length > 1 ? ` (${i + 1}/${c.pages.length})` : ''}`;
    dlg.querySelector('.visor__full').href = src(p); dlg.querySelector('.visor__full').textContent = t.full;
    dlg.querySelector('.visor__prev').setAttribute('aria-label', t.prev); dlg.querySelector('.visor__next').setAttribute('aria-label', t.next);
    dlg.querySelector('.visor__close').setAttribute('aria-label', t.close);
  }
  const go = n => { idx = (idx + n + flat.length) % flat.length; show(); };

  root.addEventListener('click', e => {
    const k = e.target.closest('.ai-chip');
    if (k) { cat = k.dataset.cat; render(); root.querySelector(`.ai-chip[data-cat="${cat}"]`)?.focus(); return; }
    const o = e.target.closest('.tit-open');
    if (!o) return;
    flat = list().flatMap(c => c.pages.map((p, i) => ({ c, p, i })));
    idx = Math.max(0, flat.findIndex(f => f.c.id === o.dataset.id));
    show(); dlg.showModal();
  });
  dlg.querySelector('.visor__prev').addEventListener('click', () => go(-1));
  dlg.querySelector('.visor__next').addEventListener('click', () => go(1));
  dlg.querySelector('.visor__close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });           // clic en el fondo
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
  // script.js cambia <html lang> al traducir: volver a pintar con el idioma nuevo
  new MutationObserver(() => { render(); if (dlg.open) show(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  render();
})();
