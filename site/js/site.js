(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Sprache: einmalig der Browsersprache folgen, gewählte Sprache merken.
  try {
    const path = location.pathname;
    const isIndex = path === '/' || path.endsWith('/index.html');
    const stored = localStorage.getItem('dt-lang');
    if (isIndex && !stored && !location.hash) {
      const nl = (navigator.language || '').toLowerCase();
      if (nl.startsWith('de')) location.replace('de.html');
      else if (nl.startsWith('uk')) location.replace('ua.html');
    }
    $$('.langs a[data-lang]').forEach((a) => a.addEventListener('click', () => localStorage.setItem('dt-lang', a.dataset.lang)));
    if (!stored) localStorage.setItem('dt-lang', document.documentElement.lang === 'uk' ? 'uk' : document.documentElement.lang);
  } catch (e) { /* Speicher nicht verfügbar */ }

  // Menü auf schmalen Bildschirmen
  const btn = $('.menu-btn');
  const nav = $('#nav');
  if (btn && nav) {
    const label = $('.mb-l', btn);
    const set = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
      label.textContent = open ? btn.dataset.close : btn.dataset.open;
    };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); }
    });
    document.addEventListener('click', (e) => {
      if (btn.getAttribute('aria-expanded') === 'true' && !e.target.closest('.top')) set(false);
    });
  }

  // Aktiver Abschnitt in der Navigation
  const links = $$('#nav a');
  const targets = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && targets.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id));
        links.forEach((a) => { if (a.hasAttribute('aria-current')) a.setAttribute('aria-current', 'true'); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach((t) => io.observe(t));
  }

  // Schmale Bildschirme: Kartenausschnitt um die Vermerke, damit Daten lesbar bleiben
  const svg = $('.chart-svg');
  if (svg) {
    const narrow = matchMedia('(max-width: 980px)');
    const frame = () => svg.setAttribute('viewBox', narrow.matches ? '600 40 840 760' : '0 0 1600 900');
    frame();
    narrow.addEventListener('change', frame);
  }

  // Kartenvermerk und Einsatzmeldung verknüpfen
  const light = (n, on) => {
    $$(`.mark[data-n="${n}"], .notice[data-n="${n}"]`).forEach((el) => el.classList.toggle('is-lit', on));
  };
  $$('.mark, .notice').forEach((el) => {
    const n = el.dataset.n;
    el.addEventListener('mouseenter', () => light(n, true));
    el.addEventListener('mouseleave', () => light(n, false));
    el.addEventListener('focusin', () => light(n, true));
    el.addEventListener('focusout', () => light(n, false));
  });
  $$('.mark').forEach((m) => m.addEventListener('click', () => {
    const n = m.dataset.n;
    light(n, true);
    setTimeout(() => light(n, false), 2200);
  }));

  // Rumpffamilie: Größe wählen
  const hulls = $('.hulls');
  if (hulls) {
    const picks = $$('.hull-pick', hulls);
    const choose = (id) => {
      hulls.dataset.sel = id;
      picks.forEach((p) => p.setAttribute('aria-pressed', String(p.dataset.h === id)));
    };
    picks.forEach((p) => {
      p.addEventListener('click', () => choose(p.dataset.h));
      p.addEventListener('mouseenter', () => choose(p.dataset.h));
      p.addEventListener('focus', () => choose(p.dataset.h));
    });
    $$('.hull-row', hulls).forEach((r) => r.addEventListener('mouseenter', () => choose(r.dataset.h)));
  }

  // Feldvideo: nur bei Sichtbarkeit und ohne Bewegungsreduktion abspielen, jederzeit anhaltbar
  const v = $('#fv');
  const vb = $('.vbtn');
  if (v && vb) {
    const vl = $('.vb-l', vb);
    let userPaused = reduce;
    const show = () => {
      const paused = v.paused;
      vb.setAttribute('aria-pressed', String(paused));
      vl.textContent = paused ? vb.dataset.play : vb.dataset.pause;
    };
    v.addEventListener('play', show);
    v.addEventListener('pause', show);
    vb.addEventListener('click', () => {
      if (v.paused) { userPaused = false; v.play().catch(() => {}); } else { userPaused = true; v.pause(); }
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([en]) => {
        if (en.isIntersecting && !userPaused) v.play().catch(() => {});
        else if (!en.isIntersecting) v.pause();
      }, { threshold: 0.35 }).observe(v);
    }
    show();
  }

  // Anfrageformulare
  const emailOk = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
  $$('form.inq').forEach((f) => {
    const field = (n) => f.elements[n];
    const setErr = (n, msg) => {
      const el = field(n);
      const out = $('#' + el.id + '-err');
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (out) out.textContent = msg || '';
    };
    ['org', 'email'].forEach((n) => field(n).addEventListener('input', () => {
      if (field(n).getAttribute('aria-invalid') === 'true') setErr(n, '');
    }));
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const org = field('org').value.trim();
      const email = field('email').value.trim();
      let first = null;
      if (!org) { setErr('org', f.dataset.errOrg); first = first || field('org'); } else setErr('org', '');
      if (!emailOk(email)) { setErr('email', f.dataset.errEmail); first = first || field('email'); } else setErr('email', '');
      if (first) { first.focus(); return; }
      const val = (n) => (field(n) ? field(n).value.trim() : '');
      const o = { org, email, name: val('name') || '–', type: val('type') || '–', msg: val('msg') };
      const fill = (s) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');
      const href = 'mailto:office@defencetech-systems.de?subject=' + encodeURIComponent(fill(f.dataset.subject)) + '&body=' + encodeURIComponent(fill(f.dataset.body));
      const sent = $('.sent', f);
      sent.hidden = false;
      window.location.href = href;
    });
    const copy = $('.copy', f);
    if (copy) copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('office@defencetech-systems.de');
        const old = copy.textContent;
        copy.textContent = f.dataset.copied;
        setTimeout(() => { copy.textContent = old; }, 2000);
      } catch (e) { /* Zwischenablage nicht verfügbar */ }
    });
  });

  // Cookie-Einstellungen (Einwilligungsdialog, falls über die Wix-Seite geladen)
  $$('.cookie-link').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    try { window.UC_UI.showSecondLayer(); } catch (err) { location.href = a.closest('footer').querySelector('a[href^="datenschutz"]').getAttribute('href'); }
  }));
})();
