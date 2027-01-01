'use strict';

/**
 * BetterTayug Transparency Dashboard
 * Tabs: CY 2026 Budget & BLGF/COA CY 2024 | DPWH Pangasinan 3rd DEO (Guardrail G1) | COA Annual Audit Reports
 */
(function initTransparencyDashboard() {
  // Guardrail G1: Strictly verified DPWH Pangasinan 3rd DEO contracts explicitly naming Tayug, Pangasinan
  const VERIFIED_DPWH_CONTRACTS = [
    {
      id: '27AI0127',
      title: 'Road Rehabilitation — Brgy. Santo Domingo, Brgy. Evangelista–Brgy. Toketec, Brgy. Trenchera–Barangay A (Pob.), and Barangay C (Pob.)–Brgy. Amistad',
      office: 'DPWH Pangasinan 3rd DEO',
      barangays: 'Santo Domingo, Evangelista, Toketec, Trenchera, Barangay A (Pob.), Barangay C (Pob.), Amistad',
      source: 'dpwh.gov.ph (27ai0127_pbd_road_rehab_tayug.pdf)',
      sourceUrl: 'https://www.dpwh.gov.ph/dpwh/business/procurement/cw/advertisement',
      segments: [
        { label: 'Brgy. Santo Domingo', lat: 15.99172, lon: 120.73929 },
        { label: 'Brgy. Evangelista – Brgy. Toketec', lat: 16.00446, lon: 120.75097 },
        { label: 'Brgy. Trenchera – Barangay A (Pob.)', lat: 16.02738, lon: 120.75273 },
        { label: 'Barangay C (Pob.) – Brgy. Amistad', lat: 16.02733, lon: 120.73495 }
      ]
    }
  ];

  let dpwhMap = null;
  let markers = [];

  function initDpwhMap() {
    const mapEl = document.getElementById('dpwh-leaflet-map');
    if (!mapEl || typeof L === 'undefined') return;
    if (dpwhMap) {
      setTimeout(() => dpwhMap.invalidateSize(), 120);
      return;
    }

    dpwhMap = L.map(mapEl, { scrollWheelZoom: false }).setView([16.016, 120.745], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(dpwhMap);

    VERIFIED_DPWH_CONTRACTS.forEach((c) => {
      c.segments.forEach((seg) => {
        const marker = L.circleMarker([seg.lat, seg.lon], {
          radius: 8,
          color: '#0032a0',
          weight: 2,
          fillColor: '#f2c91d',
          fillOpacity: 0.92
        }).addTo(dpwhMap);

        const popupNode = document.createElement('div');
        const strong = document.createElement('strong');
        strong.textContent = `DPWH ${c.id}`;
        const br = document.createElement('br');
        const span = document.createElement('span');
        span.textContent = `${seg.label}, Tayug, Pangasinan`;
        popupNode.appendChild(strong);
        popupNode.appendChild(br);
        popupNode.appendChild(span);

        marker.bindPopup(popupNode);
        markers.push({ id: c.id, seg, marker });
      });
    });

    setTimeout(() => dpwhMap.invalidateSize(), 150);
  }

  function renderContractList() {
    const listEl = document.getElementById('dpwh-contract-list');
    if (!listEl) return;
    listEl.textContent = '';

    VERIFIED_DPWH_CONTRACTS.forEach((c) => {
      const card = document.createElement('article');
      card.className = 'civic-card';
      card.style.cursor = 'pointer';

      const pill = document.createElement('span');
      pill.className = 'term-pill';
      pill.style.alignSelf = 'flex-start';
      pill.textContent = `Contract ID: ${c.id}`;

      const h3 = document.createElement('h3');
      h3.textContent = c.title;

      const meta = document.createElement('p');
      meta.textContent = `${c.office} · Covered Barangays: ${c.barangays}`;

      const src = document.createElement('p');
      src.style.fontSize = '0.8rem';
      src.textContent = `Source: ${c.source}`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-outline';
      btn.style.alignSelf = 'flex-start';
      btn.style.padding = '0.4rem 0.75rem';
      btn.style.fontSize = '0.82rem';
      btn.textContent = window.betterTayugI18n
        ? window.betterTayugI18n.t('transparency.focusMap', 'Focus on Map')
        : 'Focus on Map';
      btn.addEventListener('click', () => {
        initDpwhMap();
        if (dpwhMap && markers.length > 0) {
          const group = L.featureGroup(markers.map((m) => m.marker));
          dpwhMap.fitBounds(group.getBounds().pad(0.25));
          markers[0].marker.openPopup();
        }
      });

      card.appendChild(pill);
      card.appendChild(h3);
      card.appendChild(meta);
      card.appendChild(src);
      card.appendChild(btn);
      listEl.appendChild(card);
    });
  }

  function setup() {
    renderContractList();
    document.addEventListener('tayug:langchange', renderContractList);

    const tabs = document.querySelectorAll('.transparency-tab-btn');
    const panels = document.querySelectorAll('.transparency-tab-panel');
    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-tab');
        tabs.forEach((t) => {
          const active = t === btn;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        panels.forEach((p) => {
          p.hidden = p.id !== targetId;
        });
        if (targetId === 'tab-dpwh') {
          initDpwhMap();
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();
