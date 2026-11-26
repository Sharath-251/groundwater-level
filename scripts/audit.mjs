import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const errors = [];

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

if (!fs.existsSync(DIST)) {
  console.error('AUDIT FAIL: dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

const files = walk(DIST);

// 1. No .map files and no sourceMappingURL
for (const f of files) {
  if (f.endsWith('.map')) {
    errors.push(`Source map file found in dist/: ${path.relative(DIST, f)}`);
  }
  if (f.endsWith('.js') || f.endsWith('.css')) {
    const txt = fs.readFileSync(f, 'utf-8');
    if (txt.includes('sourceMappingURL')) {
      errors.push(`sourceMappingURL comment found in: ${path.relative(DIST, f)}`);
    }
  }
}

// 2. Inspect all HTML files
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const titles = new Set();
const descriptions = new Set();
const bannedRegex = /\b(lorem|ipsum|TODO|example\.com|react app|sample data|vite \+ react)\b/i;

const routeExistsInDist = (href) => {
  const clean = href.split('?')[0].split('#')[0];
  if (clean === '/') return fs.existsSync(path.join(DIST, 'index.html'));
  if (clean === '/404') return fs.existsSync(path.join(DIST, '404.html'));
  return fs.existsSync(path.join(DIST, clean.slice(1), 'index.html'));
};

for (const hf of htmlFiles) {
  const rel = path.relative(DIST, hf);
  const html = fs.readFileSync(hf, 'utf-8');

  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`${rel}: missing <title>`);
  } else if (titles.has(titleMatch[1].trim())) {
    errors.push(`${rel}: duplicate <title> "${titleMatch[1].trim()}"`);
  } else {
    titles.add(titleMatch[1].trim());
  }

  const descMatch = html.match(/<meta\b[^>]*name="description"[^>]*content="([^"]*)"/i);
  if (!descMatch || !descMatch[1].trim()) {
    errors.push(`${rel}: missing meta description`);
  } else if (descriptions.has(descMatch[1].trim())) {
    errors.push(`${rel}: duplicate meta description`);
  } else {
    descriptions.add(descMatch[1].trim());
  }

  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) {
    errors.push(`${rel}: expected 1 <h1>, found ${h1Matches.length}`);
  }

  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonMatch || !/^https?:\/\//i.test(canonMatch[1])) {
    errors.push(`${rel}: missing or non-absolute canonical`);
  }

  // Check <img> tags have alt
  const imgs = html.match(/<img\b[^>]*>/gi) || [];
  for (const img of imgs) {
    if (!/\balt=/i.test(img)) {
      errors.push(`${rel}: <img> missing alt attribute`);
    }
  }

  // Check internal <a href="/...">
  const links = [...html.matchAll(/<a\s+[^>]*href="(\/[^"]*)"/gi)];
  for (const lm of links) {
    const href = lm[1];
    if (!routeExistsInDist(href)) {
      errors.push(`${rel}: broken internal link "${href}"`);
    }
  }

  // Check banned placeholders
  if (bannedRegex.test(html)) {
    errors.push(`${rel}: banned placeholder text matched`);
  }

  // Validate JSON-LD scripts
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const ld of ldMatches) {
    try {
      JSON.parse(ld[1]);
    } catch (e) {
      errors.push(`${rel}: invalid JSON-LD (${e.message})`);
    }
  }
}

// 3. Validate sitemap.xml URLs exist in dist
const sitemapPath = path.join(DIST, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  errors.push('Missing dist/sitemap.xml');
} else {
  const sm = fs.readFileSync(sitemapPath, 'utf-8');
  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const loc of locs) {
    const u = new URL(loc);
    if (!routeExistsInDist(u.pathname)) {
      errors.push(`sitemap.xml URL not found in dist/: ${u.pathname}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`AUDIT FAILED (${errors.length} issues):`);
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

console.log(`AUDIT PASSED: ${htmlFiles.length} prerendered HTML pages, 0 .map files, 0 broken links, valid JSON-LD & sitemap.xml.`);
