'use strict';

/**
 * BetterTayug Language Switcher: English (EN), Filipino (FIL), Ilocano (ILO)
 */
(function initTranslations() {
  const DICT = {
    en: {
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.transparency': 'Transparency',
      'nav.barangays': 'Barangays',
      'nav.gis': 'GIS Map',
      'nav.leadership': 'Leadership',
      'nav.hotlines': 'Hotlines',
      'hero.pill': '1st-Class Municipality · Eastern Pangasinan · ZIP 2445',
      'hero.title': 'Welcome to Tayug, Pangasinan',
      'hero.subtitle': 'Eastern Pangasinan’s historic commercial hub near the Caraballo foothills and home of the Tayug Sunflower Eco-Park. Access verified public services, 21-barangay data, COA/DPWH transparency, and 24/7 emergency hotlines.',
      'hero.ctaServices': 'Explore Citizen Services',
      'hero.ctaTransparency': 'View Budget & DPWH Projects',
      'about.title': 'About the Municipality of Tayug',
      'mayors.title': 'Chronological Timeline of Tayug Mayors',
      'services.title': 'Municipal Services & Citizen Guides',
      'transparency.title': 'Transparency Dashboard: Budget, DPWH & COA',
      'barangays.title': 'Explore Tayug by Barangay (21 Barangays)',
      'gis.title': 'Municipal Geospatial Directory (GIS)',
      'weather.title': 'Live Weather & Municipal Locator',
      'landmarks.title': 'History & Verified Cultural Landmarks',
      'leadership.title': '2025–2028 Elected Government Leadership',
      'news.title': 'Local News & Official Updates',
      'hotlines.title': 'Emergency & Utility Hotlines Directory'
    },
    fil: {
      'nav.about': 'Tungkol',
      'nav.services': 'Serbisyo',
      'nav.transparency': 'Transparensiya',
      'nav.barangays': 'Mga Barangay',
      'nav.gis': 'Mapa ng GIS',
      'nav.leadership': 'Pamunuan',
      'nav.hotlines': 'Mga Hotline',
      'hero.pill': 'Unang Klase ng Bayan · Silangang Pangasinan · ZIP 2445',
      'hero.title': 'Maligayang Pagdating sa Tayug, Pangasinan',
      'hero.subtitle': 'Makasaysayang sentro ng komersyo sa silangang Pangasinan malapit sa paanan ng Caraballo at tahanan ng Tayug Sunflower Eco-Park. I-access ang beripikadong serbisyo, datos ng 21 barangay, badyet, at 24/7 hotline.',
      'hero.ctaServices': 'Tingnan ang mga Serbisyo',
      'hero.ctaTransparency': 'Badyet at Proyekto ng DPWH',
      'about.title': 'Tungkol sa Bayan ng Tayug',
      'mayors.title': 'Talaan ng mga Naging Alkalde ng Tayug',
      'services.title': 'Mga Serbisyong Pambayan at Gabay ng Mamamayan',
      'transparency.title': 'Dashboard ng Transparensiya: Badyet, DPWH at COA',
      'barangays.title': 'Tuklasin ang 21 Barangay ng Tayug',
      'gis.title': 'Direktoryo ng mga Pasilidad (GIS)',
      'weather.title': 'Lagay ng Panahon at Mapa ng Tayug',
      'landmarks.title': 'Kasaysayan at mga Kilalang Pook-Pasyalan',
      'leadership.title': 'Mga Halal na Opisyal (2025–2028)',
      'news.title': 'Lokal na Balita at Opisyal na Abiso',
      'hotlines.title': 'Direktoryo ng Emergency at Utility Hotlines'
    },
    ilo: {
      'nav.about': 'Maipapan',
      'nav.services': 'Serbisio',
      'nav.transparency': 'Transparensia',
      'nav.barangays': 'Dagiti Barangay',
      'nav.gis': 'Mapa ti GIS',
      'nav.leadership': 'Panguloen',
      'nav.hotlines': 'Dagiti Hotline',
      'hero.pill': 'Umuna a Klase nga Ili · Daya a Pangasinan · ZIP 2445',
      'hero.title': 'Naragsak nga Isasangbay iti Tayug, Pangasinan',
      'hero.subtitle': 'Pakasaritaan a sentro ti komersio iti daya a Pangasinan iti sakaanan ti Caraballo ken pagtaengan ti Tayug Sunflower Eco-Park. Beripikado a serbisio publiko, datos dagiti 21 a barangay, badyet, ken 24/7 a hotline.',
      'hero.ctaServices': 'Kitaen Dagiti Serbisio',
      'hero.ctaTransparency': 'Badyet ken Proyekto ti DPWH',
      'about.title': 'Maipapan iti Ili ti Tayug',
      'mayors.title': 'Pakasaritaan Dagiti Mayor ti Tayug',
      'services.title': 'Dagiti Serbisio ti Ili ken Giya dagiti Umili',
      'transparency.title': 'Dashboard ti Transparensia: Badyet, DPWH ken COA',
      'barangays.title': 'Sukisoken Dagiti 21 a Barangay ti Tayug',
      'gis.title': 'Direktorio ti Mapa ken Pasilidad (GIS)',
      'weather.title': 'Tiempo Ita ken Mapa ti Tayug',
      'landmarks.title': 'Pakasaritaan ken Dagiti Pasyaran',
      'leadership.title': 'Dagiti Nabutosan nga Opisial (2025–2028)',
      'news.title': 'Lokal a Damag ken Opisial a Pakdaar',
      'hotlines.title': 'Direktorio dagiti Emergency ken Utility Hotlines'
    }
  };

  function applyLang(lang) {
    const pack = DICT[lang] || DICT.en;
    document.documentElement.lang = lang === 'fil' ? 'tl' : lang === 'ilo' ? 'ilo' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (pack[key]) el.textContent = pack[key];
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    try {
      localStorage.setItem('bettertayug-lang', lang);
    } catch (_) {}
  }

  function setup() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLang(btn.getAttribute('data-lang') || 'en');
      });
    });
    let saved = 'en';
    try {
      saved = localStorage.getItem('bettertayug-lang') || 'en';
    } catch (_) {}
    applyLang(DICT[saved] ? saved : 'en');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();
