'use strict';

/**
 * Critical-Only Advisory Banner for BetterTayug.
 * Stays hidden unless data/advisories.json contains an active item with critical === true.
 * Renders strictly via textContent (never unsafe innerHTML).
 */
(function initAdvisoryBanner() {
  async function loadAdvisories() {
    const host = document.getElementById('advisory-banner');
    if (!host) return;

    try {
      const res = await fetch('/data/advisories.json', { cache: 'no-store' });
      if (!res.ok) return;
      const items = await res.json();
      if (!Array.isArray(items) || items.length === 0) {
        host.hidden = true;
        return;
      }

      const critical = items.find((item) => item && item.critical === true && item.message);
      if (!critical) {
        host.hidden = true;
        return;
      }

      host.textContent = '';
      const inner = document.createElement('div');
      inner.className = 'container advisory-banner-inner';

      const badge = document.createElement('span');
      badge.className = 'advisory-badge';
      badge.textContent = critical.source ? String(critical.source) : 'CRITICAL ADVISORY';

      const msg = document.createElement('p');
      msg.className = 'advisory-message';
      msg.textContent = String(critical.message);

      inner.appendChild(badge);
      inner.appendChild(msg);

      if (critical.url && /^https?:\/\//i.test(critical.url)) {
        const link = document.createElement('a');
        link.className = 'advisory-link';
        link.href = critical.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Read Bulletin →';
        inner.appendChild(link);
      }

      host.appendChild(inner);
      host.hidden = false;
    } catch (_) {
      host.hidden = true;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadAdvisories);
  } else {
    loadAdvisories();
  }
})();
