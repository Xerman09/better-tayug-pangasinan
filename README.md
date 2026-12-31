# BetterTayug — Tayug, Pangasinan Civic Portal

**Live Portal:** [https://bettertayug.org](https://bettertayug.org)  
**Municipality:** Municipality of Tayug, Province of Pangasinan, Ilocos Region (Region I)  
**PSGC Code:** `0105543000` · **ZIP Code:** `2445` · **Congressional District:** 6th District of Pangasinan  
**Cost to the people of Tayug, Pangasinan:** `₱0` (100% open-source, volunteer-maintained civic initiative)

---

## Overview

**BetterTayug** is a fast, static, offline-ready civic portal built for **Tayugenians** and visitors of **Tayug, Pangasinan**. It consolidates verified municipal demographics, frontline citizen service guides, public finance and COA/DPWH transparency records, an interactive 21-barangay Voronoi SVG map, a geospatial POI directory, live local weather and FX rates, 2025–2028 elected leadership, and verified emergency & utility hotlines into a single accessible homepage.

### Verified Municipal Snapshot
- **Population (PSA 2024 POPCEN):** `45,476` (`45,241` in PSA 2020 CPH; `13,055` households)
- **Component Barangays:** `21` (`Barangay A`, `Barangay B`, `Barangay C`, `Barangay D` in Poblacion + 17 component barangays)
- **Land Area:** `51.24 km²` (`887.5 / km²` density)
- **Income Classification:** `1st Municipal Income Class` (RA 11964 / DOF DO 074-2024, issued November 5, 2024; effective January 1, 2025)
- **Registered Voters (COMELEC May 12, 2025):** `31,945`
- **CY 2026 Approved Annual Budget & AIP:** `₱288,289,162.00` (Pangasinan SP Res. No. 586-2026)
- **Verified Geospatial POIs:** `40` verified municipal offices, hospitals, churches, DepEd schools, landmarks, and all 21 barangay centers (100% within Tayug's OSM relation `13156639` bounding box)

---

## Data Integrity & Security

- **Zero Synthetic Data (`AGENTS.md` #4):** Every statistic, official, hotline, DPWH contract ID, and coordinate is verified from primary public records (PSA, COMELEC, DOF/BLGF, COA, Sangguniang Panlalawigan of Pangasinan, DPWH, DepEd, PANELCO III, and OpenStreetMap).
- **Hardened Static Security:** Deployed with strict Content Security Policy (zero `'unsafe-inline'` in `script-src`), HSTS, COOP, `X-Frame-Options: DENY`, safe `textContent` rendering, passive Web Crypto SHA-256 anti-bot shield, and offline PWA support (`sw.js` + `offline.html`).

## Local Verification Commands

```bash
npm run verify      # Run automated PR quality, security, and disambiguation gate
npm run sync-news   # Sync and sanitize Tayug RSS news headlines
npm run sync-seo    # Verify and sync canonical domain https://bettertayug.org
```
