'use strict';

/**
 * BetterTayug Global Search (Ctrl+K / Cmd+K)
 * Indexes all 21 official barangays (exact verified PSA 2020, PSA 2024, COMELEC 2025 totals),
 * 2025-2028 elected officials, frontline services, verified landmarks, DepEd schools, and hotlines.
 * Renders strictly via textContent.
 */
(function initGlobalSearch() {
  const SEARCH_INDEX = [
    // 21 Official Barangays (sum: pop2020=45,241 | pop2024=45,476 | voters2025=31,945)
    { category: 'Barangay', title: 'Agno', detail: 'Pop 2024: 2,413 · Pop 2020: 2,337 · Voters 2025: 1,528 · Rural', href: '#explore-by-barangay', slug: 'agno' },
    { category: 'Barangay', title: 'Amistad', detail: 'Pop 2024: 2,446 · Pop 2020: 2,458 · Voters 2025: 1,786 · Rural', href: '#explore-by-barangay', slug: 'amistad' },
    { category: 'Barangay', title: 'Barangay A (Pob.)', detail: 'Pop 2024: 2,315 · Pop 2020: 2,392 · Voters 2025: 1,662 · Urban (St. Patrick Church, Plaza, Public Market)', href: '#explore-by-barangay', slug: 'barangay-a' },
    { category: 'Barangay', title: 'Barangay B (Pob.)', detail: 'Pop 2024: 1,428 · Pop 2020: 1,536 · Voters 2025: 1,062 · Urban (Tayug NHS, MTWD)', href: '#explore-by-barangay', slug: 'barangay-b' },
    { category: 'Barangay', title: 'Barangay C (Pob.)', detail: 'Pop 2024: 1,469 · Pop 2020: 1,416 · Voters 2025: 1,304 · Urban (Tayug Central Elem.)', href: '#explore-by-barangay', slug: 'barangay-c' },
    { category: 'Barangay', title: 'Barangay D (Pob.)', detail: 'Pop 2024: 1,118 · Pop 2020: 1,477 · Voters 2025: 1,097 · Urban (Municipal Hall, PNP, BFP, RHU)', href: '#explore-by-barangay', slug: 'barangay-d' },
    { category: 'Barangay', title: 'Barangobong', detail: 'Pop 2024: 2,238 · Pop 2020: 2,259 · Voters 2025: 1,520 · Urban', href: '#explore-by-barangay', slug: 'barangobong' },
    { category: 'Barangay', title: 'C. Lichauco', detail: 'Pop 2024: 1,186 · Pop 2020: 1,212 · Voters 2025: 846 · Rural (Tayug Sunflower Eco-Park)', href: '#explore-by-barangay', slug: 'c-lichauco' },
    { category: 'Barangay', title: 'Carriedo', detail: 'Pop 2024: 2,754 · Pop 2020: 2,708 · Voters 2025: 1,807 · Rural', href: '#explore-by-barangay', slug: 'carriedo' },
    { category: 'Barangay', title: 'Evangelista', detail: 'Pop 2024: 2,100 · Pop 2020: 1,952 · Voters 2025: 1,441 · Rural', href: '#explore-by-barangay', slug: 'evangelista' },
    { category: 'Barangay', title: 'Guzon', detail: 'Pop 2024: 594 · Pop 2020: 566 · Voters 2025: 592 · Rural', href: '#explore-by-barangay', slug: 'guzon' },
    { category: 'Barangay', title: 'Lawak', detail: 'Pop 2024: 2,566 · Pop 2020: 2,435 · Voters 2025: 1,729 · Rural', href: '#explore-by-barangay', slug: 'lawak' },
    { category: 'Barangay', title: 'Legaspi', detail: 'Pop 2024: 3,382 · Pop 2020: 3,493 · Voters 2025: 2,346 · Rural', href: '#explore-by-barangay', slug: 'legaspi' },
    { category: 'Barangay', title: 'Libertad', detail: 'Pop 2024: 2,590 · Pop 2020: 2,614 · Voters 2025: 1,845 · Rural', href: '#explore-by-barangay', slug: 'libertad' },
    { category: 'Barangay', title: 'Magallanes', detail: 'Pop 2024: 3,828 · Pop 2020: 3,497 · Voters 2025: 2,287 · Urban (EPDH Tayug)', href: '#explore-by-barangay', slug: 'magallanes' },
    { category: 'Barangay', title: 'Panganiban', detail: 'Pop 2024: 3,369 · Pop 2020: 3,131 · Voters 2025: 2,121 · Rural (Panganiban NHS)', href: '#explore-by-barangay', slug: 'panganiban' },
    { category: 'Barangay', title: 'Saleng', detail: 'Pop 2024: 674 · Pop 2020: 669 · Voters 2025: 555 · Rural', href: '#explore-by-barangay', slug: 'saleng' },
    { category: 'Barangay', title: 'Santo Domingo', detail: 'Pop 2024: 1,641 · Pop 2020: 1,664 · Voters 2025: 1,218 · Rural', href: '#explore-by-barangay', slug: 'santo-domingo' },
    { category: 'Barangay', title: 'Toketec', detail: 'Pop 2024: 1,944 · Pop 2020: 1,982 · Voters 2025: 1,397 · Rural', href: '#explore-by-barangay', slug: 'toketec' },
    { category: 'Barangay', title: 'Trenchera', detail: 'Pop 2024: 4,260 · Pop 2020: 4,310 · Voters 2025: 3,013 · Rural (Most Populous)', href: '#explore-by-barangay', slug: 'trenchera' },
    { category: 'Barangay', title: 'Zamora', detail: 'Pop 2024: 1,161 · Pop 2020: 1,133 · Voters 2025: 789 · Rural', href: '#explore-by-barangay', slug: 'zamora' },

    // 2025-2028 Elected Officials
    { category: 'Official', title: 'Hon. Tyrone "Ty" D. Agabas', detail: 'Municipal Mayor (2025–2028) · Lakas-CMD (17,354 votes)', href: '#leadership' },
    { category: 'Official', title: 'Hon. Lorna Primicias-Tacdol', detail: 'Municipal Vice Mayor (2025–2028) · Lakas-CMD (16,492 votes)', href: '#leadership' },
    { category: 'Official', title: 'Hon. Margie M. Zaragoza', detail: 'Sangguniang Bayan Member #1 (LP · 15,729 votes)', href: '#leadership' },
    { category: 'Official', title: 'Hon. Michael R. Dy', detail: 'Sangguniang Bayan Member #2 (Lakas-CMD · 15,155 votes)', href: '#leadership' },
    { category: 'Official', title: 'Hon. Maritess D. Adloc', detail: 'Sangguniang Bayan Member #3 (Lakas-CMD · 14,462 votes)', href: '#leadership' },
    { category: 'Official', title: 'Hon. Charisma Lorraine T. Chan', detail: 'Sangguniang Bayan Member #4 (Lakas-CMD · 14,075 votes)', href: '#leadership' },
    { category: 'Official', title: 'Hon. Samuel N. Manzano', detail: 'Sangguniang Bayan Member #5 (Lakas-CMD · 12,273 votes)', href: '#leadership' },
    { category: 'Official', title: 'Hon. Madilyn P. Cabotaje-Ramirez', detail: 'Sangguniang Bayan Member #6 (NPC · 11,478 votes)', href: '#leadership' },
    { category: 'Official', title: 'Hon. Diwata L. Calimlim', detail: 'Sangguniang Bayan Member #7 (NPC · 11,264 votes)', href: '#leadership' },
    { category: 'Official', title: 'Hon. Atty. Lyra Cecille V. Allas-Zapata', detail: 'Sangguniang Bayan Member #8 (NPC · 10,473 votes)', href: '#leadership' },

    // Frontline Services
    { category: 'Service', title: 'Civil Registry (Birth, Marriage, Death)', detail: 'Municipal Civil Registrar · Barangay D (Pob.), Mon–Fri 8AM–5PM', href: '#municipal-services-gateway' },
    { category: 'Service', title: 'Business Permits & Licensing (BPLO)', detail: 'New & renewal Mayor’s Permits · Tayug Municipal Hall', href: '#municipal-services-gateway' },
    { category: 'Service', title: 'Real Property Tax (RPT) & Treasury', detail: 'Municipal Treasurer’s Office · Barangay D (Pob.)', href: '#municipal-services-gateway' },
    { category: 'Service', title: 'Health Services (RHU & EPDH Tayug)', detail: 'Tayug RHU (Barangay D) & EPDH Tayug (075) 572-4339', href: '#municipal-services-gateway' },
    { category: 'Service', title: 'Social Services (MSWDO)', detail: 'Senior Citizen, PWD, Solo Parent, and AICS assistance', href: '#municipal-services-gateway' },
    { category: 'Service', title: 'Transparency, Budget & DPWH 27AI0127', detail: 'CY 2026 Budget ₱288.29M · COA CY 2024 · DPWH 3rd DEO', href: '#transparency' },

    // Landmarks & Schools
    { category: 'Landmark', title: 'Tayug Sunflower Eco-Park', detail: 'Brgy. C. Lichauco, Tayug, Pangasinan', href: '#tayug-landmarks' },
    { category: 'Landmark', title: 'St. Patrick of Ireland Parish Church', detail: 'Rizal St., Barangay A (Pob.), Tayug, Pangasinan', href: '#tayug-landmarks' },
    { category: 'Landmark', title: 'Tayug Town Plaza & Municipal Hall', detail: 'Barangay A & Barangay D (Pob.), Tayug, Pangasinan', href: '#tayug-landmarks' },
    { category: 'School', title: 'Tayug National High School', detail: 'Plaridel St., Barangay B (Pob.) · DepEd SDO Pangasinan II', href: '#gis-directory' },
    { category: 'School', title: 'Panganiban National High School', detail: 'Brgy. Panganiban · DepEd SDO Pangasinan II', href: '#gis-directory' },
    { category: 'School', title: 'Tayug Central Elementary School', detail: 'Gomez St., Barangay C (Pob.) · DepEd SDO Pangasinan II', href: '#gis-directory' },
    { category: 'School', title: 'Luna Colleges', detail: 'Lopez Jaena St., Barangay A (Pob.)', href: '#gis-directory' },

    // Hotlines
    { category: 'Hotline', title: 'Eastern Pangasinan District Hospital (EPDH)', detail: '(075) 572-4339 · 0925-572-0004 · Brgy. Magallanes', href: '#emergency-hotlines-directory' },
    { category: 'Hotline', title: 'Tayug Municipal Police Station (PNP)', detail: '(075) 572-2927 · (075) 572-0997 · Zaragoza St., Barangay D (Pob.)', href: '#emergency-hotlines-directory' },
    { category: 'Hotline', title: 'BFP Tayug Fire Station', detail: '(075) 572-2833 · (075) 572-5954 · Zaragoza St., Barangay D (Pob.)', href: '#emergency-hotlines-directory' },
    { category: 'Hotline', title: 'PANELCO III Eastern Area Office — Tayug', detail: '0906-510-9373 (CS) · 0933-815-4100 (Substation I)', href: '#emergency-hotlines-directory' },
    { category: 'Hotline', title: 'Metro Tayug Water District (MTWD)', detail: 'Bonifacio St., Barangay B (Pob.), Tayug 2445', href: '#emergency-hotlines-directory' },
    { category: 'Hotline', title: 'Pangasinan PDRRMO (24/7)', detail: '(075) 600-0692 · 0998-584-6867 · Emergency 911', href: '#emergency-hotlines-directory' }
  ];

  function setup() {
    const modal = document.getElementById('global-search-modal');
    const input = document.getElementById('global-search-input');
    const resultsBox = document.getElementById('global-search-results');
    const openBtn = document.getElementById('open-search-btn');
    const closeBtn = document.getElementById('close-search-btn');
    const heroForm = document.getElementById('hero-search-form');
    const heroInput = document.getElementById('hero-search-input');
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mainNav = document.getElementById('main-nav');

    if (menuBtn && mainNav) {
      menuBtn.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
      });
      mainNav.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          mainNav.classList.remove('open');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    if (!modal || !input || !resultsBox) return;

    function renderResults(query) {
      const q = (query || '').trim().toLowerCase();
      const matches = q
        ? SEARCH_INDEX.filter(
            (item) =>
              item.title.toLowerCase().includes(q) ||
              item.detail.toLowerCase().includes(q) ||
              item.category.toLowerCase().includes(q)
          )
        : SEARCH_INDEX.slice(0, 12);

      resultsBox.textContent = '';
      if (matches.length === 0) {
        const empty = document.createElement('p');
        empty.style.padding = '1rem';
        empty.style.color = '#64748b';
        empty.textContent = 'No matching Tayug records found. Try searching a barangay (e.g. Trenchera, C. Lichauco), official, or hotline.';
        resultsBox.appendChild(empty);
        return;
      }

      matches.slice(0, 24).forEach((item) => {
        const a = document.createElement('a');
        a.className = 'search-result-item';
        a.href = item.href;

        const left = document.createElement('div');
        const title = document.createElement('div');
        title.style.fontWeight = '700';
        title.textContent = item.title;

        const sub = document.createElement('div');
        sub.style.fontSize = '0.8rem';
        sub.style.color = '#475569';
        sub.textContent = item.detail;

        left.appendChild(title);
        left.appendChild(sub);

        const tag = document.createElement('span');
        tag.className = 'term-pill';
        tag.textContent = item.category;

        a.appendChild(left);
        a.appendChild(tag);
        a.addEventListener('click', () => {
          closeModal();
          if (item.slug && typeof window.selectTayugBarangay === 'function') {
            window.selectTayugBarangay(item.slug);
          }
        });
        resultsBox.appendChild(a);
      });
    }

    function openModal(initialQuery) {
      modal.hidden = false;
      input.value = initialQuery || '';
      renderResults(input.value);
      setTimeout(() => input.focus(), 10);
    }

    function closeModal() {
      modal.hidden = true;
    }

    if (openBtn) openBtn.addEventListener('click', () => openModal(''));
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    input.addEventListener('input', () => renderResults(input.value));

    if (heroForm && heroInput) {
      heroForm.addEventListener('submit', (e) => {
        e.preventDefault();
        openModal(heroInput.value);
      });
    }

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (modal.hidden) openModal('');
        else closeModal();
      } else if (e.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();
