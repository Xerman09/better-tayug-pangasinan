#!/usr/bin/env node
'use strict';

/**
 * Single Source of Truth SEO Domain Sync (Guardrail G7)
 * Usage: node scripts/sync-seo-domain.js https://bettertayug.org
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const rawArg = process.argv[2] || 'https://bettertayug.org';
const origin = rawArg.replace(/\/+$/, '');
const host = origin.replace(/^https?:\/\//i, '');
const today = new Date().toISOString().slice(0, 10);

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`;

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${origin}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

fs.writeFileSync(path.join(ROOT, 'robots.txt'), robotsTxt);
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml);

const filesToCheck = [
  'CNAME',
  'index.html',
  'robots.txt',
  'sitemap.xml',
  'package.json',
  'README.md',
  'AGENTS.md',
  'scripts/verify-pr-gate.js',
  'scripts/sync-tayug-news.js'
];

const missing = filesToCheck.filter((rel) => {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) return true;
  return !fs.readFileSync(full, 'utf8').includes(host);
});

if (missing.length > 0) {
  console.error(`❌ Domain "${host}" missing in:`, missing.join(', '));
  process.exit(1);
}

console.log(`✅ Synced robots.txt & sitemap.xml and verified "${host}" across all ${filesToCheck.length} files.`);
