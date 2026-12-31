'use strict';

/**
 * BetterTayug Accessibility Toolbar & Volunteer Welcome Popup Handler
 */
(function initAccessibilityBar() {
  function setup() {
    const bar = document.createElement('div');
    bar.className = 'a11y-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Accessibility Controls');

    const btnFont = document.createElement('button');
    btnFont.type = 'button';
    btnFont.className = 'a11y-btn';
    btnFont.textContent = 'A+';
    btnFont.title = 'Toggle larger text';
    btnFont.addEventListener('click', () => {
      document.body.classList.toggle('font-large');
    });

    const btnContrast = document.createElement('button');
    btnContrast.type = 'button';
    btnContrast.className = 'a11y-btn';
    btnContrast.textContent = 'Contrast';
    btnContrast.title = 'Toggle high contrast mode';
    btnContrast.addEventListener('click', () => {
      document.body.classList.toggle('high-contrast');
    });

    const btnReset = document.createElement('button');
    btnReset.type = 'button';
    btnReset.className = 'a11y-btn';
    btnReset.textContent = 'Reset';
    btnReset.title = 'Reset display settings';
    btnReset.addEventListener('click', () => {
      document.body.classList.remove('font-large', 'high-contrast');
    });

    bar.appendChild(btnFont);
    bar.appendChild(btnContrast);
    bar.appendChild(btnReset);
    document.body.appendChild(bar);

    // Optional Volunteer Info Overlay controls
    const volOverlay = document.getElementById('vol-popup-overlay');
    const volOpen = document.getElementById('open-vol-popup');
    const volClose = document.getElementById('close-vol-popup');
    if (volOverlay && volOpen && volClose) {
      volOpen.addEventListener('click', () => {
        volOverlay.hidden = false;
      });
      volClose.addEventListener('click', () => {
        volOverlay.hidden = true;
      });
      volOverlay.addEventListener('click', (e) => {
        if (e.target === volOverlay) volOverlay.hidden = true;
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();
