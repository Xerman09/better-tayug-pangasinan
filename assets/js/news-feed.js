'use strict';

/**
 * Renders sanitized Tayug news headlines from data/news-headlines.json strictly via textContent.
 */
(function initNewsFeed() {
  async function loadNews() {
    const listEl = document.getElementById('tayug-news-list');
    if (!listEl) return;

    try {
      const res = await fetch('/data/news-headlines.json');
      if (!res.ok) return;
      const data = await res.json();
      const items = Array.isArray(data.headlines) ? data.headlines : [];

      listEl.textContent = '';
      if (items.length === 0) {
        const p = document.createElement('p');
        p.style.color = 'var(--bt-muted)';
        p.textContent = 'No recent RSS headlines cached. Check official Provincial Government of Pangasinan advisories for live municipal updates.';
        listEl.appendChild(p);
        return;
      }

      items.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'civic-card';

        const meta = document.createElement('span');
        meta.className = 'term-pill';
        meta.style.alignSelf = 'flex-start';
        const dateStr = item.publishedAt
          ? new Date(item.publishedAt).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })
          : '';
        meta.textContent = dateStr ? `${item.source} · ${dateStr}` : item.source;

        const h3 = document.createElement('h3');
        h3.style.fontSize = '0.98rem';
        h3.textContent = item.title;

        const link = document.createElement('a');
        link.href = item.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.style.fontSize = '0.84rem';
        link.style.fontWeight = '700';
        link.textContent = 'Read Article ↗';

        card.appendChild(meta);
        card.appendChild(h3);
        card.appendChild(link);
        listEl.appendChild(card);
      });
    } catch (_) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadNews);
  } else {
    loadNews();
  }
})();
