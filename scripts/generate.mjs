// Draws the organization page pictures in profile/assets/. No dependencies: node scripts/generate.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

/* ---------- edit here ---------- */
const SERVICES = [
  ['Residence permits', 'Temporary, permanent, EU', 'card'],
  ['Citizenship', 'Recognition and grant', 'passport'],
  ['Company formation', 'Sp. z o.o. and sole traders', 'building'],
  ['PESEL and meldunek', 'Address and ID number', 'form'],
  ['Driving licence', 'Exchange for a Polish one', 'wheel'],
  ['Translation', 'Polish and Turkish', 'speech'],
];
const PRODUCTS = [
  ['website', 'Kalaycı Consulting', 'kalayciconsulting.pl', ['Services, guides and', 'calculators in Polish,', 'Turkish and English.']],
  ['polonyauzmanim', 'Polonya Uzmanım', 'polonyauzmanim.pl', ['Residence and company', 'setup advice for Turks', 'in Poland.']],
  ['dronla', 'dronla', 'dronla.pl', ['Professional drone', 'filming services all', 'over Poland.']],
];
const LINKS = [['website', 'Website'], ['email', 'Email'], ['whatsapp', 'WhatsApp'], ['linkedin', 'LinkedIn']];

/* ---------- helpers ---------- */
const C = { bg: '#0a1020', panel: '#111a2e', line: '#26324a', text: '#f8fafc', dim: '#a3b0c5', gold: '#c9a84c', light: '#e2c97e' };
const n = (v) => +v.toFixed(1);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const text = (s, x, y, size, fill, o = {}) => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${o.w ?? 400}"${o.mid ? ' text-anchor="middle"' : ''}${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${esc(s)}</text>`;
// Everything rests in its finished state, so the pictures are complete without animation.
const CSS = `text{font-family:Inter,'Segoe UI',-apple-system,Helvetica,Arial,sans-serif}
.up{animation:up .8s ease-out backwards}.pulse{animation:pulse 2.4s ease-in-out infinite}.r1{animation:turn 120s linear infinite}.r2{animation:turn 90s linear infinite reverse}
@keyframes up{from{opacity:0;transform:translateY(14px)}}@keyframes pulse{50%{opacity:.25}}@keyframes turn{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;
const card = (w, h, alt, body, bg = C.bg) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(alt)}"><title>${esc(alt)}</title><style>${CSS}</style><defs><clipPath id="c"><rect width="${w}" height="${h}" rx="14"/></clipPath></defs><g clip-path="url(#c)"><rect width="${w}" height="${h}" fill="${bg}"/>${body}</g><rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="14" fill="none" stroke="${C.line}"/></svg>\n`;
// guilloche: the fine interlaced line work printed on residence cards and official documents
const ring = (R, A, waves, copies, color, op, cls) => {
  let d = '';
  for (let k = 0; k < copies; k++) {
    const N = waves * 14;
    for (let i = 0; i <= N; i++) { const a = (i / N) * 2 * Math.PI, r = R + A * Math.sin(waves * a + (k / copies) * 2 * Math.PI); d += `${i ? 'L' : 'M'}${n(r * Math.cos(a))} ${n(r * Math.sin(a))}`; }
    d += 'Z';
  }
  return `<path class="${cls}" d="${d}" fill="none" stroke="${color}" stroke-width=".8" opacity="${op}"/>`;
};
const band = (w, y, A, len, copies, op) => {
  let d = '';
  for (let k = 0; k < copies; k++) for (let x = -10; x <= w + 10; x += 9) d += `${x === -10 ? 'M' : 'L'}${x} ${n(y + A * Math.sin((x / len) * 2 * Math.PI + (k / copies) * 2 * Math.PI) * Math.cos((x / w) * Math.PI * 1.5))}`;
  return `<path d="${d}" fill="none" stroke="${C.gold}" stroke-width=".8" opacity="${op}"/>`;
};
const out = {};

/* ---------- header ---------- */
{
  const logo = readFileSync(new URL('./logo.png', import.meta.url)).toString('base64');
  let b = band(900, 338, 34, 260, 9, 0.28);
  b += `<g transform="translate(690 186)">${ring(148, 15, 24, 5, C.gold, 0.6, 'r1')}${ring(121, 13, 18, 5, C.light, 0.6, 'r2')}<circle r="103" fill="${C.bg}"/><clipPath id="seal"><circle r="99"/></clipPath><image href="data:image/png;base64,${logo}" x="-113" y="-113" width="226" height="226" clip-path="url(#seal)"/></g>`;
  b += `<g class="up">${text('KALAYCI', 48, 122, 62, C.text, { w: 800 })}${text('CONSULTING', 48, 184, 62, C.gold, { w: 800 })}</g>`;
  b += `<g class="up" style="animation-delay:.2s">${text('Legal and administrative consulting', 48, 236, 23, C.text)}${text('for foreigners in Poland', 48, 266, 23, C.text)}</g>`;
  out.header = card(900, 372, 'Kalaycı Consulting Sp. z o.o. Legal and administrative consulting for foreigners in Poland', b);
}

/* ---------- services ---------- */
{
  const I = {
    card: '<rect x="2" y="7" width="36" height="26" rx="3"/><circle cx="13" cy="17" r="4"/><path d="M7 28c1-5 11-5 12 0M24 15h9M24 21h9M24 27h5"/>',
    passport: '<rect x="7" y="3" width="26" height="34" rx="3"/><circle cx="20" cy="17" r="7"/><path d="M13 17h14M20 10c-4 4-4 10 0 14M20 10c4 4 4 10 0 14M14 31h12"/>',
    building: '<path d="M6 37V9l15-6v34M21 15l13 5v17M2 37h36M11 14v0M11 14h5M11 21h5M11 28h5M26 25h3M26 31h3"/>',
    form: '<path d="M8 3h17l8 8v26H8zM25 3v8h8M14 18h13M14 24h13M14 30h7"/>',
    wheel: '<circle cx="20" cy="20" r="17"/><circle cx="20" cy="20" r="4"/><path d="M16 19L4 16M24 19l12-3M20 24v13"/>',
    speech: '<path d="M3 5h23v17H13l-6 6v-6H3zM30 13h7v17h-4v6l-6-6H16v-4M9 11h11M9 16h7"/>',
  };
  let b = text('How we help', 48, 60, 27, C.text, { w: 700 });
  SERVICES.forEach(([name, sub, icon], i) => {
    const x = 48 + (i % 2) * 412, y = 92 + Math.floor(i / 2) * 84;
    b += `<g class="up" style="animation-delay:${n(i * 0.08)}s"><g transform="translate(${x} ${y + 4})" fill="none" stroke="${C.gold}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${I[icon]}</g>${text(name, x + 62, y + 19, 22, C.text, { w: 600 })}${text(sub, x + 62, y + 46, 19, C.dim)}</g>`;
  });
  out.services = card(900, 356, `How we help: ${SERVICES.map(([a, s]) => `${a} (${s})`).join('; ')}`, b);
}

/* ---------- MigraAgent, the main product ---------- */
{
  const amber = '#f0a530';
  let b = `<circle cx="700" cy="190" r="300" fill="${amber}" opacity=".06"/><circle cx="700" cy="190" r="210" fill="${amber}" opacity=".07"/>`;
  b += '<g transform="translate(48 44)" fill="none" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><rect width="64" height="64" rx="14" fill="#fff"/><path d="M13 50V23L32 40" stroke="#1F3251"/><path d="M32 40L51 23V50" stroke="#C9861A"/><circle cx="32" cy="12" r="5" fill="#C9861A" stroke="none"/></g>';
  b += text('MigraAgent', 130, 91, 42, C.text, { w: 800 });
  b += text('The CRM for immigration', 48, 158, 27, C.text, { w: 600 }) + text('offices and law firms', 48, 192, 27, C.text, { w: 600 });
  ['Every case, document and deadline together', 'Residence and passport expiry in view', 'Built-in AI assistant, separate data per office'].forEach((l, i) => {
    const y = 238 + i * 32;
    b += `<g class="up" style="animation-delay:${n(0.2 + i * 0.12)}s"><path d="M49 ${y - 7}l5 5 10-11" fill="none" stroke="${amber}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${text(l, 76, y, 19, C.dim)}</g>`;
  });
  b += `<rect x="48" y="330" width="230" height="50" rx="25" fill="${amber}"/>${text('migraagent.com  →', 163, 362, 20, '#1a1203', { w: 700, mid: true })}`;
  // a simplified case screen
  b += `<g class="up" style="animation-delay:.3s"><rect x="556" y="48" width="296" height="330" rx="16" fill="#0d1526" stroke="${amber}" stroke-opacity=".45" stroke-width="1.5"/>`;
  b += text('Residence permit', 580, 88, 21, C.text, { w: 700 }) + text('Client case', 580, 114, 17, C.dim);
  b += `<path d="M590 150V272" stroke="${C.line}" stroke-width="3"/><path d="M590 150V231" stroke="${amber}" stroke-width="3"/>`;
  [['Documents collected', 1], ['Application filed', 1], ['Fingerprints', 2], ['Decision', 0]].forEach(([l, st], i) => {
    const y = 150 + i * 40.5;
    b += `<circle cx="590" cy="${y}" r="9" fill="${st === 1 ? amber : '#0d1526'}" stroke="${st ? amber : C.line}" stroke-width="3"/>` + (st === 1 ? `<path d="M586 ${y}l3 3 5-6" fill="none" stroke="#1a1203" stroke-width="2"/>` : '') + text(l, 614, y + 6, 18, st ? C.text : C.dim, { w: st === 2 ? 700 : 400 });
  });
  b += `<rect x="580" y="308" width="248" height="46" rx="10" fill="${amber}" fill-opacity=".14"/>${text('Passport expires soon', 616, 337, 18, '#ffd08a', { w: 600 })}<circle class="pulse" cx="599" cy="331" r="6" fill="${amber}"/></g>`;
  out['product-migraagent'] = card(900, 426, 'MigraAgent (migraagent.com): the CRM for immigration offices and law firms. Every case, document and deadline together, residence and passport expiry in view, built-in AI assistant, separate data per office', b, C.panel);
}

/* ---------- other products and links ---------- */
for (const [id, name, site, lines] of PRODUCTS) {
  const b = `<g transform="translate(282 8)">${ring(56, 10, 14, 4, C.gold, 0.35, 'r1')}</g>` + text(name, 24, 54, 24, C.text, { w: 700 }) + text(site, 24, 82, 18, C.gold, { w: 500 }) + lines.map((l, i) => text(l, 24, 122 + i * 27, 20, C.dim)).join('');
  out[`product-${id}`] = card(290, 202, `${name} (${site}): ${lines.join(' ')}`, b, C.panel);
}
for (const [id, name] of LINKS) {
  const main = id === 'website';
  out[`link-${id}`] = card(216, 58, name, text(name, 108, 37, 21, main ? '#0f172a' : C.text, { w: 600, mid: true }), main ? C.gold : C.panel);
}

const dir = new URL('../profile/assets/', import.meta.url);
mkdirSync(dir, { recursive: true });
for (const [k, v] of Object.entries(out)) writeFileSync(new URL(`${k}.svg`, dir), v);
console.log(Object.entries(out).map(([k, v]) => `${k} ${Math.round(v.length / 1024)}KB`).join(', '));
