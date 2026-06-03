#!/usr/bin/env node
/**
 * VoltNest internal-link suggester (Phase 8 automation).
 * Scans all Markdown content, builds a keyword index, and suggests contextual
 * internal links between articles in the same/related cluster to strengthen the SILO.
 *
 * Usage: node scripts/internal-links.mjs            (report)
 *        node scripts/internal-links.mjs --min=2    (only show pages with >= N suggestions)
 *
 * This is a *suggester* (safe by default): it prints a report instead of editing files,
 * so an editor stays in the loop. Extend with --apply to auto-insert if desired.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const contentDir = resolve(__dirname, '../src/content');
const min = Number((process.argv.find((a) => a.startsWith('--min=')) || '--min=1').split('=')[1]);

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (name.endsWith('.md')) out.push(p);
  }
  return out;
}

function parse(file) {
  const raw = readFileSync(file, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const fm = {};
  if (m) {
    for (const line of m[1].split('\n')) {
      const kv = line.match(/^(\w+):\s*(.*)$/);
      if (kv) fm[kv[1]] = kv[2].replace(/^["']|["']$/g, '');
    }
  }
  const collection = file.split('/src/content/')[1].split('/')[0];
  const slug = file.split('/').pop().replace(/\.md$/, '');
  return { file, fm, body: m ? m[2] : raw, collection, slug, url: `/${collection}/${slug}` };
}

const files = walk(contentDir).map(parse);

let total = 0;
for (const page of files) {
  // candidate targets: same cluster, different page, whose keyword appears (or could appear) in this body
  const candidates = files.filter(
    (t) => t.url !== page.url && t.fm.cluster === page.fm.cluster && t.fm.keyword
  );
  const suggestions = [];
  for (const t of candidates) {
    const kw = (t.fm.keyword || '').toLowerCase();
    const alreadyLinked = page.body.includes(t.url);
    if (alreadyLinked) continue;
    const mentions = kw && page.body.toLowerCase().includes(kw.split(' ').slice(0, 2).join(' '));
    suggestions.push({ to: t.url, anchor: t.fm.title || t.slug, strong: mentions });
  }
  // prioritize strong (keyword present) then cap at 5
  suggestions.sort((a, b) => Number(b.strong) - Number(a.strong));
  const top = suggestions.slice(0, 5);
  if (top.length >= min) {
    total += top.length;
    console.log(`\n📄 ${page.url}  [cluster: ${page.fm.cluster}]`);
    for (const s of top) {
      console.log(`   → link to ${s.to}  (anchor: "${s.anchor}")${s.strong ? '  ★ keyword present' : ''}`);
    }
  }
}
console.log(`\nDone. ${files.length} pages scanned, ${total} internal-link suggestions.`);
