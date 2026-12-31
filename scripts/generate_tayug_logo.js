#!/usr/bin/env node
'use strict';

/**
 * Generates original geometric civic branding for BetterTayug (Tayug, Pangasinan).
 * Motif: Geometric civic shield/circle uniting Tayug's Sunflower heritage (12 golden petals),
 * Caraballo foothills, and the Agno/Viray-Depalo river valley in BetterGov Civic Navy (#0032a0)
 * and Golden Yellow (#f2c91d). Original artwork — never copied or traced from any official LGU seal.
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const OUT_DIR = path.resolve(__dirname, '../assets/images/logo');
fs.mkdirSync(OUT_DIR, { recursive: true });

const NAVY = '#0032a0';
const NAVY_DARK = '#001f66';
const GOLD = '#f2c91d';
const GOLD_LIGHT = '#fde047';
const WHITE = '#ffffff';

function buildEmblemInner() {
  const petals = [];
  for (let i = 0; i < 12; i++) {
    const angle = i * 30;
    petals.push(
      `<ellipse cx="64" cy="28" rx="5.5" ry="12" fill="${i % 2 === 0 ? GOLD : GOLD_LIGHT}" transform="rotate(${angle} 64 56)"/>`
    );
  }
  return `
  <defs>
    <clipPath id="bt-circle">
      <circle cx="64" cy="64" r="58"/>
    </clipPath>
    <linearGradient id="bt-navy" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${NAVY}"/>
      <stop offset="100%" stop-color="${NAVY_DARK}"/>
    </linearGradient>
  </defs>
  <circle cx="64" cy="64" r="60" fill="url(#bt-navy)" stroke="${GOLD}" stroke-width="4"/>
  <g clip-path="url(#bt-circle)">
    <g opacity="0.96">${petals.join('')}</g>
    <circle cx="64" cy="56" r="14" fill="${NAVY}" stroke="${GOLD}" stroke-width="3"/>
    <circle cx="64" cy="56" r="6" fill="${GOLD}"/>
    <!-- Stylized Caraballo foothills -->
    <path d="M4 96 L36 68 L64 88 L94 64 L124 96 L124 126 L4 126 Z" fill="${NAVY_DARK}" opacity="0.92"/>
    <!-- Stylized Agno / Viray-Depalo river valley waves -->
    <path d="M4 98 Q34 86 64 98 T124 98 L124 110 Q94 98 64 110 T4 110 Z" fill="${GOLD}" opacity="0.92"/>
    <path d="M4 112 Q34 102 64 112 T124 112 L124 128 L4 128 Z" fill="${NAVY}" opacity="0.95"/>
  </g>
`;
}

const emblemSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128" role="img" aria-label="BetterTayug Civic Emblem">
${buildEmblemInner()}
</svg>
`;

const faviconSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="64" height="64">
${buildEmblemInner()}
</svg>
`;

function buildWordmarkSvg({ textColor, subColor }) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 88" width="380" height="88" role="img" aria-label="BetterTayug — Tayug, Pangasinan">
  <g transform="translate(4,4) scale(0.625)">
    ${buildEmblemInner()}
  </g>
  <text x="96" y="45" font-family="Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="34" font-weight="800" letter-spacing="-0.8" fill="${textColor}">Better<tspan fill="${GOLD}">Tayug</tspan></text>
  <text x="98" y="68" font-family="Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="13" font-weight="600" letter-spacing="1.4" fill="${subColor}">TAYUG, PANGASINAN · CIVIC PORTAL</text>
</svg>
`;
}

// Pure-Node PNG encoder for multi-resolution favicon.ico (16x16, 32x32, 48x48)
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function renderEmblemPng(size) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  const cx = (size - 1) / 2;
  const cy = (size - 1) / 2;
  const rOuter = size * 0.48;
  const rInner = size * 0.42;
  const rSun = size * 0.16;

  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0;
    for (let x = 0; x < size; x++) {
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.hypot(dx, dy);
      const px = rowStart + 1 + x * 4;

      if (dist > rOuter) {
        raw[px] = 0; raw[px + 1] = 0; raw[px + 2] = 0; raw[px + 3] = 0;
        continue;
      }
      if (dist > rInner) {
        // Golden border (#f2c91d)
        raw[px] = 0xf2; raw[px + 1] = 0xc9; raw[px + 2] = 0x1d; raw[px + 3] = 255;
        continue;
      }
      // Inside circle: sun/sunflower center + river wave at bottom
      const ny = y / size;
      const wave = 0.72 + 0.04 * Math.sin((x / size) * Math.PI * 2);
      const dySun = y - size * 0.44;
      const distSun = Math.hypot(dx, dySun);
      const angle = Math.atan2(dySun, dx);
      const petalRadius = rSun + size * 0.11 * Math.abs(Math.cos(angle * 6));

      if (ny > wave && ny < wave + 0.11) {
        // Golden river ribbon
        raw[px] = 0xf2; raw[px + 1] = 0xc9; raw[px + 2] = 0x1d; raw[px + 3] = 255;
      } else if (distSun < rSun * 0.45) {
        raw[px] = 0xf2; raw[px + 1] = 0xc9; raw[px + 2] = 0x1d; raw[px + 3] = 255;
      } else if (distSun < rSun * 0.85) {
        raw[px] = 0x00; raw[px + 1] = 0x32; raw[px + 2] = 0xa0; raw[px + 3] = 255;
      } else if (distSun < petalRadius && ny <= wave) {
        raw[px] = 0xf2; raw[px + 1] = 0xc9; raw[px + 2] = 0x1d; raw[px + 3] = 255;
      } else {
        // Civic Navy (#0032a0)
        raw[px] = 0x00; raw[px + 1] = 0x32; raw[px + 2] = 0xa0; raw[px + 3] = 255;
      }
    }
  }

  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    sig,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0))
  ]);
}

function buildMultiResIco(sizes) {
  const pngs = sizes.map((s) => ({ size: s, data: renderEmblemPng(s) }));
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2); // ICO
  header.writeUInt16LE(pngs.length, 4);

  let offset = 6 + 16 * pngs.length;
  const dirEntries = pngs.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry[0] = size === 256 ? 0 : size;
    entry[1] = size === 256 ? 0 : size;
    entry[2] = 0;
    entry[3] = 0;
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });

  return Buffer.concat([header, ...dirEntries, ...pngs.map((p) => p.data)]);
}

fs.writeFileSync(path.join(OUT_DIR, 'bettertayug-emblem.svg'), emblemSvg);
fs.writeFileSync(path.join(OUT_DIR, 'favicon.svg'), faviconSvg);
fs.writeFileSync(
  path.join(OUT_DIR, 'bettertayug-logo.svg'),
  buildWordmarkSvg({ textColor: NAVY, subColor: '#475569' })
);
fs.writeFileSync(
  path.join(OUT_DIR, 'bettertayug-logo-dark.svg'),
  buildWordmarkSvg({ textColor: WHITE, subColor: '#cbd5e1' })
);
fs.writeFileSync(path.join(OUT_DIR, 'favicon.ico'), buildMultiResIco([16, 32, 48]));

console.log('✅ Generated BetterTayug geometric emblem, wordmarks, favicon.svg, and multi-res favicon.ico (16/32/48)');
