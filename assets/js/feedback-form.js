'use strict';

/**
 * BetterTayug Highlight-to-Report & Citizen Feedback Intake
 * Highlights any text on the page to report an inaccuracy directly to volunteer@bettertayug.org.
 */
(function initHighlightFeedback() {
  const VOLUNTEER_EMAIL = 'volunteer@bettertayug.org';

  function setup() {
    const popover = document.createElement('button');
    popover.type = 'button';
    popover.id = 'highlight-report-popover';
    popover.className = 'highlight-popover';
    popover.hidden = true;
    popover.textContent = 'Report Inaccuracy';
    document.body.appendChild(popover);

    let selectedExcerpt = '';

    function hide() {
      popover.hidden = true;
      selectedExcerpt = '';
    }

    document.addEventListener('mouseup', () => {
      const sel = window.getSelection ? window.getSelection() : null;
      const text = sel ? sel.toString().trim() : '';
      if (!text || text.length < 6 || text.length > 400) {
        hide();
        return;
      }
      try {
        const rect = sel.getRangeAt(0).getBoundingClientRect();
        if (!rect || (rect.width === 0 && rect.height === 0)) {
          hide();
          return;
        }
        selectedExcerpt = text;
        popover.style.top = `${Math.max(8, window.scrollY + rect.top - 42)}px`;
        popover.style.left = `${Math.max(8, Math.min(window.innerWidth - 170, window.scrollX + rect.left))}px`;
        popover.hidden = false;
      } catch (_) {
        hide();
      }
    });

    popover.addEventListener('click', () => {
      if (!selectedExcerpt) return;
      const subject = encodeURIComponent('[BetterTayug] Data Correction / Feedback');
      const body = encodeURIComponent(
        `Page: ${window.location.href}\n\nHighlighted text:\n"${selectedExcerpt}"\n\nSuggested correction & primary source link:\n`
      );
      window.location.href = `mailto:${VOLUNTEER_EMAIL}?subject=${subject}&body=${body}`;
      hide();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') hide();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();
