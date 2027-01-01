'use strict';

/**
 * Interactive 21-Barangay Voronoi SVG Explorer for Tayug, Pangasinan
 * Loads data/tayug-barangays-map.json and renders strictly via DOM/textContent.
 */
(function initBarangayExplorer() {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  let barangays = [];
  let activeSlug = 'barangay-d';

  function formatNum(n) {
    return Number(n || 0).toLocaleString('en-US');
  }

  function updateDetailPanel(brgy) {
    if (!brgy) return;
    activeSlug = brgy.slug;

    const nameEl = document.getElementById('brgy-detail-name');
    const metaEl = document.getElementById('brgy-detail-meta');
    const pop24El = document.getElementById('brgy-detail-pop24');
    const pop20El = document.getElementById('brgy-detail-pop20');
    const votersEl = document.getElementById('brgy-detail-voters');
    const areaEl = document.getElementById('brgy-detail-area');
    const dirEl = document.getElementById('brgy-detail-directions');
    const selectEl = document.getElementById('brgy-quick-select');

    const clsKey = brgy.classification === 'Urban' ? 'barangays.urban' : 'barangays.rural';
    const clsText = window.betterTayugI18n
      ? window.betterTayugI18n.t(clsKey, `${brgy.classification} Barangay`)
      : `${brgy.classification} Barangay`;

    if (nameEl) nameEl.textContent = brgy.name;
    if (metaEl) metaEl.textContent = `PSGC ${brgy.psgc} · ${clsText} · ZIP 2445`;
    if (pop24El) pop24El.textContent = formatNum(brgy.pop2024);
    if (pop20El) pop20El.textContent = formatNum(brgy.pop2020);
    if (votersEl) votersEl.textContent = formatNum(brgy.voters2025);
    if (areaEl) areaEl.textContent = `${brgy.areaKm2} km²`;
    if (dirEl && brgy.directionsUrl) {
      dirEl.href = brgy.directionsUrl;
    }
    if (selectEl && selectEl.value !== brgy.slug) {
      selectEl.value = brgy.slug;
    }

    document.querySelectorAll('.brgy-poly').forEach((p) => {
      p.classList.toggle('active', p.getAttribute('data-slug') === brgy.slug);
    });
    document.querySelectorAll('.brgy-label').forEach((lbl) => {
      lbl.classList.toggle('active', lbl.getAttribute('data-slug') === brgy.slug);
    });
  }

  document.addEventListener('tayug:langchange', () => {
    const current = barangays.find((b) => b.slug === activeSlug);
    if (current) updateDetailPanel(current);
  });

  window.selectTayugBarangay = function selectTayugBarangay(slug) {
    const found = barangays.find((b) => b.slug === slug);
    if (found) updateDetailPanel(found);
  };

  async function loadMap() {
    const svgWrap = document.getElementById('barangay-svg-container');
    const selectEl = document.getElementById('brgy-quick-select');
    if (!svgWrap) return;

    try {
      const res = await fetch('/data/tayug-barangays-map.json');
      if (!res.ok) return;
      const data = await res.json();
      barangays = Array.isArray(data.barangays) ? data.barangays : [];

      const svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('viewBox', data.viewBox || '0 0 600 660');
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', 'Interactive 21-Barangay Voronoi Map of Tayug, Pangasinan');

      if (data.boundaryPath) {
        const outline = document.createElementNS(SVG_NS, 'path');
        outline.setAttribute('d', data.boundaryPath);
        outline.setAttribute('fill', '#f1f5f9');
        outline.setAttribute('stroke', '#0032a0');
        outline.setAttribute('stroke-width', '2.5');
        svg.appendChild(outline);
      }

      if (selectEl) {
        selectEl.textContent = '';
        barangays.forEach((b) => {
          const opt = document.createElement('option');
          opt.value = b.slug;
          opt.textContent = `${b.name} (${formatNum(b.pop2024)} pop.)`;
          selectEl.appendChild(opt);
        });
        selectEl.addEventListener('change', () => {
          window.selectTayugBarangay(selectEl.value);
        });
      }

      barangays.forEach((b) => {
        const poly = document.createElementNS(SVG_NS, 'path');
        poly.setAttribute('d', b.svgPath);
        poly.setAttribute('class', 'brgy-poly');
        poly.setAttribute('data-slug', b.slug);
        poly.setAttribute('tabindex', '0');
        poly.setAttribute('role', 'button');
        poly.setAttribute('aria-label', `${b.name}: ${formatNum(b.pop2024)} residents`);

        const title = document.createElementNS(SVG_NS, 'title');
        title.textContent = `${b.name} — Pop 2024: ${formatNum(b.pop2024)} | Voters 2025: ${formatNum(b.voters2025)}`;
        poly.appendChild(title);

        poly.addEventListener('click', () => updateDetailPanel(b));
        poly.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            updateDetailPanel(b);
          }
        });
        svg.appendChild(poly);
      });

      barangays.forEach((b) => {
        const lbl = document.createElementNS(SVG_NS, 'text');
        lbl.setAttribute('x', String(b.labelX));
        lbl.setAttribute('y', String(b.labelY));
        lbl.setAttribute('class', 'brgy-label');
        lbl.setAttribute('data-slug', b.slug);
        lbl.textContent = b.name.replace(' (Pob.)', '').replace('Barangay ', 'Brgy ');
        svg.appendChild(lbl);
      });

      svgWrap.textContent = '';
      svgWrap.appendChild(svg);

      const initial = barangays.find((b) => b.slug === activeSlug) || barangays[0];
      updateDetailPanel(initial);
    } catch (_) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadMap);
  } else {
    loadMap();
  }
})();
