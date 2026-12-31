'use strict';

/**
 * Unified Weather & Municipal Locator Card for Tayug, Pangasinan (ZIP 2445)
 */
(function initWeatherMap() {
  const TAYUG_CENTER = [16.0269, 120.745];
  const TAYUG_BOUNDS = [
    [15.9631343, 120.7034048],
    [16.059176, 120.7807302]
  ];

  const WMO_LABELS = {
    0: 'Clear Sky',
    1: 'Mainly Clear',
    2: 'Partly Cloudy',
    3: 'Overcast',
    45: 'Foggy',
    51: 'Light Drizzle',
    53: 'Drizzle',
    61: 'Light Rain',
    63: 'Moderate Rain',
    65: 'Heavy Rain',
    80: 'Rain Showers',
    81: 'Moderate Showers',
    95: 'Thunderstorm'
  };

  function applyWeather(cur) {
    if (!cur) return;
    const tempEl = document.getElementById('wm-temp');
    const condEl = document.getElementById('wm-cond');
    const humEl = document.getElementById('wm-humidity');
    const windEl = document.getElementById('wm-wind');
    if (tempEl) tempEl.textContent = `${Math.round(cur.temperature_2m)}°C`;
    if (condEl) condEl.textContent = WMO_LABELS[cur.weather_code] || 'Fair Weather';
    if (humEl && cur.relative_humidity_2m != null) humEl.textContent = `${cur.relative_humidity_2m}%`;
    if (windEl && cur.wind_speed_10m != null) windEl.textContent = `${cur.wind_speed_10m} km/h`;
  }

  function setup() {
    if (window.__tayugWeather) applyWeather(window.__tayugWeather);
    document.addEventListener('tayug:weather', (e) => applyWeather(e.detail));

    const mapEl = document.getElementById('weather-locator-map');
    if (!mapEl || typeof L === 'undefined') return;

    const map = L.map(mapEl, { scrollWheelZoom: false }).setView(TAYUG_CENTER, 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    L.rectangle(TAYUG_BOUNDS, {
      color: '#0032a0',
      weight: 1.5,
      dashArray: '6 4',
      fillOpacity: 0.04
    }).addTo(map);

    const marker = L.marker(TAYUG_CENTER).addTo(map);
    const pop = document.createElement('div');
    const strong = document.createElement('strong');
    strong.textContent = 'Tayug Municipal Hall';
    const br = document.createElement('br');
    const span = document.createElement('span');
    span.textContent = 'Barangay D (Pob.), Tayug, Pangasinan 2445';
    pop.appendChild(strong);
    pop.appendChild(br);
    pop.appendChild(span);
    marker.bindPopup(pop);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();
