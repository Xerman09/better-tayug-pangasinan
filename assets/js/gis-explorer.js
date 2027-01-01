'use strict';

/**
 * Municipal Geospatial Directory (GIS Explorer) for Tayug, Pangasinan
 * Loads data/tayug-gis.json, filters by category, plots Leaflet markers, and renders strictly via textContent.
 */
(function initGisExplorer() {
  let gisMap = null;
  let markerLayer = null;
  let allPois = [];
  let activeCat = 'All';

  const CAT_COLORS = {
    Government: '#0032a0',
    Emergency: '#dc2626',
    Health: '#15803d',
    Landmarks: '#d97706',
    Schools: '#7c3aed',
    'Barangay Halls': '#0284c7'
  };

  function tr(key, fallback) {
    return window.betterTayugI18n ? window.betterTayugI18n.t(key, fallback) : fallback;
  }

  function renderFilters() {
    const filterBar = document.getElementById('gis-category-filters');
    if (!filterBar) return;
    const categories = ['All', 'Government', 'Emergency', 'Health', 'Landmarks', 'Schools', 'Barangay Halls'];
    filterBar.textContent = '';
    categories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tab-btn' + (cat === activeCat ? ' active' : '');
      btn.textContent = tr(`gis.cat.${cat}`, cat);
      btn.addEventListener('click', () => {
        activeCat = cat;
        renderFilters();
        render();
      });
      filterBar.appendChild(btn);
    });
  }

  function render() {
    const listEl = document.getElementById('gis-poi-list');
    const countEl = document.getElementById('gis-poi-count');
    if (!listEl) return;

    const filtered = activeCat === 'All' ? allPois : allPois.filter((p) => p.category === activeCat);
    if (countEl) countEl.textContent = `${filtered.length} ${tr('gis.countSuffix', 'verified locations')}`;

    listEl.textContent = '';
    if (markerLayer) markerLayer.clearLayers();

    filtered.forEach((poi) => {
      let marker = null;
      if (gisMap && markerLayer && typeof L !== 'undefined') {
        marker = L.circleMarker([poi.lat, poi.lon], {
          radius: 7,
          color: '#ffffff',
          weight: 2,
          fillColor: CAT_COLORS[poi.category] || '#0032a0',
          fillOpacity: 0.92
        }).addTo(markerLayer);

        const pop = document.createElement('div');
        const strong = document.createElement('strong');
        strong.textContent = poi.name;
        const br = document.createElement('br');
        const span = document.createElement('span');
        span.textContent = poi.address;
        pop.appendChild(strong);
        pop.appendChild(br);
        pop.appendChild(span);
        marker.bindPopup(pop);
      }

      const item = document.createElement('button');
      item.type = 'button';
      item.style.cssText = 'text-align:left;background:#fff;border:1px solid var(--bt-border);border-radius:10px;padding:0.75rem 0.9rem;cursor:pointer;display:flex;flex-direction:column;gap:0.2rem;width:100%;';

      const title = document.createElement('span');
      title.style.fontWeight = '700';
      title.style.color = 'var(--bt-text)';
      title.style.fontSize = '0.9rem';
      title.textContent = poi.name;

      const sub = document.createElement('span');
      sub.style.fontSize = '0.78rem';
      sub.style.color = 'var(--bt-muted)';
      sub.textContent = `${tr(`gis.cat.${poi.category}`, poi.category)} · ${poi.barangay}`;

      item.appendChild(title);
      item.appendChild(sub);
      item.addEventListener('click', () => {
        if (gisMap && marker) {
          gisMap.setView([poi.lat, poi.lon], 16, { animate: true });
          marker.openPopup();
        }
      });
      listEl.appendChild(item);
    });
  }

  async function setup() {
    const mapEl = document.getElementById('gis-leaflet-map');
    if (!mapEl) return;

    try {
      const res = await fetch('/data/tayug-gis.json');
      if (!res.ok) return;
      const data = await res.json();
      allPois = Array.isArray(data.pois) ? data.pois : [];

      if (typeof L !== 'undefined') {
        gisMap = L.map(mapEl, { scrollWheelZoom: false }).setView(data.center || [16.0269, 120.745], 13);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 18,
          attribution: '&copy; OpenStreetMap contributors'
        }).addTo(gisMap);
        markerLayer = L.layerGroup().addTo(gisMap);
      }

      renderFilters();
      render();

      document.addEventListener('tayug:langchange', () => {
        renderFilters();
        render();
      });
    } catch (_) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();
