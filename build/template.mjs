import { LANGS, RECORD, PRESS, HULLS } from './strings.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const attr = esc;
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');
// Platzhalter in [eckigen Klammern] sichtbar markieren.
const ph = (s, label) => s.replace(/\[([^\]]+)\]/g, (_, v) => `<span class="ph" title="${attr(label)}">[${esc(v)}]</span>`);

// Kartenvermerke: Lage auf der schematischen Karte (viewBox 1600 × 900).
const MARKS = { 1: [868, 236, 'r'], 2: [836, 452, 'r'], 3: [790, 640, 'r'], 4: [960, 676, 'r'], 5: [1130, 678, 'r'], 6: [1272, 682, 'd'] };

const SOUNDINGS = [
  [60, 700, '6'], [150, 690, '7'], [110, 760, '9'], [40, 820, '14'], [190, 840, '12'], 
  [260, 640, '3'], [330, 655, '4'], [400, 640, '4'], [520, 640, '5'], [560, 690, '6'], [610, 660, '5'],
  [300, 700, '5'], [470, 720, '3'], [640, 700, '4'], [690, 655, '3'], [850, 170, '3'],
  [1470, 682, '3'], [1400, 676, '2'], [810, 540, '4'], [240, 780, '8'],
];

function chart(t) {
  const water = 'M-20 596 C80 606 150 588 240 598 C340 610 430 584 520 596 C610 608 680 588 738 556 C770 536 790 498 800 455 C812 400 790 340 815 290 C838 238 868 190 866 120 C864 70 876 30 882 -20 L938 -20 C934 40 924 90 926 135 C929 202 890 252 870 300 C850 350 870 410 854 470 C842 520 826 560 806 600 C880 636 970 652 1060 646 C1160 640 1262 664 1380 656 C1460 651 1540 664 1620 658 L1620 704 C1540 712 1460 698 1380 704 C1262 712 1160 694 1060 698 C960 704 880 694 800 706 C720 718 640 738 560 748 C480 758 420 776 380 806 C350 828 342 852 300 862 C258 870 236 892 230 920 L-20 920 Z';
  const deep = 'M-20 728 C70 734 150 760 196 806 C226 836 236 880 238 920 L-20 920 Z';
  const c5 = 'M-20 664 C100 668 190 650 300 662 C420 676 520 652 640 668';
  const c10 = 'M-20 698 C60 702 120 712 170 742';
  const islands = [
    'M1500 676 C1524 669 1556 671 1576 678 C1556 686 1524 687 1500 676 Z',
    'M600 700 C624 692 656 694 676 700 C656 709 624 710 600 700 Z',
  ];
  const grat = [];
  for (let x = 200; x < 1600; x += 200) grat.push(`<line x1="${x}" y1="0" x2="${x}" y2="900"/>`);
  for (let y = 150; y < 900; y += 150) grat.push(`<line x1="0" y1="${y}" x2="1600" y2="${y}"/>`);
  const marks = RECORD.map((r) => {
    const [x, y, side] = MARKS[r.n];
    const lx = side === 'r' ? x + 26 : side === 'l' ? x - 26 : x;
    const ly = side === 'd' ? y + 52 : y + 6;
    const anchor = side === 'r' ? 'start' : side === 'l' ? 'end' : 'middle';
    return `<a class="mark" href="#n${r.n}" data-n="${r.n}" aria-label="${attr(fill(t.markerLabel, { n: r.n, date: r.date }))}" style="--i:${r.n}">
      <g transform="translate(${x} ${y})"><circle class="mk-halo" r="24"/><circle class="mk-dot" r="15"/><text class="mk-n" y="5.5">${r.n}</text></g>
      <text class="mk-date" x="${lx}" y="${ly}" text-anchor="${anchor}">${r.date}</text></a>`;
  }).join('\n');
  const soundings = SOUNDINGS.map(([x, y, d]) => `<text x="${x}" y="${y}">${d}</text>`).join('');
  return `<svg class="chart-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${attr(t.chartAria)}">
    <defs>
      <pattern id="marsh" width="14" height="10" patternUnits="userSpaceOnUse"><path d="M2 8h4M8 3h4" stroke="#8a9a6a" stroke-width="1" stroke-linecap="round"/></pattern>
    </defs>
    <rect class="land" x="-20" y="-20" width="1640" height="940"/>
    <path class="marsh" d="M980 600 C1080 590 1220 610 1320 600 C1420 592 1520 604 1620 598 L1620 650 C1500 640 1400 652 1300 646 C1200 640 1080 630 980 640 Z"/>
    <g class="grat">${grat.join('')}</g>
    <path class="water" d="${water}"/>
    <path class="deep" d="${deep}"/>
    <path class="contour" d="${c5}"/><path class="contour c10" d="${c10}"/>
    <path class="coast" d="${water}"/>
    ${islands.map((d) => `<path class="isle" d="${d}"/>`).join('')}
    <g class="sound">${soundings}</g>
    <g class="names">
      <text class="w riv" x="0" y="0" transform="translate(888 194) rotate(-82)">${esc(t.wRiver)}</text>
      <text class="w" x="300" y="634">${esc(t.wBay)}</text>
      <text class="w big" x="30" y="900">${esc(t.wSea)}</text>
      <text class="l" x="1000" y="772">${esc(t.lRegion)}</text>
    </g>
    <g class="rose" transform="translate(1500 800)">
      <circle r="62"/><circle r="50"/>
      <path d="M0 -58 L7 0 L0 58 L-7 0 Z"/><path d="M-58 0 L0 -7 L58 0 L0 7 Z" class="rose-w"/>
      <text y="-70" text-anchor="middle">N</text>
    </g>
    <g class="marks">${marks}</g>
  </svg>`;
}

function hullSvg(id) {
  // Seitenansichten im gemeinsamen Maßstab: 60 Einheiten = 1 m.
  const S = {
    h45: 'M0 8 L262 8 L270 2 L270 14 C240 30 120 34 30 30 C14 26 4 18 0 8 Z',
    h6: 'M0 10 L352 10 L360 2 L360 16 C320 36 160 42 40 38 C18 34 6 22 0 10 Z',
    h75: 'M0 12 L442 12 L450 2 L450 18 C400 42 200 50 50 46 C22 42 8 28 0 12 Z',
    h10: 'M0 14 L592 14 L600 2 L600 20 C540 48 270 58 66 54 C30 50 10 32 0 14 Z',
  }[id];
  const top = {
    h45: '<rect x="20" y="-2" width="44" height="10" rx="2"/><rect x="232" y="-10" width="12" height="18"/>',
    h6: '<rect x="40" y="-4" width="64" height="14" rx="2"/><rect class="bay" x="150" y="2" width="110" height="8"/><rect x="320" y="-12" width="14" height="22"/>',
    h75: '<rect x="44" y="-6" width="70" height="18" rx="2"/><rect class="bay" x="150" y="4" width="110" height="8"/><rect class="bay" x="280" y="4" width="110" height="8"/><rect x="412" y="-12" width="14" height="24"/>',
    h10: '<rect x="60" y="-12" width="96" height="26" rx="2"/><path d="M104 -12 V-64 M92 -50 H116" class="mast"/><rect class="bay" x="190" y="6" width="120" height="8"/><rect class="bay" x="330" y="6" width="120" height="8"/><rect class="bay" x="470" y="6" width="80" height="8"/><path class="sonar" d="M250 54 C260 70 300 70 310 54"/>',
  }[id];
  return `<g class="hull-shape">${top}<path class="hull-body" d="${S}"/></g>`;
}

function hullFigure(t) {
  const rows = HULLS.map((h, i) => {
    const y = 40 + i * 92;
    return `<g class="hull-row" data-h="${h.id}" transform="translate(40 ${y})">${hullSvg(h.id)}
      <text class="hull-len" x="${h.m * 60 + 20}" y="24">${h.m.toLocaleString('de-DE')} m</text></g>`;
  }).join('');
  const ticks = [];
  for (let m = 0; m <= 10; m++) {
    ticks.push(`<rect x="${40 + m * 60}" y="420" width="60" height="8" class="${m % 2 ? 'sb-w' : 'sb-b'}"/>`);
  }
  const labels = [0, 2, 4, 6, 8, 10].map((m) => `<text x="${40 + m * 60}" y="448" text-anchor="middle">${m}</text>`).join('');
  return `<svg class="hulls-svg" viewBox="0 0 720 470" role="img" aria-label="${attr(t.scaleLabel)}: 4,5 m, 6 m, 7,5 m, 10 m">
    <line class="wl" x1="0" x2="720" y1="0" y2="0"/>
    ${rows}
    <g class="scalebar">${ticks.slice(0, 10).join('')}<text x="700" y="448" text-anchor="end">m</text>${labels}</g>
  </svg>`;
}

const icon = {
  arrow: '<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M6 4h6v6"/></svg>',
  down: '<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4"/></svg>',
  done: '<svg class="st" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7" class="st-full"/></svg>',
  open: '<svg class="st" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7" class="st-ring"/><path d="M10 3a7 7 0 0 1 0 14Z" class="st-half"/></svg>',
  pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3v10M11 3v10"/></svg>',
};

function form(t, id, full) {
  const extra = full ? `
      <div class="fld"><label for="${id}-name">${esc(t.fName)}</label><input id="${id}-name" name="name" autocomplete="name"></div>
      <div class="fld"><label for="${id}-type">${esc(t.fType)}</label><select id="${id}-type" name="type"><option value="">${esc(t.fChoose)}</option>${t.fTypes.map((o) => `<option>${esc(o)}</option>`).join('')}</select></div>
      <div class="fld wide"><label for="${id}-msg">${esc(t.fMsg)}</label><textarea id="${id}-msg" name="msg" rows="4"></textarea></div>` : '';
  return `<form class="inq${full ? ' full' : ''}" id="${id}" novalidate data-subject="${attr(t.mailSubject)}" data-body="${attr(t.mailBody)}" data-err-org="${attr(t.fErrOrg)}" data-err-email="${attr(t.fErrEmail)}" data-copied="${attr(t.fCopied)}">
      <div class="fld"><label for="${id}-org">${esc(t.fOrg)}</label><input id="${id}-org" name="org" autocomplete="organization" required aria-describedby="${id}-org-err"><p class="err" id="${id}-org-err" aria-live="polite"></p></div>
      <div class="fld"><label for="${id}-email">${esc(t.fEmail)}</label><input id="${id}-email" name="email" type="email" autocomplete="email" required aria-describedby="${id}-email-err"><p class="err" id="${id}-email-err" aria-live="polite"></p></div>${extra}
      <button class="btn" type="submit">${esc(t.fSubmit)}</button>
      <div class="sent" role="status" hidden><p><strong>${esc(t.fSentTitle)}</strong> ${esc(t.fSentText)} <a href="mailto:office@defencetech-systems.de">office@defencetech-systems.de</a>.</p><button type="button" class="copy">${esc(t.fCopy)}</button></div>
    </form>`;
}

export function render(lang, t) {
  const L = LANGS[lang];
  const base = 'https://www.defencetech-systems.de/';
  const url = lang === 'en' ? base : base + L.file;
  const nav = [['#einsaetze', t.navRecord], ['#investment', t.navWhy], ['#plattform', t.navPlatform], ['#technologie', t.navTech], ['#unternehmen', t.navCompany], ['#investoren', t.navInvest]];
  const navHtml = nav.map(([h, l]) => `<a href="${h}">${esc(l)}</a>`).join('');
  const langs = Object.entries(LANGS).map(([k, v]) => k === lang
    ? `<a aria-current="true" lang="${v.html}" title="${attr(v.name)}">${v.label}</a>`
    : `<a href="${v.file}" lang="${v.html}" hreflang="${v.html}" data-lang="${k}" title="${attr(v.name)}">${v.label}</a>`).join('');
  const rec = [...RECORD].reverse().map((r) => `
        <li class="notice" id="n${r.n}" data-n="${r.n}">
          <span class="nt-n" aria-hidden="true">${r.n}</span>
          <div class="nt-b"><p class="nt-d"><time>${r.date}</time></p><p class="nt-t">${esc(t['r' + r.n])}</p>
          <a class="nt-s" href="${attr(r.url)}" target="_blank" rel="noopener noreferrer">${esc(t.recSource)}: ${esc(r.src)}${icon.arrow}</a></div>
        </li>`).join('');
  const hulls = HULLS.map((h, i) => `
          <li><button type="button" class="hull-pick" data-h="${h.id}" aria-pressed="${i === 1}"><span class="hp-len">${h.m.toLocaleString(lang === 'en' ? 'en-GB' : 'de-DE')} m</span><span class="hp-role">${esc(t[h.id])}</span></button>
            <p>${esc(t['d' + h.id.slice(1)])}</p><p class="hp-dr">${h.drones ? `${h.drones} ${esc(t.drones)}` : esc(t.noDrones)}</p></li>`).join('');
  const press = PRESS.map((p) => `<li><a href="${attr(p.url)}" target="_blank" rel="noopener noreferrer"><span class="pr-t">${esc(t[p.k])}${icon.arrow}</span><span class="pr-s">${esc(p.outlet)} · ${esc(p.date)}${p.official ? ` · <em>${esc(t.official)}</em>` : ''}</span></a></li>`).join('');
  const faq = [1, 2, 3, 4, 5, 6].map((n) => `<details><summary>${esc(t['q' + n])}</summary><p>${esc(t['a' + n])}</p></details>`).join('');

  return `<!DOCTYPE html>
<html lang="${L.html}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${attr(t.metaDesc)}">
<meta name="robots" content="index,follow">
<meta name="theme-color" content="#f8fafb">
<link rel="preload" href="fonts/geologica-latin-standard-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="fonts/fonts.css">
<link rel="stylesheet" href="css/site.css">
<link rel="icon" href="img/mark.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:site_name" content="DefenceTech Systems GmbH">
<meta property="og:title" content="${attr(t.title)}">
<meta property="og:description" content="${attr(t.metaDesc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${base}img/hero-poster.jpg">
<meta property="og:image:alt" content="${attr(t.ogAlt)}">
<meta property="og:locale" content="${L.og}">
${Object.values(LANGS).filter((v) => v !== L).map((v) => `<meta property="og:locale:alternate" content="${v.og}">`).join('\n')}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(t.title)}">
<meta name="twitter:description" content="${attr(t.metaDesc)}">
<meta name="twitter:image" content="${base}img/hero-poster.jpg">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${base}">
<link rel="alternate" hreflang="de" href="${base}de.html">
<link rel="alternate" hreflang="uk" href="${base}ua.html">
<link rel="alternate" hreflang="x-default" href="${base}">
<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Organization', name: 'DefenceTech Systems GmbH', legalName: 'DefenceTech Systems GmbH', url: base,
    logo: base + 'img/mark.svg', image: base + 'img/hero-poster.jpg', description: t.metaDesc,
    email: 'office@defencetech-systems.de', telephone: '+49 30 300 149 3060',
    address: { '@type': 'PostalAddress', streetAddress: 'Pariser Platz 6 a', postalCode: '10117', addressLocality: 'Berlin', addressCountry: 'DE' },
    identifier: [{ '@type': 'PropertyValue', propertyID: 'Handelsregister', value: 'HRB 286334 B, Amtsgericht Charlottenburg' }, { '@type': 'PropertyValue', propertyID: 'NCAGE', value: 'CNMK0' }],
    knowsAbout: ['Uncrewed surface vessels', 'Maritime autonomy', 'GNSS-independent navigation'],
  })}</script>
<script id="wix-site-script" src="https://manage.wix.com/_api/headless-business-setup/v1/headless-business/site-script.js" data-client-id="e664092c-5c8a-4b44-aa4d-40a04360433e" async></script>
</head>
<body>
<a class="skip" href="#inhalt">${esc(t.skip)}</a>
<header class="top">
  <div class="neat" aria-hidden="true"></div>
  <div class="bar">
    <a class="brand" href="#top"><span class="b-name">DefenceTech</span><span class="b-sub">${esc(t.brandSub)}</span></a>
    <nav class="nav" id="nav" aria-label="${attr(t.menu)}">${navHtml}</nav>
    <div class="bar-r">
      <nav class="langs" aria-label="${attr(t.langLabel)}">${langs}</nav>
      <a class="btn sm" href="#kontakt">${esc(t.navCta)}</a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" data-open="${attr(t.menu)}" data-close="${attr(t.menuClose)}"><span class="mb-i" aria-hidden="true"></span><span class="mb-l">${esc(t.menu)}</span></button>
    </div>
  </div>
</header>

<main id="inhalt">
  <section class="hero" id="top">
    <div class="chart" aria-hidden="false">${chart(t)}</div>
    <div class="hero-in">
      <div class="cartouche">
        <h1>${t.h1}</h1>
        <p class="lead">${esc(t.lead)}</p>
        <p class="pub">${esc(t.publisher)}</p>
        <a class="btn cart-cta" href="#anfrage">${esc(t.navCta)}</a>
        <a class="to-rec" href="#einsaetze">${icon.down}${esc(t.toRecord)}</a>
      </div>
      <aside class="notice-box" id="anfrage" aria-labelledby="fh">
        <h2 id="fh">${esc(t.formTitle)}</h2>
        <p>${esc(t.formText)}</p>
        ${form(t, 'f1', false)}
        <p class="reply">${esc(t.fReply)}</p>
      </aside>
    </div>
    <p class="chart-note">${esc(t.chartNote)}</p>
  </section>

  <section class="sec rec" id="einsaetze" aria-labelledby="rec-h">
    <div class="wrap">
      <div class="sec-head"><h2 id="rec-h">${esc(t.recTitle)}</h2><p>${esc(t.recIntro)}</p></div>
      <ol class="notices" reversed>${rec}
      </ol>
      <p class="aside-note">${esc(t.recNote)}</p>
      <div class="field">
        <figure class="fv">
          <video id="fv" src="img/hero.mp4" poster="img/hero-poster.jpg" muted loop playsinline preload="metadata" aria-describedby="fv-c"></video>
          <button class="vbtn" type="button" aria-pressed="false" data-play="${attr(t.vidPlay)}" data-pause="${attr(t.vidPause)}"><span class="vb-i" aria-hidden="true"></span><span class="vb-l">${esc(t.vidPause)}</span></button>
          <figcaption id="fv-c">${esc(t.c1)}</figcaption>
        </figure>
        <figure><img src="img/usv-mast.jpg" alt="${attr(t.c2)}" loading="lazy" width="820" height="461"><figcaption>${esc(t.c2)}</figcaption></figure>
        <figure><img src="img/fpv-sea.jpg" alt="${attr(t.c3)}" loading="lazy" width="820" height="461"><figcaption>${esc(t.c3)}</figcaption></figure>
        <figure><img src="img/usv-side.jpg" alt="${attr(t.c4)}" loading="lazy" width="820" height="461"><figcaption>${esc(t.c4)}</figcaption></figure>
        <p class="field-note"><strong>${esc(t.fieldTitle)}.</strong> ${esc(t.fieldNote)}</p>
      </div>
    </div>
  </section>

  <section class="sec why" id="investment" aria-labelledby="why-h">
    <div class="wrap why-grid">
      <div>
        <h2 id="why-h">${esc(t.whyTitle)}</h2>
        <p class="intro">${esc(t.whyIntro)}</p>
        <dl class="args">
          <div><dt>${esc(t.w1h)}</dt><dd>${esc(t.w1p)}</dd></div>
          <div><dt>${esc(t.w2h)}</dt><dd>${esc(t.w2p)}</dd></div>
          <div><dt>${esc(t.w3h)}</dt><dd>${esc(t.w3p)}</dd></div>
        </dl>
      </div>
      <div class="figs">
        <h3>${esc(t.figTitle)}</h3>
        <table>
          <tbody>
            ${[1, 2, 3, 4].map((n) => `<tr><th scope="row">${esc(t['k' + n])}</th><td>${ph(t['v' + n], t.placeholder)}</td></tr>`).join('')}
          </tbody>
        </table>
        <p class="aside-note">${esc(t.figNote)}</p>
      </div>
    </div>
  </section>

  <section class="sec plat" id="plattform" aria-labelledby="plat-h">
    <div class="wrap">
      <div class="sec-head"><h2 id="plat-h">${esc(t.platTitle)}</h2><p>${esc(t.platIntro)}</p></div>
      <div class="hulls" data-sel="h6">
        <figure class="hull-fig">${hullFigure(t)}<figcaption>${esc(t.scaleLabel)}</figcaption></figure>
        <ul class="hull-list">${hulls}
        </ul>
      </div>
      <p class="aside-note">${esc(t.fleetNote)}</p>
      <dl class="feats">
        ${[1, 2, 3, 4].map((n) => `<div><dt>${esc(t['f' + n + 'h'])}</dt><dd>${esc(t['f' + n + 'p'])}</dd></div>`).join('')}
      </dl>
    </div>
  </section>

  <section class="sec tech" id="technologie" aria-labelledby="tech-h">
    <div class="wrap tech-grid">
      <div>
        <h2 id="tech-h">${esc(t.techTitle)}</h2>
        <p class="intro">${esc(t.techIntro)}</p>
        <dl class="feats two">
          ${[1, 2, 3, 4].map((n) => `<div><dt>${esc(t['t' + n + 'h'])}</dt><dd>${esc(t['t' + n + 'p'])}</dd></div>`).join('')}
        </dl>
      </div>
      <div class="loop">
        <h3>${esc(t.loopTitle)}</h3>
        <p>${esc(t.loopIntro)}</p>
        <ol class="loop-steps">
          ${[1, 2, 3, 4].map((n) => `<li><strong>${esc(t['m' + n + 'h'])}</strong><span>${esc(t['m' + n + 'p'])}</span></li>`).join('')}
        </ol>
      </div>
    </div>
  </section>

  <section class="sec co" id="unternehmen" aria-labelledby="co-h">
    <div class="wrap">
      <div class="sec-head"><h2 id="co-h">${esc(t.coTitle)}</h2><p>${esc(t.coIntro)}</p></div>
      <div class="co-grid">
        <div class="legend">
          <h3>${esc(t.legendTitle)}</h3>
          <p class="legend-key"><span>${icon.done}${esc(t.stDone)}</span><span>${icon.open}${esc(t.stOpen)}</span></p>
          <ul>
            <li>${icon.done}<div><strong>${esc(t.l1h)}</strong> <span class="st-l">${esc(t.stDone)}</span><p>${esc(t.l1p)}</p></div></li>
            <li class="is-open">${icon.open}<div><strong>${esc(t.l2h)}</strong> <span class="st-l">${esc(t.stOpen)}</span><p>${esc(t.l2p)}</p></div></li>
            <li>${icon.done}<div><strong>${esc(t.l3h)}</strong> <span class="st-l">${esc(t.stDone)}</span><p>${esc(t.l3p)}</p></div></li>
            <li>${icon.done}<div><strong>${esc(t.l4h)}</strong> <span class="st-l">${esc(t.stDone)}</span><p>${esc(t.l4p)}</p></div></li>
            <li>${icon.done}<div><strong>${esc(t.l5h)}</strong> <span class="st-l">${esc(t.stDone)}</span><p>${esc(t.l5p)}</p></div></li>
          </ul>
        </div>
        <div class="struct">
          <h3>${esc(t.structTitle)}</h3>
          <div class="st-diag">
            <div class="node inv"><strong>${esc(t.sInv)}</strong></div>
            <div class="link"><span>${esc(t.sEq)}</span></div>
            <div class="node gmbh"><strong>${esc(t.sGmbh)}</strong><span>${esc(t.sGmbhP)}</span></div>
            <div class="link fork"><span>${esc(t.sCon)}</span></div>
            <div class="partners">
              <div class="node"><strong>${esc(t.sMfg)}</strong><span>${esc(t.sMfgP)}</span></div>
              <div class="node"><strong>${esc(t.sSw)}</strong><span>${esc(t.sSwP)}</span></div>
            </div>
          </div>
          <p class="opsec">${esc(t.opsec)}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="sec press" aria-labelledby="pr-h">
    <div class="wrap press-grid">
      <div><h2 id="pr-h">${esc(t.pressTitle)}</h2><p>${esc(t.pressIntro)}</p></div>
      <ul class="press-list">${press}</ul>
    </div>
  </section>

  <section class="sec inv" id="investoren" aria-labelledby="inv-h">
    <div class="wrap">
      <div class="sec-head"><h2 id="inv-h">${esc(t.invTitle)}</h2><p>${esc(t.invIntro)}</p></div>
      <ol class="route">
        ${[1, 2, 3, 4].map((n) => `<li><span class="wp" aria-hidden="true"></span><strong>${esc(t['st' + n + 'h'])}</strong><span>${esc(t['st' + n + 'p'])}</span></li>`).join('')}
      </ol>
      <p class="route-time">${esc(t.stTime)}</p>
      <div class="faq"><h3>${esc(t.faqTitle)}</h3>${faq}</div>
    </div>
  </section>

  <section class="sec ct" id="kontakt" aria-labelledby="ct-h">
    <div class="wrap ct-grid">
      <div>
        <h2 id="ct-h">${esc(t.ctTitle)}</h2>
        <p class="intro">${esc(t.ctIntro)}</p>
        <div class="direct">
          <h3>${esc(t.ctDirect)}</h3>
          <p><a href="mailto:office@defencetech-systems.de">office@defencetech-systems.de</a><br><a href="tel:+49303001493060">+49 30 300 149 3060</a><br>${esc(t.ctAddr)}</p>
        </div>
      </div>
      ${form(t, 'f2', true)}
    </div>
  </section>
</main>

<footer class="foot">
  <div class="wrap">
    <p class="f-brand"><span class="b-name">DefenceTech</span> <span class="b-sub">Systems GmbH</span></p>
    <p class="disc">${esc(t.disclaimer)}</p>
    <p class="f-legal">© 2026 DefenceTech Systems GmbH · HRB 286334 B · Amtsgericht Charlottenburg</p>
    <p class="f-links"><a href="impressum.html${t.legalHash}">${esc(t.legal)}</a><a href="datenschutz.html${t.legalHash}">${esc(t.privacy)}</a><a href="#" class="cookie-link">${esc(t.cookies)}</a></p>
  </div>
</footer>
<script src="js/site.js" defer></script>
</body>
</html>
`;
}
