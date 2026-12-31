#!/usr/bin/env node
'use strict';

/**
 * BetterTayug News RSS Sync & Hygiene Script (Guardrails G7 & G8)
 * Fetches Google News RSS for Tayug, Pangasinan, filters corrupted/mojibake/truncated
 * titles and non-Tayug disambiguation leftovers, and writes clean JSON to data/news-headlines.json.
 */

const fs = require('fs');
const path = require('path');

const USER_AGENT = 'BetterTayugNewsBot/1.0 (+https://bettertayug.org)';
const RSS_URL =
  'https://news.google.com/rss/search?q=%22Tayug%22+%22Pangasinan%22&hl=en-PH&gl=PH&ceid=PH:en';
const OUT_FILE = path.resolve(__dirname, '../data/news-headlines.json');

const BLOCKED_RE = /\b(rosales|villasis|bamban|moncada|solano|tarlac|tarelco|cezar|kho|abrenica|tesoro|582-4920|632-2152|r16054118)\b/i;
const MOJIBAKE_RE = /(\uFFFD|Ã[\u0080-\u00BF]|â€|â€™|â€œ|â€)/;

function decodeEntities(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/\s+/g, ' ')
    .trim();
}

function isCleanHeadline(title) {
  if (!title || title.length < 18 || title.length > 180) return false;
  if (MOJIBAKE_RE.test(title)) return false;
  if (/(\.{3}|…)\s*$/.test(title)) return false;
  if (BLOCKED_RE.test(title)) return false;
  if (!/tayug/i.test(title)) return false;
  return true;
}

function parseItems(xml) {
  const items = [];
  const itemMatches = xml.match(/<item>([\s\S]*?)<\/item>/gi) || [];
  const seen = new Set();

  for (const block of itemMatches) {
    const rawTitle = (block.match(/<title>([\s\S]*?)<\/title>/i) || ['', ''])[1];
    const rawLink = (block.match(/<link>([\s\S]*?)<\/link>/i) || ['', ''])[1];
    const rawDate = (block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || ['', ''])[1];
    const rawSource = (block.match(/<source[^>]*>([\s\S]*?)<\/source>/i) || ['', ''])[1];

    let title = decodeEntities(rawTitle);
    const source = decodeEntities(rawSource) || 'News Feed';
    if (source && title.endsWith(' - ' + source)) {
      title = title.slice(0, -(source.length + 3)).trim();
    }
    const link = decodeEntities(rawLink);
    if (!isCleanHeadline(title) || !/^https?:\/\//i.test(link)) continue;
    const key = title.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    let publishedAt = '';
    const parsedDate = Date.parse(decodeEntities(rawDate));
    if (!Number.isNaN(parsedDate)) {
      publishedAt = new Date(parsedDate).toISOString();
    }

    items.push({ title, source, url: link, publishedAt });
    if (items.length >= 6) break;
  }

  return items;
}

async function main() {
  let items = [];
  try {
    const res = await fetch(RSS_URL, {
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/rss+xml, application/xml, text/xml' }
    });
    if (res.ok) {
      const xml = await res.text();
      items = parseItems(xml);
    }
  } catch (err) {
    console.warn('RSS fetch warning:', err.message);
  }

  const payload = {
    source: 'Google News RSS (Tayug, Pangasinan)',
    userAgent: USER_AGENT,
    syncedAt: new Date().toISOString(),
    count: items.length,
    headlines: items
  };

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2) + '\n');
  console.log(`✅ Synced ${items.length} sanitized Tayug headlines to data/news-headlines.json`);
}

main();
