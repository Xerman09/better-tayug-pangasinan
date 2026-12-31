'use strict';

/**
 * Real-Time Info Bar for Tayug, Pangasinan
 * Live Open-Meteo weather (16.0269° N, 120.7450° E), live FX (open.er-api.com), and PHT clock.
 */
(function initInfoBar() {
  const TAYUG_LAT = 16.0269;
  const TAYUG_LON = 120.7450;

  const WMO_LABELS = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Rime fog',
    51: 'Light drizzle',
    53: 'Drizzle',
    55: 'Heavy drizzle',
    61: 'Light rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    80: 'Rain showers',
    81: 'Moderate showers',
    82: 'Heavy showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm w/ hail'
  };

  function updateClock() {
    const el = document.getElementById('info-pht-clock');
    if (!el) return;
    try {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('en-PH', {
        timeZone: 'Asia/Manila',
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }).format(now);
      el.textContent = formatted + ' PHT';
    } catch (_) {
      el.textContent = new Date().toLocaleTimeString();
    }
  }

  async function loadWeather() {
    const tempEl = document.getElementById('info-weather-temp');
    const condEl = document.getElementById('info-weather-cond');
    if (!tempEl && !condEl) return;
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${TAYUG_LAT}&longitude=${TAYUG_LON}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FManila`;
      const res = await fetch(url);
      if (!res.ok) return;
      const data = await res.json();
      const cur = data && data.current;
      if (!cur) return;
      if (tempEl) tempEl.textContent = `${Math.round(cur.temperature_2m)}°C`;
      if (condEl) condEl.textContent = WMO_LABELS[cur.weather_code] || 'Fair';
      window.__tayugWeather = cur;
      document.dispatchEvent(new CustomEvent('tayug:weather', { detail: cur }));
    } catch (_) {
      if (tempEl) tempEl.textContent = '—';
    }
  }

  async function loadFx() {
    const fxEl = document.getElementById('info-fx-rates');
    if (!fxEl) return;
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/PHP');
      if (!res.ok) return;
      const data = await res.json();
      if (!data || !data.rates || !data.rates.USD || !data.rates.EUR) return;
      const phpPerUsd = (1 / data.rates.USD).toFixed(2);
      const phpPerEur = (1 / data.rates.EUR).toFixed(2);
      fxEl.textContent = `USD ₱${phpPerUsd} · EUR ₱${phpPerEur}`;
    } catch (_) {
      fxEl.textContent = 'FX unavailable';
    }
  }

  function setup() {
    updateClock();
    setInterval(updateClock, 1000);
    loadWeather();
    loadFx();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();
