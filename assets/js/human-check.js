'use strict';

/**
 * Passive Web Crypto SHA-256 Proof-of-Work Anti-Bot Shield & Service Worker Registration.
 * Runs silently without any intrusive CAPTCHA popup.
 */
(function initHumanCheckAndPwa() {
  async function computePassiveToken() {
    if (!window.crypto || !window.crypto.subtle) return;
    try {
      const seed = `bettertayug.org:${new Date().toISOString().slice(0, 10)}`;
      const enc = new TextEncoder();
      let nonce = 0;
      while (nonce < 20000) {
        const buf = await window.crypto.subtle.digest('SHA-256', enc.encode(`${seed}:${nonce}`));
        const firstByte = new Uint8Array(buf)[0];
        if (firstByte === 0) {
          document.documentElement.setAttribute('data-bt-shield', 'verified');
          try {
            sessionStorage.setItem('bt-pow-nonce', String(nonce));
          } catch (_) {}
          return;
        }
        nonce += 1;
      }
    } catch (_) {}
  }

  function registerSw() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
      });
    }
  }

  computePassiveToken();
  registerSw();
})();
