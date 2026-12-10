(() => {

  /* barra de progreso de lectura */
  const bar = document.querySelector('.scroll-bar');
  if (bar) addEventListener('scroll', () => { const m = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${m > 0 ? scrollY / m : 0})`; }, { passive: true });


  /* =========================================================
     Theme (dark / light)
     ========================================================= */
  const THEME_KEY = 'portfolio.theme.v2';

  function getInitialTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return 'light'; // claro por defecto; el oscuro es opcional
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
  }

  applyTheme(getInitialTheme());

  const themeBtn = document.querySelector('.theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem(THEME_KEY, next); // solo se guarda lo que elige el visitante
    });
  }

  /* =========================================================
     i18n
     ========================================================= */
  const SUPPORTED = ['es', 'en', 'fr', 'de'];
  const DEFAULT_LANG = 'es';
  const STORAGE_KEY = 'portfolio.lang';

  const getNested = (obj, path) =>
    path.split('.').reduce((acc, k) => (acc && acc[k] != null ? acc[k] : undefined), obj);

  function detectLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED.includes(saved)) return saved;
    const browser = (navigator.language || navigator.userLanguage || '').slice(0, 2).toLowerCase();
    return SUPPORTED.includes(browser) ? browser : DEFAULT_LANG;
  }

  function applyLang(lang) {
    const dict = (window.I18N && window.I18N[lang]) || window.I18N[DEFAULT_LANG];

    // Texto plano
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = getNested(dict, key);
      if (typeof val === 'string') {
        if (el.tagName === 'META' || el.tagName === 'TITLE') {
          if (el.tagName === 'META') el.setAttribute('content', val);
          else el.textContent = val;
        } else {
          el.textContent = val;
        }
      }
    });

    // HTML inline (admite <strong>, <em>, <br>, etc.)
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      const val = getNested(dict, key);
      if (typeof val === 'string') el.innerHTML = val;
    });

    // Atributos traducibles: alt y aria-label
    const cv = document.getElementById('cv-link');
    if (cv) cv.href = (window.I18N[lang] || window.I18N.es).hero.cvHref;
    [['data-i18n-alt', 'alt'], ['data-i18n-aria', 'aria-label']].forEach(([from, to]) => {
      document.querySelectorAll(`[${from}]`).forEach(el => {
        const val = getNested(dict, el.getAttribute(from));
        if (typeof val === 'string') el.setAttribute(to, val);
      });
    });

    // Atributos HTML del documento
    document.documentElement.setAttribute('lang', lang);

    // Año en footer (puede haber sido sobreescrito por innerHTML)
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    // Resaltar botón activo
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.lang === lang);
    });

    localStorage.setItem(STORAGE_KEY, lang);
  }

  function bindLangButtons() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => applyLang(btn.dataset.lang));
    });
  }

  /* =========================================================
     Menú móvil
     ========================================================= */
  const toggle = document.querySelector('.nav__toggle');
  const links = document.querySelector('.nav__links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* =========================================================
     Entrada en vista (blur-fade, receta efectos-ui #3)
     threshold 0: un bloque más alto que la pantalla también entra
     ========================================================= */
  const BF = '.section__head, .stat, .timeline__item, .stage, .ai-card, .skill-block, .edu, .tech__list, .clients__list, .contact__title, .contact__channels';
  const bfIO = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); bfIO.unobserve(entry.target); }
    });
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' }) : null;
  // ai-projects.js lo vuelve a llamar tras cada render
  window.__reveal = (scope = document) => {
    if (!bfIO) return;
    scope.querySelectorAll(BF).forEach(el => { if (!el.classList.contains('bf')) { el.classList.add('bf'); bfIO.observe(el); } });
  };
  window.__reveal();

  /* foco de luz que sigue al puntero en los bloques de producto (receta #4); delegado porque la sección IA se re-renderiza */
  if (matchMedia('(hover: hover)').matches) {
    document.addEventListener('pointermove', e => {
      const c = e.target.closest && e.target.closest('.spot');
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty('--x', e.clientX - r.left + 'px');
      c.style.setProperty('--y', e.clientY - r.top + 'px');
    }, { passive: true });
  }

  /* =========================================================
     Resaltado de nav según scroll
     ========================================================= */
  const navLinks = document.querySelectorAll('.nav__links a[href^="#"]');
  const sections = Array.from(navLinks)
    .map(l => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(l => {
            const active = l.getAttribute('href') === `#${id}`;
            l.style.color = active ? 'var(--accent)' : '';
            if (active) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(s => spy.observe(s));
  }

  /* ampliar imagen al pulsarla; si pertenece a una galería (data-gallery) se recorre con flechas o ← → */
  let lb, lbList = [], lbIdx = 0;
  const lbShow = () => {
    const img = lbList[lbIdx], big = lb.querySelector('img'), cap = lb.querySelector('figcaption');
    big.src = img.currentSrc || img.src; big.alt = img.alt; cap.textContent = lbList.length > 1 ? `${img.alt} (${lbIdx + 1}/${lbList.length})` : img.alt;
    lb.querySelectorAll('.lb-nav').forEach(b => { b.hidden = lbList.length < 2; });
  };
  const lbStep = d => { lbIdx = (lbIdx + d + lbList.length) % lbList.length; lbShow(); };
  const zoom = img => {
    if (!lb) {
      lb = document.createElement('dialog'); lb.className = 'lightbox';
      lb.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lb-nav lb-prev">‹</button><button type="button" class="lb-nav lb-next">›</button><button type="button" class="lb-x">×</button>';
      lb.addEventListener('click', e => { if (e.target.closest('.lb-prev')) lbStep(-1); else if (e.target.closest('.lb-next')) lbStep(1); else lb.close(); });
      lb.addEventListener('keydown', e => { if (lbList.length > 1 && e.key === 'ArrowLeft') lbStep(-1); else if (lbList.length > 1 && e.key === 'ArrowRight') lbStep(1); });
      document.body.append(lb);
    }
    const g = img.dataset.gallery;
    lbList = g ? [...document.querySelectorAll('img[data-gallery]')].filter(x => x.dataset.gallery === g) : [img];
    lbIdx = Math.max(0, lbList.indexOf(img));
    const es = (document.documentElement.lang || 'es') === 'es';
    lb.querySelector('.lb-x').setAttribute('aria-label', es ? 'Cerrar' : 'Close');
    lb.querySelector('.lb-prev').setAttribute('aria-label', es ? 'Anterior' : 'Previous'); lb.querySelector('.lb-next').setAttribute('aria-label', es ? 'Siguiente' : 'Next');
    lbShow(); lb.showModal();
  };
  document.addEventListener('click', e => { const i = e.target.closest('img[data-zoom]'); if (i) zoom(i); });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches && e.target.matches('img[data-zoom]')) { e.preventDefault(); zoom(e.target); } }); // preventDefault: si no, el Enter suelto pulsa un botón del diálogo

  /* formulario de contacto: sin servidor, prepara un correo. shortcut: depende del programa de correo del visitante;
     al publicar, se puede enviar directo con un servicio de formularios (Netlify Forms, Formspree) */
  const cform = document.querySelector('.cform');
  if (cform) cform.addEventListener('submit', e => {
    e.preventDefault();
    const t = (window.I18N[document.documentElement.lang] || window.I18N.es).contact, f = new FormData(cform);
    const body = `${t.formName}: ${f.get('name')}\n${t.formContact}: ${f.get('contact')}\n\n${f.get('message')}`;
    const a = document.createElement('a');
    a.href = `mailto:alandetebatiste@gmail.com?subject=${encodeURIComponent(`${t.formSubject} · ${f.get('name')}`)}&body=${encodeURIComponent(body)}`;
    document.body.append(a); a.click(); a.remove();
  });

  /* diagramas deslizables: quita el difuminado al llegar al final */
  document.querySelectorAll('.case .diagram').forEach(d => d.addEventListener('scroll', () => d.classList.toggle('is-end', d.scrollLeft + d.clientWidth >= d.scrollWidth - 4), { passive: true }));

  /* botón volver arriba: aparece al pasar la primera pantalla */
  const toTop = document.querySelector('.totop');
  if (toTop) addEventListener('scroll', () => { toTop.hidden = scrollY < innerHeight; }, { passive: true });

  /* =========================================================
     Init
     ========================================================= */
  bindLangButtons();
  applyLang(detectLang());

})();
