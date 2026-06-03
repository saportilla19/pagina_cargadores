#!/usr/bin/env node
/**
 * Generates a branded cover/OG image (1200x630 PNG) for every content article,
 * in both languages. Output: public/og/<slug>-<lang>.png  (+ public/og-default.png).
 *
 * Each image = on-brand VoltNest cover used as the article hero, the card thumbnail,
 * and the og:image / twitter:image. No external/copyrighted assets; pure SVG -> PNG (sharp).
 *
 * Run: node scripts/generate-og-images.mjs   (also runs automatically on `npm run build`)
 */
import { readdirSync, readFileSync, mkdirSync, statSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const contentDir = resolve(root, 'src/content');
const outDir = resolve(root, 'public/og');
mkdirSync(outDir, { recursive: true });

// Per-cluster theme: accent color + localized label.
const themes = {
  'best-chargers': { accent: '#2ee6a6', en: 'Best Chargers', es: 'Mejores cargadores' },
  'by-car-model': { accent: '#4d9bff', en: 'By Car Model', es: 'Por modelo' },
  'installation': { accent: '#ffb000', en: 'Installation', es: 'Instalación' },
  'incentives': { accent: '#ffd54a', en: 'Incentives', es: 'Incentivos' },
  'adapters-connectors': { accent: '#b388ff', en: 'Adapters', es: 'Adaptadores' },
  'accessories': { accent: '#5fd0d6', en: 'Accessories', es: 'Accesorios' },
  _default: { accent: '#2ee6a6', en: 'Home EV Charging', es: 'Carga EV en casa' },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function wrap(text, maxChars = 24, maxLines = 3) {
  const words = text.split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if (((cur ? cur + ' ' : '') + w).length <= maxChars) cur = cur ? cur + ' ' + w : w;
    else { if (cur) lines.push(cur); cur = w; }
    if (lines.length === maxLines) break;
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  const joined = lines.join(' ');
  if (lines.length === maxLines && joined.length < text.length) {
    lines[maxLines - 1] = lines[maxLines - 1].replace(/[\s.]+$/, '') + '…';
  }
  return lines;
}

function svg({ title, cluster, lang }) {
  const t = themes[cluster] || themes._default;
  const label = t[lang] || t.en;
  const accent = t.accent;
  const lines = wrap(title, 24, 3);
  const startY = 360 - (lines.length - 1) * 38;
  const titleTspans = lines
    .map((ln, i) => `<tspan x="80" y="${startY + i * 76}">${esc(ln)}</tspan>`)
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#08311f"/>
      <stop offset="0.55" stop-color="#0c1a2b"/>
      <stop offset="1" stop-color="#0a1422"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.85" cy="0.15" r="0.6">
      <stop offset="0" stop-color="${accent}" stop-opacity="0.35"/>
      <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <path d="M1010 90 L965 190 H1000 L975 280 L1055 160 H1018 L1040 90 Z" fill="${accent}" opacity="0.22"/>
  <path d="M1110 380 L1080 446 H1103 L1086 506 L1139 426 H1115 L1130 380 Z" fill="${accent}" opacity="0.15"/>
  <circle cx="1090" cy="250" r="220" fill="none" stroke="${accent}" stroke-opacity="0.10" stroke-width="2"/>
  <g transform="translate(80,70)">
    <rect x="0" y="-28" width="40" height="40" rx="10" fill="#0a7d4d"/>
    <path d="M23 -22 L12 -2 H19 L16 12 L31 -8 H24 L27 -22 Z" fill="#ffb000"/>
    <text x="54" y="3" font-family="Noto Sans, sans-serif" font-size="30" font-weight="700" fill="#ffffff">VoltNest</text>
  </g>
  <g transform="translate(80,150)">
    <rect x="0" y="0" width="${60 + label.length * 13}" height="44" rx="22" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-opacity="0.55"/>
    <text x="22" y="29" font-family="Noto Sans, sans-serif" font-size="22" font-weight="700" fill="${accent}">${esc(label)}</text>
  </g>
  <text font-family="Noto Sans, sans-serif" font-size="60" font-weight="800" fill="#ffffff">${titleTspans}</text>
  <rect x="80" y="548" width="120" height="6" rx="3" fill="${accent}"/>
  <text x="80" y="590" font-family="Noto Sans, sans-serif" font-size="24" fill="#9fb3c4">voltnest.com</text>
</svg>`;
}

function parseFrontmatter(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---/);
  const fm = {};
  if (m) {
    for (const line of m[1].split('\n')) {
      const kv = line.match(/^(\w+):\s*(.*)$/);
      if (kv) fm[kv[1]] = kv[2].replace(/^["']|["']$/g, '').trim();
    }
  }
  return fm;
}

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (name.endsWith('.md')) out.push(p);
  }
  return out;
}

const files = walk(contentDir);
let count = 0;
const jobs = [];

for (const file of files) {
  const raw = readFileSync(file, 'utf8');
  const fm = parseFrontmatter(raw);
  if (!fm.title) continue;
  const lang = file.includes('/es/') ? 'es' : fm.lang === 'es' ? 'es' : 'en';
  const slug = file.split('/').pop().replace(/\.md$/, '');
  const cluster = fm.cluster || '_default';
  const outPath = resolve(outDir, `${slug}-${lang}.png`);
  jobs.push(
    sharp(Buffer.from(svg({ title: fm.title, cluster, lang })))
      .png({ palette: true, quality: 90, effort: 8, compressionLevel: 9 })
      .toFile(outPath)
      .then(() => { count++; })
  );
}

jobs.push(
  sharp(Buffer.from(svg({ title: 'Charge your EV at home the smart way.', cluster: '_default', lang: 'en' })))
    .png({ palette: true, quality: 90, effort: 8, compressionLevel: 9 })
    .toFile(resolve(root, 'public/og-default.png'))
);

await Promise.all(jobs);
console.log(`✅ Generated ${count} article cover images in public/og/ (+ og-default.png)`);
