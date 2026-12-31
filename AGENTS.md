# AGENTS.md — BetterTayug Civic Portal Engineering & Data Standards

**Target Municipality:** Municipality of Tayug, Province of Pangasinan (Ilocos Region, `PH-PAN`, PSGC `0105543000`, ZIP `2445`)  
**Live Canonical Domain:** `bettertayug.org`

---

## Core Rules

1. **Static, Fast & Accessible:** Pure HTML/CSS/JS with zero heavy build toolchains required, clean URLs (`vercel.json`), mobile-first responsiveness (`375px` to `1280px+`), and offline PWA support (`sw.js` + `offline.html`).
2. **Security by Default:**
   - Never add `'unsafe-inline'` to `script-src` in `vercel.json`.
   - Every `<a target="_blank">` must include `rel="noopener noreferrer"`.
   - Always render dynamic JSON, RSS, or user-provided strings via `textContent` (never unsafe `innerHTML`).
   - Keep passive Web Crypto SHA-256 PoW anti-bot shield (`assets/js/human-check.js`) active.
3. **Original Civic Branding Only:** Never copy, trace, or hotlink the official LGU seal. Regenerate geometric emblems via `scripts/generate_tayug_logo.js`.
4. **Zero Synthetic Data (Mandatory):**
   - Publish **only** real, verified public data from authoritative primary sources (PSA 2024 POPCEN & 2020 CPH, COMELEC May 12, 2025, DOF DO 074-2024 / BLGF, COA, Sangguniang Panlalawigan of Pangasinan, DPWH Pangasinan 3rd DEO, DepEd SDO Pangasinan II, Diocese of Urdaneta, PANELCO III, Metro Tayug Water District, and OpenStreetMap).
   - Never fabricate statistics, DPWH contract IDs, phone numbers, emails, historical mayor terms, or portraits.

---

## 8 Mandatory Verification Guardrails (G1–G8)

- **G1 — Strict DPWH Contract Verification:** Only include real DPWH Pangasinan 3rd DEO Contract IDs explicitly naming **Tayug, Pangasinan** and its exact barangays (e.g., `27AI0127`).
- **G2 — DOF DO 074-2024 Dates:** Always write **issued November 5, 2024; effective January 1, 2025** (under RA 11964).
- **G3 — Exact Barangay & Bounding-Box Check:** Use exact Poblacion barangays (`Barangay A (Pob.)`, `Barangay B (Pob.)`, `Barangay C (Pob.)`, `Barangay D (Pob.)`) — never generic `"Brgy. Poblacion"`. 100% of GIS POI coordinates must fall within Tayug OSM Relation `13156639` bbox (`15.9631343–16.0591760 N`, `120.7034048–120.7807302 E`).
- **G4 — Exact Historical Mayor Service Years:** Only include verified official service years from COMELEC / LGU records.
- **G5 — Verified Landmarks & Zero Orphaned Assets:** Only include publicly verifiable landmarks (e.g., Tayug Sunflower Eco-Park in Brgy. C. Lichauco, St. Patrick of Ireland Parish Church in Barangay A (Pob.), Tayug Municipal Hall in Barangay D (Pob.)). Remove unused images immediately.
- **G6 — Accurate Disambiguation Blocklist:** Block non-Tayug template tokens without blocking legitimate local utilities (`(075)`, `PANELCO III`, `Eastern Pangasinan`, `(075) 572-4339`, `Metro Tayug Water District`).
- **G7 — Single Source of Truth Domain:** `bettertayug.org` must match across `CNAME`, `index.html`, `robots.txt`, `sitemap.xml`, `package.json`, `README.md`, `AGENTS.md`, `scripts/verify-pr-gate.js`, and `scripts/sync-tayug-news.js`.
- **G8 — News RSS Hygiene & Exact Barangay Math:** Sanitize upstream RSS headlines and verify all 21 barangays sum strictly to `pop2020 = 45,241`, `pop2024 = 45,476`, and `voters2025 = 31,945`.
