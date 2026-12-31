#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const EXPECTED_DOMAIN = 'bettertayug.org';

// Guardrail G6: Disambiguation blocklist for non-Tayug template leftovers.
// Do NOT block "(075)", "PANELCO III", "Eastern Pangasinan", "(075) 572-4339",
// or "Metro Tayug Water District".
const BLOCKED_TOKENS = [
  'rosales',
  'villasis',
  'bamban',
  'solano',
  'moncada',
  'tarlac',
  'tarelco',
  'cezar',
  'kho',
  'abrenica',
  'tesoro',
  '582-4920',
  '632-2152',
  'r16054118'
];

// Tayug, Pangasinan OSM Relation 13156639 bounding box
const TAYUG_BBOX = {
  minLat: 15.9631343,
  maxLat: 16.059176,
  minLon: 120.7034048,
  maxLon: 120.7807302
};

const errors = [];

function check(condition, msg) {
  if (!condition) errors.push(msg);
}

function readText(relPath) {
  const full = path.join(ROOT, relPath);
  if (!fs.existsSync(full)) return null;
  return fs.readFileSync(full, 'utf8');
}

// 1. Domain Single Source of Truth (Guardrail G7)
const cname = readText('CNAME');
check(cname && cname.trim() === EXPECTED_DOMAIN, `CNAME must equal "${EXPECTED_DOMAIN}"`);

const pkgRaw = readText('package.json');
if (pkgRaw) {
  try {
    const pkg = JSON.parse(pkgRaw);
    check(
      pkg.homepage === `https://${EXPECTED_DOMAIN}`,
      `package.json homepage must be "https://${EXPECTED_DOMAIN}"`
    );
  } catch (e) {
    errors.push(`package.json invalid JSON: ${e.message}`);
  }
}

// 2. Vercel Security Headers & CSP (no 'unsafe-inline' in script-src)
const vercelRaw = readText('vercel.json');
if (vercelRaw) {
  try {
    const v = JSON.parse(vercelRaw);
    check(v.cleanUrls === true, 'vercel.json must enable "cleanUrls": true');
    const hdrs = (v.headers || []).flatMap((h) => h.headers || []);
    const map = Object.fromEntries(hdrs.map((h) => [h.key.toLowerCase(), h.value]));
    check(Boolean(map['strict-transport-security']), 'vercel.json missing HSTS header');
    check(map['x-frame-options'] === 'DENY', 'vercel.json X-Frame-Options must be DENY');
    check(map['x-content-type-options'] === 'nosniff', 'vercel.json X-Content-Type-Options must be nosniff');
    check(Boolean(map['cross-origin-opener-policy']), 'vercel.json missing COOP header');
    const csp = map['content-security-policy'] || '';
    const scriptSrc = (csp.match(/script-src\s+([^;]+)/i) || ['', ''])[1];
    check(
      Boolean(scriptSrc) && !scriptSrc.includes("'unsafe-inline'"),
      "vercel.json CSP script-src must be present and must NOT include 'unsafe-inline'"
    );
  } catch (e) {
    errors.push(`vercel.json invalid JSON: ${e.message}`);
  }
}

// 3. Validate all JSON files in data/
const dataDir = path.join(ROOT, 'data');
if (fs.existsSync(dataDir)) {
  for (const file of fs.readdirSync(dataDir)) {
    if (!file.endsWith('.json')) continue;
    try {
      JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf8'));
    } catch (e) {
      errors.push(`data/${file} invalid JSON: ${e.message}`);
    }
  }
}

// 4. Guardrail G8: Barangay population & voter math check
const brgyPath = path.join(ROOT, 'data/tayug-barangays-map.json');
if (fs.existsSync(brgyPath)) {
  const b = JSON.parse(fs.readFileSync(brgyPath, 'utf8'));
  const list = b.barangays || b;
  const sum = (k) => list.reduce((a, x) => a + Number(x[k] || 0), 0);
  check(list.length === 21, `Expected 21 barangays, found ${list.length}`);
  check(sum('pop2020') === 45241, `pop2020 sum must equal 45241, found ${sum('pop2020')}`);
  check(sum('pop2024') === 45476, `pop2024 sum must equal 45476, found ${sum('pop2024')}`);
  check(sum('voters2025') === 31945, `voters2025 sum must equal 31945, found ${sum('voters2025')}`);
}

// 5. Guardrail G3: GIS POI bounding-box check
const gisPath = path.join(ROOT, 'data/tayug-gis.json');
if (fs.existsSync(gisPath)) {
  const g = JSON.parse(fs.readFileSync(gisPath, 'utf8'));
  const pois = g.pois || g.features || [];
  const bad = pois.filter((p) => {
    const lat = p.lat ?? p.geometry?.coordinates?.[1];
    const lon = p.lon ?? p.geometry?.coordinates?.[0];
    return (
      typeof lat !== 'number' ||
      typeof lon !== 'number' ||
      lat < TAYUG_BBOX.minLat ||
      lat > TAYUG_BBOX.maxLat ||
      lon < TAYUG_BBOX.minLon ||
      lon > TAYUG_BBOX.maxLon
    );
  });
  check(bad.length === 0, `Out-of-bounds GIS POIs (${bad.length}): ${bad.map((x) => x.name).join(', ')}`);
}

// 6. HTML security check: every target="_blank" must include rel="noopener noreferrer"
for (const htmlFile of ['index.html', 'offline.html']) {
  const html = readText(htmlFile);
  if (!html) continue;
  const anchors = html.match(/<a\b[^>]*target=["']_blank["'][^>]*>/gi) || [];
  for (const tag of anchors) {
    if (!/rel=["'][^"']*noopener[^"']*noreferrer[^"']*["']/i.test(tag)) {
      errors.push(`${htmlFile}: target="_blank" missing rel="noopener noreferrer": ${tag.slice(0, 100)}`);
    }
  }
}

// 7. Disambiguation / Template Leftover Scan (Guardrail G6)
const scanTargets = ['index.html', 'offline.html', 'assets/js', 'data'];
function walkFiles(rel) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) return [];
  const stat = fs.statSync(full);
  if (stat.isFile()) return [rel];
  return fs.readdirSync(full).flatMap((entry) => walkFiles(path.join(rel, entry)));
}

const tokenRegex = new RegExp(`\\b(${BLOCKED_TOKENS.join('|')})\\b`, 'gi');
for (const target of scanTargets) {
  for (const relFile of walkFiles(target)) {
    const content = readText(relFile);
    if (!content) continue;
    const matches = content.match(tokenRegex);
    if (matches && matches.length > 0) {
      errors.push(`Blocked template token(s) in ${relFile}: ${[...new Set(matches)].join(', ')}`);
    }
  }
}

if (errors.length > 0) {
  console.error('❌ BetterTayug PR Quality Gate FAILED:');
  for (const err of errors) console.error('  - ' + err);
  process.exit(1);
}

console.log(`✅ BetterTayug PR Quality Gate PASSED (${EXPECTED_DOMAIN})`);
