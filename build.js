const fs = require('fs'), path = require('path');
const T = require('./i18n.js');
const SITE = (process.env.SITE_URL || 'https://www.trustipm.com').replace(/\/$/, '');
const GA = process.env.GA_ID, GSC = process.env.GSC_VERIFICATION;
const SOC = { ig: 'https://www.instagram.com/trustipm', li: 'https://www.linkedin.com/in/trustipm/', fb: 'https://www.facebook.com/trustipm' };
const ICON = {
 ig: '<svg viewBox="0 0 24 24"><path d="M12 7.4A4.6 4.6 0 1 0 12 16.6 4.6 4.6 0 0 0 12 7.4zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM17.8 6a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM21.9 7.9c-.1-1.6-.4-3-1.6-4.2S17.7 2.2 16.1 2.1C14.4 2 9.6 2 7.9 2.1 6.3 2.2 4.900 2.5 3.700 3.700S2.200 6.300 2.100 7.900C2 9.600 2 14.400 2.100 16.100c.1 1.600.4 3 1.600 4.200s2.600 1.500 4.200 1.600c1.700.1 6.500.1 8.200 0 1.600-.1 3-.4 4.200-1.600s1.500-2.600 1.600-4.200c.1-1.700.1-6.500 0-8.200zM19.800 17.700a3.400 3.400 0 0 1-1.900 1.900c-1.300.5-4.300.4-5.900.4s-4.600.1-5.900-.4a3.400 3.400 0 0 1-1.900-1.900c-.5-1.300-.4-4.300-.4-5.700s-.1-4.600.4-5.900a3.400 3.400 0 0 1 1.900-1.900c1.300-.5 4.300-.4 5.900-.4s4.600-.1 5.900.4a3.400 3.400 0 0 1 1.900 1.900c.5 1.300.4 4.300.4 5.900s.1 4.600-.4 5.700z"/></svg>',
 li: '<svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.800-2 4 0 4.800 2.600 4.800 6V21h-4v-5c0-1.200 0-2.800-1.700-2.800s-2 1.300-2 2.700V21h-4z"/></svg>',
 fb: '<svg viewBox="0 0 24 24"><path d="M24 12a12 12 0 1 0-13.900 11.900v-8.400H7.100V12h3V9.400c0-3 1.800-4.700 4.500-4.700 1.300 0 2.700.2 2.700.2v3h-1.500c-1.500 0-2 .9-2 1.900V12h3.400l-.5 3.500h-2.900v8.400A12 12 0 0 0 24 12z"/></svg>' };
const G = '<svg class="glogo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.500c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z"/><path fill="#4285F4" d="M46.980 24.550c0-1.570-.15-3.090-.38-4.550H24v9.020h12.940c-.58 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z"/><path fill="#FBBC05" d="M10.530 28.590c-.48-1.450-.76-2.990-.76-4.590s.27-3.140.76-4.590l-7.980-6.190C.92 16.460 0 20.120 0 24c0 3.880.92 7.540 2.560 10.780l7.970-6.190z"/><path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z"/></svg>';
const pre = l => (l === 'fr' ? '/fr' : '');
const url = (l, p) => `${SITE}${pre(l)}${p}`;
const svg = d => `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`;
const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICO = [ic('<path d="M3 10v4h3l7 4V6L6 10zM16 9a4 4 0 0 1 0 6"/>'), ic('<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12v6c0 1.700 3.600 3 8 3s8-1.300 8-3v-6"/>'), ic('<path d="M14 6l4-3 3 3-3 4zM3 21l9-9M4 4l5 5M12 12l7 7-2 2-7-7"/>')];
const BEN = [
 svg('<rect x="6" y="30" width="8" height="12"/><rect x="19" y="22" width="8" height="20"/><rect class="a" x="32" y="8" width="8" height="34"/>'),
 svg('<circle cx="18" cy="14" r="7"/><path d="M5 40c0-8 5-12 13-12s13 4 13 12"/><circle class="a" cx="33" cy="17" r="5"/><path class="a" d="M33 27c5 0 9 3 10 9"/>'),
 svg('<ellipse cx="17" cy="32" rx="10" ry="4"/><path d="M7 32v8c0 2 4.500 4 10 4s10-2 10-4v-8"/><ellipse class="a" cx="31" cy="14" rx="10" ry="4"/><path class="a" d="M21 14v8c0 2 4.500 4 10 4s10-2 10-4v-8"/>'),
 svg('<path d="M24 5l16 6v12c0 10-7 17-16 20C15 40 8 33 8 23V11z"/><path class="a" d="M17 24l5 5 9-10"/>')];

function page(l, kind) {
 const t = T[l], p = kind === 'home' ? '/' : '/contact/', m = t[kind], o = l === 'en' ? 'fr' : 'en';
 const h = pre(l) + '/';
 const L = (a, txt, cur) => `<a class="l" href="${a}"${cur ? ' aria-current="page"' : ''}>${txt}</a>`;
 const ld = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'LocalBusiness', '@id': SITE + '/#business', name: 'Trusti Property Management', url: SITE + '/', telephone: '+1-613-769-7755', email: 'info@trustipm.com',
    areaServed: [{ '@type': 'City', name: 'Ottawa' }, { '@type': 'City', name: 'Gatineau' }], sameAs: Object.values(SOC),
    description: T.en.home.desc },
  { '@type': 'WebSite', url: SITE + '/', name: 'Trusti Property Management', inLanguage: ['en-CA', 'fr-CA'] },
  { '@type': 'Service', serviceType: 'Residential property management', provider: { '@id': SITE + '/#business' }, areaServed: ['Ottawa', 'Gatineau'] },
  { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.nav[0], item: url(l, '/') }, ...(kind === 'contact' ? [{ '@type': 'ListItem', position: 2, name: t.nav[4], item: url(l, '/contact/') }] : [])] }] };
 const head = `<!doctype html><html lang="${t.htmlLang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${m.title}</title><meta name="description" content="${m.desc}"><link rel="canonical" href="${url(l, p)}">
<link rel="alternate" hreflang="en-CA" href="${url('en', p)}"><link rel="alternate" hreflang="fr-CA" href="${url('fr', p)}"><link rel="alternate" hreflang="x-default" href="${url('en', p)}">
<meta property="og:type" content="website"><meta property="og:title" content="${m.title}"><meta property="og:description" content="${m.desc}"><meta property="og:url" content="${url(l, p)}"><meta property="og:image" content="${SITE}/img/hero.webp"><meta property="og:locale" content="${l === 'fr' ? 'fr_CA' : 'en_CA'}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#121b2e">${GSC ? `<meta name="google-site-verification" content="${GSC}">` : ''}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&family=Manrope:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="/style.css"><script type="application/ld+json">${JSON.stringify(ld)}</script>
${GA ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA}')</script>` : ''}</head><body>`;
 const home = pre(l) + '/', ct = pre(l) + '/contact/';
 const navH = `<a class="skip" href="#main">${t.skip}</a><header class="nav"><div class="wrap"><a class="logo" href="${home}" aria-label="Trusti Property Management"><span><b>TRUSTI</b><small>PROPERTY MANAGEMENT</small></span></a>
<button class="burger" aria-label="${t.menu}" aria-expanded="false" aria-controls="menu"><i></i><i></i></button>
<nav class="menu" id="menu" aria-label="Main">${L(home, t.nav[0], kind === 'home')}${L(home + '#services', t.nav[1])}${L(home + '#pricing', t.nav[2])}${L(home + '#why', t.nav[3])}${L(ct, t.nav[4], kind === 'contact')}
<div class="lang" role="group" aria-label="Language"><a href="${p}" hreflang="en" lang="en" ${l === 'en' ? 'aria-current="true"' : ''}>EN</a><a href="/fr${p}" hreflang="fr" lang="fr" ${l === 'fr' ? 'aria-current="true"' : ''}>FR</a></div></nav></div></header>`;
 const btn = (cls, txt) => `<a class="btn ${cls}" href="${ct}">${txt} ${t.A}</a>`;
 const ph = (src, alt, w, h2, extra = '') => `<img src="/img/${src}" alt="${alt}" width="${w}" height="${h2}" loading="lazy" decoding="async" ${extra}>`;
 let body = '';
 if (kind === 'home') {
  body += `<section class="hero"><picture><img src="/img/hero.webp" alt="" width="1400" height="1334" fetchpriority="high"></picture><div class="wrap"><p class="eyebrow s s1">${t.eyebrow}</p>
<h1><span class="s s2">${t.h1a}</span><span class="serif s s3">${t.h1b}</span></h1><p class="s s4">${t.heroP}</p><div class="s s5">${btn('w', t.cta1)}</div></div></section>`;
  const s = t.svc;
  body += `<section id="services"><div class="wrap" data-io><p class="eyebrow">${s.l}</p><h2 class="rv">${s.a}<br><span class="serif">${s.b}</span></h2><p class="lead rv" style="--d:.15s">${s.p}</p><div class="cards">${
   s.items.map((it, i) => `<article class="card"><div class="pw"><span class="ico">${ICO[i]}</span><div class="ph clip" style="--d:${i * .15}s">${ph('s' + (i + 1) + '.webp', it[2], 900, 340)}</div></div><h3 class="rv" style="--d:${.3 + i * .15}s">${it[0]}</h3><p class="rv" style="--d:${.4 + i * .15}s">${it[1]}</p></article>`).join('')}</div></div></section>`;
  const r = t.pr;
  body += `<section id="pricing"><div class="wrap" data-io><p class="eyebrow">${r.l}</p><h2 class="rv">${r.a} <span class="serif">${r.b}</span></h2><p class="lead rv" style="--d:.15s">${r.p}</p><div class="pgrid">${
   r.boxes.map((b, i) => `<article class="pbox rv" style="--d:${.2 + i * .15}s"><h3>${b.t}</h3><div class="price">${b.big}<span>${b.small}</span></div><p class="note">${b.note}</p><ul>${b.li.map(x => `<li>${x}</li>`).join('')}</ul></article>`).join('')}</div></div></section>`;
  const w = t.why;
  body += `<section id="why"><div class="wrap" data-io><p class="eyebrow">${w.l}</p><div class="whyhead"><h2 class="rv">${w.a}<br><span class="serif">${w.b}</span></h2><p class="lead rv" style="--d:.2s">${w.p}</p></div><div class="ben">${
   w.items.map((b, i) => `<div class="rv" style="--d:${.2 + i * .15}s">${BEN[i]}<strong>${b[0]}</strong><span>${b[1]}</span></div>`).join('')}</div>
<div class="area rv" style="--d:.3s"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.500A2.500 2.500 0 1 1 12 6.500a2.500 2.500 0 0 1 0 5z"/></svg><p><b>${w.area}</b><br>${w.areas}</p></div></div></section>`;
  const v = t.rev;
  body += `<section id="reviews"><div class="wrap rgrid" data-io><div><p class="eyebrow">${v.l}</p><h2 class="rv">${v.a}<br><span class="serif">${v.b}</span></h2><p class="lead rv" style="--d:.15s">${v.p}</p>
<div class="score rv" hidden style="--d:.25s">${G}<div><small>${v.rating}</small><br><big></big></div><span class="stars" aria-hidden="true"></span><em></em></div>
<div class="rbtns rv" style="--d:.3s"><a class="btn o" href="#" target="_blank" rel="noopener" hidden>${v.view} ${t.A}</a><a class="btn o" href="#" target="_blank" rel="noopener" hidden>${G.replace('class="glogo"', 'width="20" height="20"')} ${v.leave} ${t.A}</a></div></div>
<div class="rbox rv" style="--d:.2s"><header><h3>${v.title}</h3><div class="rnav"><button class="prev" aria-label="${v.prev}">‹</button><button class="next" aria-label="${v.next}">›</button></div></header><div class="body" aria-live="polite"></div><div class="dots" aria-hidden="true"></div></div></div></section>`;
  body += `<section class="cta"><div class="wrap" data-io><div><p class="eyebrow">${t.nav[4].toUpperCase()}</p><h2 class="rv">${t.cta.a}<br><span class="serif">${t.cta.b}</span></h2><p class="lead rv" style="--d:.15s">${t.cta.p}</p><div class="rv" style="--d:.25s">${btn('d', t.cta.btn)}</div></div><div class="ph clip">${ph('cta.webp', 'Contemporary building at sunset', 1200, 1027)}</div></div></section>`;
 } else {
  const c = t.ct;
  const fld = (id, label, type, ph2, extra = '') => `<div class="f"><label for="${id}">${label}</label><input id="${id}" name="${id}" type="${type}" placeholder="${ph2}" ${extra}><p class="err" role="alert">${c.v[id === 'message' ? 'msg' : id]}</p></div>`;
  body += `<section class="cpage"><div class="wrap cgrid" data-io><div class="ph clip">${ph('contact.webp', 'Building at sunset', 700, 1000, 'loading="eager"').replace('loading="lazy" ', '')}</div>
<div class="cinfo"><p class="eyebrow">${c.l}</p><h1 class="rv" style="font-size:clamp(2.3rem,4.4vw,3.8rem)">${c.a}<br><span class="serif">${c.b}</span></h1><p class="lead rv" style="--d:.15s">${c.p}</p>
<div class="rv" style="--d:.25s;margin-top:28px"><a class="c" href="tel:+16137697755"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>613-769-7755</a>
<a class="c" href="mailto:info@trustipm.com"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>info@trustipm.com</a></div><div class="line" style="margin:26px 0"></div><p>${c.follow}</p>
<div class="soc"><a href="${SOC.ig}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.ig}</a><a href="${SOC.li}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICON.li}</a><a href="${SOC.fb}" target="_blank" rel="noopener" aria-label="Facebook">${ICON.fb}</a></div></div>
<form class="form rv" id="cf" novalidate style="--d:.2s">${fld('name', c.name, 'text', c.ph[0], 'autocomplete="name" required')}${fld('email', c.email, 'email', c.ph[1], 'autocomplete="email" required')}
${fld('phone', `${c.phone} <span>${c.opt}</span>`, 'tel', c.ph[2], 'autocomplete="tel"')}
<div class="f"><label for="message">${c.msg}</label><textarea id="message" name="message" placeholder="${c.ph[3]}" required></textarea><p class="err" role="alert">${c.v.msg}</p></div>
<div class="hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>
<button class="btn d" type="submit"><span class="t">${c.send}</span><span class="spin"></span>${t.A}</button><p class="status" role="status" aria-live="polite"></p></form></div></section>`;
 }
 const foot = `<footer><div class="wrap"><div><b style="color:#fff;letter-spacing:.1em">TRUSTI</b> Property Management<br>${t.foot.tag}<br>© ${new Date().getFullYear()} Trusti. ${t.foot.rights}</div>
<div class="soc"><a href="${SOC.ig}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.ig}</a><a href="${SOC.li}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICON.li}</a><a href="${SOC.fb}" target="_blank" rel="noopener" aria-label="Facebook">${ICON.fb}</a></div></div></footer>`;
 const i18n = `<script type="application/json" id="i18n">${JSON.stringify({ ...t.ct, ...t.rev, count: t.rev.count })}</script>`;
 return head + navH + `<main id="main">${body}</main>` + foot + i18n + '<script src="/main.js" defer></script></body></html>';
}
fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('public', 'dist', { recursive: true });
const out = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
for (const l of ['en', 'fr']) for (const k of ['home', 'contact'])
 out(path.join('dist', l === 'fr' ? 'fr' : '', k === 'home' ? '' : 'contact', 'index.html'), page(l, k));
const urls = [];['/', '/contact/'].forEach(p => ['en', 'fr'].forEach(l => urls.push(`<url><loc>${url(l, p)}</loc><xhtml:link rel="alternate" hreflang="en-CA" href="${url('en', p)}"/><xhtml:link rel="alternate" hreflang="fr-CA" href="${url('fr', p)}"/></url>`)));
out('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`);
out('dist/robots.txt', `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('built');
