'use strict';

/**
 * BetterTayug Language Switcher: English (EN), Filipino (FIL), Ilocano (ILO)
 * Translates all static [data-i18n], [data-i18n-placeholder], and [data-i18n-title] elements
 * strictly via textContent/attributes and notifies dynamic widgets via 'tayug:langchange'.
 */
(function initTranslations() {
  const DICT = {
    en: {
      'a11y.skip': 'Skip to main content',
      'common.loading': 'Loading…',
      'common.close': 'Close',

      'hotlineBar.label': '24/7 Hotlines',
      'hotlineBar.emergency': 'Emergency: 911',

      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.transparency': 'Transparency',
      'nav.barangays': 'Barangays',
      'nav.gis': 'GIS Map',
      'nav.leadership': 'Leadership',
      'nav.hotlines': 'Hotlines',
      'nav.search': 'Search',

      'infoBar.weather': 'Weather',

      'hero.pill': '1st-Class Municipality · Eastern Pangasinan · ZIP 2445',
      'hero.title': 'Welcome to Tayug, Pangasinan',
      'hero.subtitle': 'Eastern Pangasinan’s historic commercial hub near the Caraballo foothills and home of the Tayug Sunflower Eco-Park. Access verified public services, 21-barangay data, COA/DPWH transparency, and 24/7 emergency hotlines.',
      'hero.searchLabel': 'Search services, barangays, officials, or hotlines',
      'hero.searchPlaceholder': 'Search barangays (e.g. Trenchera, C. Lichauco), permits, officials, or hotlines…',
      'hero.ctaServices': 'Explore Citizen Services',
      'hero.ctaTransparency': 'View Budget & DPWH Projects',

      'about.eyebrow': 'PSGC 0105543000 · 6th District of Pangasinan',
      'about.title': 'About the Municipality of Tayug',
      'about.subtitle': 'Tayug (Baley na Tayug · Ili ti Tayug · Bayan ng Tayug) is a 1st-class municipality in eastern Pangasinan nestled near the foothills of the Caraballo Mountains—bordering San Nicolas, Natividad, San Quintin, Santa Maria, Asingan, and San Manuel. Serving as a commercial and agricultural hub for eastern Pangasinan, Tayug is celebrated for its storied heritage (1817 founding; wartime provincial capital in 1941 & 1945) and the Tayug Sunflower Eco-Park in Brgy. C. Lichauco.',

      'stats.popLabel': 'Population (2024)',
      'stats.popSource': 'PSA 2024 POPCEN (45,241 in PSA 2020 CPH · 13,055 households)',
      'stats.brgyLabel': 'Official Barangays',
      'stats.brgySource': 'DILG / PSA PSGC 0105543000 (4 Poblacion, 17 component)',
      'stats.areaLabel': 'Land Area',
      'stats.areaSource': 'PSA / NAMRIA (19.78 sq mi · 0.94% of Pangasinan)',
      'stats.classValue': '1st Class',
      'stats.classLabel': 'Income Classification',
      'stats.classSource': 'RA 11964 / DOF DO 074-2024 (issued Nov 5, 2024; effective Jan 1, 2025)',
      'stats.densityLabel': 'Population Density',
      'stats.densitySource': 'Computed 45,476 ÷ 51.24 km² (9.24% 2023 PSA poverty rate)',

      'mayors.eyebrow': 'COMELEC Verified Executive Record',
      'mayors.title': 'Chronological Timeline of Tayug Mayors',
      'mayors.subtitle': 'Official municipal chief executives of Tayug, Pangasinan with exact COMELEC-verified service terms (2001–2028).',
      'mayors.item1Desc': 'Incumbent Municipal Mayor · Re-elected May 12, 2025 (17,354 votes, Lakas-CMD)',
      'mayors.item1Term': '2022–2028 (Incumbent)',
      'mayors.item2Desc': 'Municipal Mayor · Elected May 13, 2019 (18,003 votes, NPC)',
      'mayors.item3Desc': 'Municipal Mayor · Two consecutive terms (2013–2016, 2016–2019)',
      'mayors.item4Desc': 'Municipal Mayor · Three consecutive terms (2004–2007, 2007–2010, 2010–2013)',
      'mayors.item5Desc': 'Municipal Mayor · Elected May 14, 2001',

      'visit.pill': 'Frontline Walk-In Guidance',
      'visit.title': 'Visiting Tayug Municipal Hall',
      'visit.desc': 'Address: Quezon Boulevard, Barangay D (Pob.), Tayug, Pangasinan 2445 · Office Hours: Monday – Friday, 8:00 AM – 5:00 PM (excluding legal holidays). Bring a valid government-issued ID and supporting barangay clearance for walk-in civil registry, BPLO, and treasury transactions.',
      'visit.ctaGuides': 'Browse Citizen Guides',
      'visit.ctaPortal': 'Pangasinan Provincial Portal ↗',

      'services.eyebrow': 'Citizen Guides · Mon–Fri 8:00 AM – 5:00 PM',
      'services.title': 'Municipal Services & Citizen Guides',
      'services.subtitle': 'Essential frontline municipal offices, documentary requirements, and local service gateways in Tayug, Pangasinan.',
      'services.c1Tag': 'Municipal Civil Registrar',
      'services.c1Title': 'Civil Registry',
      'services.c1Desc': 'Certified true copies and registration of Birth, Marriage, and Death certificates, Marriage License applications, and RA 9048 / RA 10172 clerical corrections at Tayug Municipal Hall (Barangay D (Pob.)).',
      'services.c2Title': 'Business Permits & Licensing',
      'services.c2Desc': 'New and annual renewal of Mayor’s Permits, DTI/SEC registration verification, Barangay Business Clearance, Sanitary Permit, and BFP Fire Safety Inspection Certificate (FSIC).',
      'services.c3Tag': 'Municipal Treasury',
      'services.c3Title': 'Real Property Tax (RPT) & Treasury',
      'services.c3Desc': 'Real Property Tax (Amilyar) billing and payment, Tax Declaration updates with the Municipal Assessor’s Office, and Community Tax Certificate (Cedula) issuance.',
      'services.c4Tag': 'RHU & District Hospital',
      'services.c4Title': 'Health Services (RHU & EPDH Tayug)',
      'services.c4Desc': 'Primary care, maternal/child immunization, and TB-DOTS at Tayug Health Center (Barangay D (Pob.)). 24/7 emergency and inpatient care at Eastern Pangasinan District Hospital (EPDH, Brgy. Magallanes):',
      'services.c5Title': 'Social Services & Welfare',
      'services.c5Desc': 'Issuance of Senior Citizen ID (OSCA), Persons with Disability (PWD) ID, Solo Parent ID, Certificate of Indigency referrals, and Assistance to Individuals in Crisis Situations (AICS).',
      'services.c6Tag': 'Safety & Heritage',
      'services.c6Title': 'Emergency & Tourism',
      'services.c6Desc1': 'Quick access to',
      'services.c6Link': '24/7 Tayug emergency & utility hotlines',
      'services.c6Desc2': ', San Roque Dam / Agno River advisories, and visitor guides for the Tayug Sunflower Eco-Park (Brgy. C. Lichauco) and March 17 St. Patrick Town Fiesta.',

      'transparency.eyebrow': 'Open Public Finance · BLGF · COA · DPWH',
      'transparency.title': 'Transparency Dashboard: Budget, DPWH & COA',
      'transparency.subtitle': 'Verified fiscal records for the Municipality of Tayug, Metro Tayug Water District, and 21 component barangays.',
      'transparency.kpi1Lbl': 'CY 2026 Annual Budget & AIP',
      'transparency.kpi2Lbl': 'CY 2024 Annual Revenue',
      'transparency.kpi2Sub': 'COA CY 2024 AFR (Expenses: ₱195.5M · Surplus: ₱31.3M)',
      'transparency.kpi3Lbl': 'CY 2024 Total Assets',
      'transparency.kpi3Sub': 'Liabilities: ₱81.41M · Net Equity: ₱440.2M',
      'transparency.kpi4Val': '23 Entities',
      'transparency.kpi4Lbl': 'Tracked Public Entities',
      'transparency.kpi4Sub': 'LGU Tayug · Metro Tayug Water District · 21 Barangays',
      'transparency.tabBudget': 'CY 2026 Budget & Procurement',
      'transparency.tabDpwh': 'DPWH Pangasinan 3rd DEO Map',
      'transparency.tabCoa': 'COA Annual Audit Reports',
      'transparency.budgetTitle': 'CY 2026 Approved Annual Budget Breakdown',
      'transparency.budgetIntro': 'Approved via Appropriation Ordinance No. 2025-001 (Nov. 17, 2025), SB Res. No. 2025-050, and Pangasinan Sangguniang Panlalawigan Res. No. 586-2026 (May 11, 2026):',
      'transparency.budgetTotal': 'Total Annual Budget & AIP:',
      'transparency.budgetNta': 'National Tax Allotment (NTA):',
      'transparency.budgetDev': '20% Local Development Fund:',
      'transparency.budgetLdrrmf': '5% LDRRMF (Disaster Fund):',
      'transparency.procTitle': 'Official Procurement & Legislative Portals',
      'transparency.procDesc': 'Verify public biddings, notices of award, and Sangguniang Panlalawigan review resolutions directly from primary government portals:',
      'transparency.btnPhilgeps': 'PhilGEPS Notices ↗',
      'transparency.btnSp': 'Pangasinan SP Resolutions ↗',
      'transparency.dpwhNoticeLabel': 'Strict Verification Notice (Guardrail G1):',
      'transparency.dpwhNotice': 'Only real DPWH Pangasinan 3rd DEO Contract IDs explicitly naming Tayug, Pangasinan and its exact barangays are plotted. Browse live tenders on',
      'transparency.focusMap': 'Focus on Map',
      'transparency.coa1Title': 'Municipality of Tayug — COA Annual Audit Reports (AAR)',
      'transparency.coa1Desc': 'Official Commission on Audit Region I → Pangasinan → Municipalities → Tayug audit reports and audited financial statements.',
      'transparency.coa1Btn': 'Open COA LGU Audit Portal ↗',
      'transparency.coa2Title': 'Metro Tayug Water District — COA Audit Reports',
      'transparency.coa2Desc': 'Commission on Audit reports and executive summaries for Metro Tayug Water District (Bonifacio St., Barangay B (Pob.), Tayug).',
      'transparency.coa2Btn': 'Open COA Water Districts Portal ↗',

      'barangays.title': 'Explore Tayug by Barangay (21 Barangays)',
      'barangays.subtitle': 'Click any Voronoi-clipped barangay polygon or select a barangay below to inspect verified PSA 2024 POPCEN, PSA 2020 CPH, and COMELEC May 12, 2025 voter counts (Municipal totals: 45,476 · 45,241 · 31,945).',
      'barangays.loading': 'Loading 21-barangay SVG map…',
      'barangays.quickSelect': 'Quick Select Barangay',
      'barangays.pop24': 'PSA 2024 Population',
      'barangays.pop20': 'PSA 2020 Population',
      'barangays.voters25': 'COMELEC 2025 Voters',
      'barangays.area': 'Approx. Land Area',
      'barangays.directions': 'Get Google Maps Directions ↗',
      'barangays.urban': 'Urban Barangay',
      'barangays.rural': 'Rural Barangay',

      'gis.eyebrow': 'Verified OSM Coordinates · 0 Out-of-Bounds POIs',
      'gis.title': 'Municipal Geospatial Directory (GIS)',
      'gis.subtitle': 'Filter verified government offices, emergency stations, hospitals, DepEd schools, landmarks, and all 21 barangay halls across Tayug, Pangasinan.',
      'gis.countSuffix': 'verified locations',
      'gis.cat.All': 'All',
      'gis.cat.Government': 'Government',
      'gis.cat.Emergency': 'Emergency',
      'gis.cat.Health': 'Health',
      'gis.cat.Landmarks': 'Landmarks',
      'gis.cat.Schools': 'Schools',
      'gis.cat.Barangay Halls': 'Barangay Halls',

      'weather.title': 'Live Weather & Municipal Locator',
      'weather.pill': 'Open-Meteo Live Telemetry',
      'weather.region': 'Ilocos Region (Region I) · Elev. ~59 m asl',
      'weather.loading': 'Loading live weather…',
      'weather.humidity': 'Humidity',
      'weather.wind': 'Wind Speed',
      'weather.openMaps': 'Open in Google Maps ↗',

      'landmarks.eyebrow': 'Heritage & Verified Destinations · Guardrail G5',
      'landmarks.title': 'History & Verified Cultural Landmarks',
      'landmarks.subtitle': 'From its 1817 founding and 1931 Colorum Uprising to its wartime role as provincial capital and modern eco-tourism identity.',
      'history.h1Title': 'Municipal Founding',
      'history.h1Desc': 'Officially organized as a municipality; celebrated its first feast of St. Patrick of Ireland on March 17, 1817.',
      'history.h2Title': 'Ceded to Pangasinan',
      'history.h2Desc': 'After alternating between Nueva Ecija and Pangasinan, Tayug was permanently annexed to Pangasinan in 1864.',
      'history.h3Title': 'Colorum Uprising',
      'history.h3Desc': 'Peasant revolt led by Pedro Calosa protesting colonial and agrarian injustices; commemorated at the Pedro Calosa Monument.',
      'history.h4Title': 'Wartime Provincial Capital',
      'history.h4Desc': 'Served as Pangasinan’s wartime capital and site of early guerrilla resistance under Lt. Severino Antiporda (April 1942).',
      'landmarks.l1Desc': 'Pangasinan’s renowned agri-tourism destination featuring seasonal sunflower fields, a botanical maze, and family-friendly farm gardens.',
      'landmarks.l2Desc': 'Historic Roman Catholic parish under the Diocese of Urdaneta, heart of Tayug’s annual March 17 Patronal Fiesta celebrations.',
      'landmarks.l3Title': 'Tayug Town Plaza & Municipal Hall',
      'landmarks.l3Desc': 'Civic center along Quezon Boulevard uniting the Municipal Hall, Tayug Public Library, People’s Park, and heritage Rizal & Bonifacio monuments.',

      'leadership.eyebrow': 'COMELEC May 12, 2025 · 100% Precincts Reporting',
      'leadership.title': '2025–2028 Elected Government Leadership',
      'leadership.subtitle': 'Municipal executive, Sangguniang Bayan councilors, and 6th Congressional District representative serving Tayug, Pangasinan (31,945 registered voters).',
      'leadership.roleMayor': 'Municipal Mayor',
      'leadership.roleViceMayor': 'Municipal Vice Mayor',
      'leadership.roleRep': '6th District Representative',
      'leadership.sbTitle': 'Sangguniang Bayan Members (01–08)',

      'news.eyebrow': 'Sanitized RSS Feed · Official Public Advisories',
      'news.title': 'Local News & Official Updates',
      'news.subtitle': 'Automated, hygiene-filtered Tayug news headlines alongside official Pangasinan Provincial Government issuances and ordinances.',
      'news.loading': 'Loading Tayug news headlines…',
      'news.channelsTitle': 'Official Provincial & Legislative Channels',
      'news.channelsDesc': 'Follow verified Sangguniang Panlalawigan review resolutions, Tayug municipal ordinances, and Agno River / PAGASA weather bulletins.',
      'news.btnSp': 'Pangasinan SP Issuances ↗',
      'news.btnPagasa': 'DOST-PAGASA Advisories ↗',

      'hotlines.eyebrow': 'One-Tap Verified Contacts · Guardrail G6',
      'hotlines.title': 'Emergency & Utility Hotlines Directory',
      'hotlines.subtitle': 'Verified emergency response, district hospital, and utility numbers serving Tayug, Pangasinan (Area Code 075).',
      'hotlines.h1Tag': '24/7 Disaster & Rescue',
      'hotlines.h1Desc': 'National emergency dispatch and 24/7 provincial disaster operations coordinating with Tayug MDRRMO.',
      'hotlines.call911': 'Call 911',
      'hotlines.h2Tag': 'Police Assistance',
      'hotlines.h3Tag': 'Fire & Rescue',
      'hotlines.h4Tag': 'District Hospital',
      'hotlines.h5Tag': 'Electric Cooperative',
      'hotlines.h5Desc': 'Power outage reporting, substation dispatch, and customer service for Tayug.',
      'hotlines.h6Tag': 'Water Utility',
      'hotlines.h6Desc': 'Bonifacio St., Barangay B (Pob.), Tayug 2445 · Walk-in customer service & billing (Mon–Fri, 8:00 AM – 5:00 PM). COA-audited GOCC.',
      'hotlines.viewMap': 'View Office Map ↗',

      'contact.dirTag': 'Municipal Hall Directory',
      'contact.dirTitle': 'Tayug Municipal Hall',
      'contact.addressLbl': 'Address:',
      'contact.hoursLbl': 'Office Hours:',
      'contact.hoursVal': 'Monday – Friday, 8:00 AM – 5:00 PM (PST)',
      'contact.numbersLbl': 'Key Verified Numbers:',
      'contact.stewardTag': 'Community Data Stewardship',
      'contact.stewardTitle': 'Help Keep BetterTayug Accurate',
      'contact.stewardDesc': 'Spot an outdated hotline, newly approved ordinance, or DPWH contract for Tayug? Highlight any text on this page to trigger Highlight-to-Report, or send verified primary-source links to our volunteer maintainers.',
      'contact.btnEmail': 'Email volunteer@bettertayug.org',
      'contact.btnIssue': 'Open GitHub Issue ↗',

      'volunteer.pill': '100% Open Source · Volunteer Civic Tech',
      'volunteer.title': 'Cost to the people of Tayug, Pangasinan: ₱0',
      'volunteer.desc': 'BetterTayug (bettertayug.org) is independently built and maintained by civic tech volunteers for Tayugenians—funded by zero public taxes, powered by verified primary public data.',
      'volunteer.btnGithub': 'View Source on GitHub ↗',

      'footer.about': 'Independent, open-source civic portal built by volunteers for Tayugenians. All statistics, budgets, and hotlines are verified from primary public records.',
      'footer.linksTitle': 'Quick Portal Links',
      'footer.linkAbout': 'About Tayug & Demographics',
      'footer.linkServices': 'Citizen Services Gateway',
      'footer.linkTransparency': 'Budget, DPWH & COA Transparency',
      'footer.linkBarangays': '21-Barangay Voronoi Explorer',
      'footer.linkGis': 'Municipal GIS Directory',
      'footer.linkHotlines': '24/7 Emergency Hotlines',
      'footer.sourcesTitle': 'Primary Sources & Community',
      'footer.srcComelec': 'COMELEC 2025 Results ↗',
      'footer.srcOffline': 'Offline Emergency Hotlines Page',
      'footer.volNotice': 'Volunteer Notice for Tayugenians',
      'footer.copyright': '© BetterTayug (bettertayug.org) · MIT Licensed Civic Initiative · Not an official LGU website',

      'volModal.title': 'Built for Tayugenians, by Volunteers',
      'volModal.desc': 'BetterTayug is a ₱0 community-maintained civic portal for Tayugenians. Help us keep barangay profiles, ordinances, and emergency hotlines accurate by submitting primary-source updates to',

      'searchModal.label': 'Search Tayug Portal',
      'searchModal.placeholder': 'Search 21 barangays, officials, services, schools, or hotlines…'
    },

    fil: {
      'a11y.skip': 'Laktawan patungo sa pangunahing nilalaman',
      'common.loading': 'Naglo-load…',
      'common.close': 'Isara',

      'hotlineBar.label': '24/7 na Hotline',
      'hotlineBar.emergency': 'Emerhensiya: 911',

      'nav.about': 'Tungkol',
      'nav.services': 'Serbisyo',
      'nav.transparency': 'Transparensiya',
      'nav.barangays': 'Mga Barangay',
      'nav.gis': 'Mapa ng GIS',
      'nav.leadership': 'Pamunuan',
      'nav.hotlines': 'Mga Hotline',
      'nav.search': 'Maghanap',

      'infoBar.weather': 'Panahon',

      'hero.pill': 'Unang Klase ng Bayan · Silangang Pangasinan · ZIP 2445',
      'hero.title': 'Maligayang Pagdating sa Tayug, Pangasinan',
      'hero.subtitle': 'Makasaysayang sentro ng komersyo sa silangang Pangasinan malapit sa paanan ng Caraballo at tahanan ng Tayug Sunflower Eco-Park. I-access ang beripikadong serbisyo, datos ng 21 barangay, badyet, at 24/7 hotline.',
      'hero.searchLabel': 'Maghanap ng serbisyo, barangay, opisyal, o hotline',
      'hero.searchPlaceholder': 'Maghanap ng barangay (hal. Trenchera, C. Lichauco), permit, opisyal, o hotline…',
      'hero.ctaServices': 'Tingnan ang mga Serbisyo',
      'hero.ctaTransparency': 'Badyet at Proyekto ng DPWH',

      'about.eyebrow': 'PSGC 0105543000 · Ika-6 na Distrito ng Pangasinan',
      'about.title': 'Tungkol sa Bayan ng Tayug',
      'about.subtitle': 'Ang Tayug (Baley na Tayug · Ili ti Tayug · Bayan ng Tayug) ay isang unang klase na bayan sa silangang Pangasinan malapit sa paanan ng Kabundukan ng Caraballo—kahangganan ng San Nicolas, Natividad, San Quintin, Santa Maria, Asingan, at San Manuel. Kilala ito bilang sentro ng komersyo at agrikultura, sa makasaysayang pamana nito (itinatag noong 1817; naging kabisera ng lalawigan noong 1941 at 1945), at sa Tayug Sunflower Eco-Park sa Brgy. C. Lichauco.',

      'stats.popLabel': 'Populasyon (2024)',
      'stats.popSource': 'PSA 2024 POPCEN (45,241 sa PSA 2020 CPH · 13,055 sambahayan)',
      'stats.brgyLabel': 'Opisyal na Barangay',
      'stats.brgySource': 'DILG / PSA PSGC 0105543000 (4 Poblacion, 17 barangay)',
      'stats.areaLabel': 'Sukat ng Lupa',
      'stats.areaSource': 'PSA / NAMRIA (19.78 sq mi · 0.94% ng Pangasinan)',
      'stats.classValue': 'Unang Klase',
      'stats.classLabel': 'Klasipikasyon ng Kita',
      'stats.classSource': 'RA 11964 / DOF DO 074-2024 (inilabas Nob 5, 2024; epektibo Ene 1, 2025)',
      'stats.densityLabel': 'Kapal ng Populasyon',
      'stats.densitySource': 'Kuwentado 45,476 ÷ 51.24 km² (9.24% PSA poverty rate ng 2023)',

      'mayors.eyebrow': 'Beripikadong Talaan ng COMELEC',
      'mayors.title': 'Talaan ng mga Naging Alkalde ng Tayug',
      'mayors.subtitle': 'Mga opisyal na punong bayan ng Tayug, Pangasinan na may eksaktong termino ng panunungkulan mula sa COMELEC (2001–2028).',
      'mayors.item1Desc': 'Kasalukuyang Alkalde · Muling nahalal noong Mayo 12, 2025 (17,354 boto, Lakas-CMD)',
      'mayors.item1Term': '2022–2028 (Kasalukuyan)',
      'mayors.item2Desc': 'Alkalde ng Bayan · Nahalal noong Mayo 13, 2019 (18,003 boto, NPC)',
      'mayors.item3Desc': 'Alkalde ng Bayan · Dalawang magkasunod na termino (2013–2016, 2016–2019)',
      'mayors.item4Desc': 'Alkalde ng Bayan · Tatlong magkasunod na termino (2004–2007, 2007–2010, 2010–2013)',
      'mayors.item5Desc': 'Alkalde ng Bayan · Nahalal noong Mayo 14, 2001',

      'visit.pill': 'Gabay sa Pagbisita sa Munisipyo',
      'visit.title': 'Pagbisita sa Tayug Municipal Hall',
      'visit.desc': 'Address: Quezon Boulevard, Barangay D (Pob.), Tayug, Pangasinan 2445 · Oras ng Opisina: Lunes – Biyernes, 8:00 AM – 5:00 PM (maliban sa mga piyesta opisyal). Magdala ng valid na government ID at barangay clearance para sa mga transaksyon sa civil registry, BPLO, at treasury.',
      'visit.ctaGuides': 'Tingnan ang Gabay ng Mamamayan',
      'visit.ctaPortal': 'Portal ng Lalawigan ng Pangasinan ↗',

      'services.eyebrow': 'Gabay ng Mamamayan · Lun–Biy 8:00 AM – 5:00 PM',
      'services.title': 'Mga Serbisyong Pambayan at Gabay ng Mamamayan',
      'services.subtitle': 'Mahahalagang tanggapan ng munisipyo, mga kinakailangang dokumento, at lokal na serbisyo sa Tayug, Pangasinan.',
      'services.c1Tag': 'Tanggapan ng Civil Registrar',
      'services.c1Title': 'Rehistrong Sibil (Civil Registry)',
      'services.c1Desc': 'Certified true copy at pagpaparehistro ng Birth, Marriage, at Death certificate, aplikasyon ng Marriage License, at pagwawasto sa ilalim ng RA 9048 / RA 10172 sa Tayug Municipal Hall (Barangay D (Pob.)).',
      'services.c2Title': 'Permit sa Negosyo at Lisensya',
      'services.c2Desc': 'Bago at taunang pag-renew ng Mayor’s Permit, beripikasyon ng DTI/SEC, Barangay Business Clearance, Sanitary Permit, at BFP Fire Safety Inspection Certificate (FSIC).',
      'services.c3Tag': 'Tanggapan ng Ingat-Yaman',
      'services.c3Title': 'Buwis sa Ari-arian (Amilyar) at Treasury',
      'services.c3Desc': 'Pagbabayad ng Real Property Tax (Amilyar), pag-update ng Tax Declaration sa Assessor’s Office, at pagkuha ng Community Tax Certificate (Cedula).',
      'services.c4Tag': 'RHU at District Hospital',
      'services.c4Title': 'Serbisyong Pangkalusugan (RHU at EPDH Tayug)',
      'services.c4Desc': 'Pangunahing pangangalaga, bakuna para sa ina at anak, at TB-DOTS sa Tayug Health Center (Barangay D (Pob.)). 24/7 na emerhensiya at inpatient care sa Eastern Pangasinan District Hospital (EPDH, Brgy. Magallanes):',
      'services.c5Title': 'Serbisyong Panlipunan at Kagalingan',
      'services.c5Desc': 'Pag-isyu ng Senior Citizen ID (OSCA), PWD ID, Solo Parent ID, Certificate of Indigency, at Assistance to Individuals in Crisis Situations (AICS).',
      'services.c6Tag': 'Kaligtasan at Turismo',
      'services.c6Title': 'Emerhensiya at Turismo',
      'services.c6Desc1': 'Mabilis na access sa',
      'services.c6Link': '24/7 emergency at utility hotlines ng Tayug',
      'services.c6Desc2': ', mga abiso sa San Roque Dam / Agno River, at gabay sa Tayug Sunflower Eco-Park (Brgy. C. Lichauco) at pista ni San Patricio tuwing Marso 17.',

      'transparency.eyebrow': 'Bukas na Pananalapi · BLGF · COA · DPWH',
      'transparency.title': 'Dashboard ng Transparensiya: Badyet, DPWH at COA',
      'transparency.subtitle': 'Beripikadong talaang pinansyal ng Bayan ng Tayug, Metro Tayug Water District, at 21 barangay.',
      'transparency.kpi1Lbl': 'Taunang Badyet at AIP (CY 2026)',
      'transparency.kpi2Lbl': 'Taunang Kita (CY 2024)',
      'transparency.kpi2Sub': 'COA CY 2024 AFR (Gastos: ₱195.5M · Sobra: ₱31.3M)',
      'transparency.kpi3Lbl': 'Kabuuang Ari-arian (CY 2024)',
      'transparency.kpi3Sub': 'Pananagutan: ₱81.41M · Net Equity: ₱440.2M',
      'transparency.kpi4Val': '23 Tanggapan',
      'transparency.kpi4Lbl': 'Mga Sinusubaybayang Pampublikong Entidad',
      'transparency.kpi4Sub': 'LGU Tayug · Metro Tayug Water District · 21 Barangay',
      'transparency.tabBudget': 'Badyet 2026 at Procurement',
      'transparency.tabDpwh': 'Mapa ng DPWH Pangasinan 3rd DEO',
      'transparency.tabCoa': 'Mga Ulat ng Audit ng COA',
      'transparency.budgetTitle': 'Detalye ng Inaprubahang Taunang Badyet (CY 2026)',
      'transparency.budgetIntro': 'Inaprubahan sa pamamagitan ng Appropriation Ordinance No. 2025-001 (Nob. 17, 2025), SB Res. No. 2025-050, at Pangasinan Sangguniang Panlalawigan Res. No. 586-2026 (Mayo 11, 2026):',
      'transparency.budgetTotal': 'Kabuuang Taunang Badyet at AIP:',
      'transparency.budgetNta': 'National Tax Allotment (NTA):',
      'transparency.budgetDev': '20% Local Development Fund:',
      'transparency.budgetLdrrmf': '5% LDRRMF (Pondo sa Sakuna):',
      'transparency.procTitle': 'Opisyal na Portal ng Procurement at Lehislatura',
      'transparency.procDesc': 'Beripikahin ang mga pampublikong bidding, notice of award, at resolusyon ng Sangguniang Panlalawigan nang direkta mula sa opisyal na portal:',
      'transparency.btnPhilgeps': 'Mga Abiso sa PhilGEPS ↗',
      'transparency.btnSp': 'Mga Resolusyon ng SP Pangasinan ↗',
      'transparency.dpwhNoticeLabel': 'Paalala sa Mahigpit na Beripikasyon (Guardrail G1):',
      'transparency.dpwhNotice': 'Tanging mga tunay na Contract ID ng DPWH Pangasinan 3rd DEO na tahasang tumutukoy sa Tayug, Pangasinan at mga barangay nito ang nakalagay sa mapa. Tingnan ang live tenders sa',
      'transparency.focusMap': 'Ituon sa Mapa',
      'transparency.coa1Title': 'Bayan ng Tayug — Taunang Ulat ng Audit ng COA (AAR)',
      'transparency.coa1Desc': 'Opisyal na ulat ng audit at pinansyal na pahayag mula sa Commission on Audit Region I → Pangasinan → Municipalities → Tayug.',
      'transparency.coa1Btn': 'Buksan ang COA LGU Audit Portal ↗',
      'transparency.coa2Title': 'Metro Tayug Water District — Mga Ulat ng Audit ng COA',
      'transparency.coa2Desc': 'Mga ulat ng Commission on Audit para sa Metro Tayug Water District (Bonifacio St., Barangay B (Pob.), Tayug).',
      'transparency.coa2Btn': 'Buksan ang COA Water Districts Portal ↗',

      'barangays.title': 'Tuklasin ang 21 Barangay ng Tayug',
      'barangays.subtitle': 'I-click ang alinmang barangay sa mapa o pumili sa ibaba upang makita ang beripikadong datos ng PSA 2024 POPCEN, PSA 2020 CPH, at COMELEC Mayo 12, 2025 (Kabuuan: 45,476 · 45,241 · 31,945).',
      'barangays.loading': 'Naglo-load ng mapa ng 21 barangay…',
      'barangays.quickSelect': 'Mabilis na Pagpili ng Barangay',
      'barangays.pop24': 'Populasyon (PSA 2024)',
      'barangays.pop20': 'Populasyon (PSA 2020)',
      'barangays.voters25': 'Botante (COMELEC 2025)',
      'barangays.area': 'Tinatayang Sukat',
      'barangays.directions': 'Kumuha ng Direksyon sa Google Maps ↗',
      'barangays.urban': 'Urban na Barangay',
      'barangays.rural': 'Rural na Barangay',

      'gis.eyebrow': 'Beripikadong Koordinat ng OSM · 0 Out-of-Bounds POIs',
      'gis.title': 'Direktoryo ng mga Pasilidad (GIS)',
      'gis.subtitle': 'I-filter ang mga beripikadong tanggapan ng gobyerno, istasyon ng emerhensiya, ospital, paaralan ng DepEd, pook-pasyalan, at 21 barangay hall sa Tayug, Pangasinan.',
      'gis.countSuffix': 'beripikadong lokasyon',
      'gis.cat.All': 'Lahat',
      'gis.cat.Government': 'Gobyerno',
      'gis.cat.Emergency': 'Emerhensiya',
      'gis.cat.Health': 'Kalusugan',
      'gis.cat.Landmarks': 'Pook-Pasyalan',
      'gis.cat.Schools': 'Paaralan',
      'gis.cat.Barangay Halls': 'Barangay Hall',

      'weather.title': 'Lagay ng Panahon at Mapa ng Tayug',
      'weather.pill': 'Open-Meteo Live Telemetry',
      'weather.region': 'Rehiyon ng Ilocos (Rehiyon I) · Taas ~59 m asl',
      'weather.loading': 'Naglo-load ng lagay ng panahon…',
      'weather.humidity': 'Halumigmig',
      'weather.wind': 'Bilis ng Hangin',
      'weather.openMaps': 'Buksan sa Google Maps ↗',

      'landmarks.eyebrow': 'Pamana at Beripikadong Destinasyon · Guardrail G5',
      'landmarks.title': 'Kasaysayan at mga Kilalang Pook-Pasyalan',
      'landmarks.subtitle': 'Mula sa pagkakatatag noong 1817 at Pag-aalsang Colorum ng 1931 hanggang sa papel nito noong digmaan at makabagong eco-turismo.',
      'history.h1Title': 'Pagkakatatag ng Bayan',
      'history.h1Desc': 'Opisyal na itinatag bilang munisipyo; ipinagdiwang ang unang kapistahan ni San Patricio ng Ireland noong Marso 17, 1817.',
      'history.h2Title': 'Naisama sa Pangasinan',
      'history.h2Desc': 'Matapos magpalipat-lipat sa Nueva Ecija at Pangasinan, tuluyang naisama ang Tayug sa Pangasinan noong 1864.',
      'history.h3Title': 'Pag-aalsang Colorum',
      'history.h3Desc': 'Pag-aalsa ng mga magsasaka sa pamumuno ni Pedro Calosa laban sa kawalang-katarungan; ginugunita sa Monumento ni Pedro Calosa.',
      'history.h4Title': 'Kabisera Noong Digmaan',
      'history.h4Desc': 'Nagsilbing kabisera ng Pangasinan noong digmaan at lugar ng maagang paglaban ng gerilya sa pamumuno ni Lt. Severino Antiporda (Abril 1942).',
      'landmarks.l1Desc': 'Kilalang destinasyon ng agri-turismo sa Pangasinan na may mga bukirin ng sunflower, botanical maze, at hardin para sa pamilya.',
      'landmarks.l2Desc': 'Makasaysayang parokya sa ilalim ng Diyosesis ng Urdaneta at sentro ng taunang Kapistahan ng Patron tuwing Marso 17.',
      'landmarks.l3Title': 'Plaza ng Bayan at Tayug Municipal Hall',
      'landmarks.l3Desc': 'Sentro ng sibiko sa kahabaan ng Quezon Boulevard na pinag-iisa ang Munisipyo, Pampublikong Aklatan, People’s Park, at mga monumento nina Rizal at Bonifacio.',

      'leadership.eyebrow': 'COMELEC Mayo 12, 2025 · 100% ng Presinto Naiulat',
      'leadership.title': 'Mga Halal na Opisyal (2025–2028)',
      'leadership.subtitle': 'Punong bayan, mga konsehal ng Sangguniang Bayan, at kinatawan ng Ika-6 na Distrito na naglilingkod sa Tayug, Pangasinan (31,945 rehistradong botante).',
      'leadership.roleMayor': 'Alkalde ng Bayan',
      'leadership.roleViceMayor': 'Bise Alkalde ng Bayan',
      'leadership.roleRep': 'Kinatawan ng Ika-6 na Distrito',
      'leadership.sbTitle': 'Mga Miyembro ng Sangguniang Bayan (01–08)',

      'news.eyebrow': 'Sinuring RSS Feed · Opisyal na Abiso',
      'news.title': 'Lokal na Balita at Opisyal na Abiso',
      'news.subtitle': 'Awtomatikong sinuring balita tungkol sa Tayug kasama ang opisyal na mga abiso at ordinansa ng Pamahalaang Panlalawigan ng Pangasinan.',
      'news.loading': 'Naglo-load ng mga balita sa Tayug…',
      'news.channelsTitle': 'Opisyal na Daluyan ng Lalawigan at Lehislatura',
      'news.channelsDesc': 'Subaybayan ang mga beripikadong resolusyon ng Sangguniang Panlalawigan, ordinansa ng Tayug, at ulat ng panahon mula sa Agno River / PAGASA.',
      'news.btnSp': 'Mga Abiso ng SP Pangasinan ↗',
      'news.btnPagasa': 'Mga Abiso ng DOST-PAGASA ↗',

      'hotlines.eyebrow': 'Isang Pindot na Beripikadong Numero · Guardrail G6',
      'hotlines.title': 'Direktoryo ng Emergency at Utility Hotlines',
      'hotlines.subtitle': 'Beripikadong numero ng emerhensiya, ospital, at mga utility na nagseserbisyo sa Tayug, Pangasinan (Area Code 075).',
      'hotlines.h1Tag': '24/7 Sakuna at Pagsagip',
      'hotlines.h1Desc': 'Pambansang emergency dispatch at 24/7 na operasyon ng PDRRMO na nakikipag-ugnayan sa Tayug MDRRMO.',
      'hotlines.call911': 'Tumawag sa 911',
      'hotlines.h2Tag': 'Tulong ng Pulisya',
      'hotlines.h3Tag': 'Bumbero at Pagsagip',
      'hotlines.h4Tag': 'Ospital ng Distrito',
      'hotlines.h5Tag': 'Kooperatiba ng Kuryente',
      'hotlines.h5Desc': 'Pag-uulat ng brownout, substation dispatch, at serbisyo sa konsyumer para sa Tayug.',
      'hotlines.h6Tag': 'Serbisyo ng Tubig',
      'hotlines.h6Desc': 'Bonifacio St., Barangay B (Pob.), Tayug 2445 · Walk-in customer service at bayaran (Lun–Biy, 8:00 AM – 5:00 PM). GOCC na sinusuri ng COA.',
      'hotlines.viewMap': 'Tingnan ang Mapa ng Opisina ↗',

      'contact.dirTag': 'Direktoryo ng Munisipyo',
      'contact.dirTitle': 'Tayug Municipal Hall',
      'contact.addressLbl': 'Address:',
      'contact.hoursLbl': 'Oras ng Opisina:',
      'contact.hoursVal': 'Lunes – Biyernes, 8:00 AM – 5:00 PM (PST)',
      'contact.numbersLbl': 'Mahahalagang Beripikadong Numero:',
      'contact.stewardTag': 'Pangangalaga ng Datos ng Komunidad',
      'contact.stewardTitle': 'Tumulong Panatilihing Tumpak ang BetterTayug',
      'contact.stewardDesc': 'May nakitang lumang hotline, bagong ordinansa, o kontrata ng DPWH sa Tayug? I-highlight ang anumang teksto sa pahinang ito para sa Highlight-to-Report, o magpadala ng beripikadong link sa aming mga boluntaryo.',
      'contact.btnEmail': 'Mag-email sa volunteer@bettertayug.org',
      'contact.btnIssue': 'Magbukas ng GitHub Issue ↗',

      'volunteer.pill': '100% Open Source · Boluntaryong Civic Tech',
      'volunteer.title': 'Gastos sa mga mamamayan ng Tayug, Pangasinan: ₱0',
      'volunteer.desc': 'Ang BetterTayug (bettertayug.org) ay malayang binuo at pinananatili ng mga boluntaryo para sa mga Tayugenian—walang pondo mula sa buwis, pinapatakbo ng beripikadong pampublikong datos.',
      'volunteer.btnGithub': 'Tingnan ang Source sa GitHub ↗',

      'footer.about': 'Malayang open-source na civic portal na binuo ng mga boluntaryo para sa mga Tayugenian. Lahat ng datos, badyet, at hotline ay beripikado mula sa opisyal na talaan.',
      'footer.linksTitle': 'Mabilis na mga Link',
      'footer.linkAbout': 'Tungkol sa Tayug at Demograpiya',
      'footer.linkServices': 'Mga Serbisyo ng Mamamayan',
      'footer.linkTransparency': 'Transparensiya sa Badyet, DPWH at COA',
      'footer.linkBarangays': '21-Barangay Voronoi Explorer',
      'footer.linkGis': 'Direktoryo ng GIS ng Bayan',
      'footer.linkHotlines': '24/7 Emergency Hotlines',
      'footer.sourcesTitle': 'Opisyal na Pinagmulan at Komunidad',
      'footer.srcComelec': 'Mga Resulta ng COMELEC 2025 ↗',
      'footer.srcOffline': 'Offline na Pahina ng Emergency Hotlines',
      'footer.volNotice': 'Paunawa ng Boluntaryo para sa mga Tayugenian',
      'footer.copyright': '© BetterTayug (bettertayug.org) · MIT Licensed Civic Initiative · Hindi opisyal na website ng LGU',

      'volModal.title': 'Binuo para sa mga Tayugenian, ng mga Boluntaryo',
      'volModal.desc': 'Ang BetterTayug ay isang ₱0 na civic portal na pinananatili ng komunidad para sa mga Tayugenian. Tulungan kaming panatilihing tumpak ang mga profile ng barangay, ordinansa, at hotline sa pagpapadala ng update sa',

      'searchModal.label': 'Maghanap sa Portal ng Tayug',
      'searchModal.placeholder': 'Maghanap ng 21 barangay, opisyal, serbisyo, paaralan, o hotline…'
    },

    ilo: {
      'a11y.skip': 'Laktawan a mapan iti kangrunaan a linaon',
      'common.loading': 'Agkarkarga…',
      'common.close': 'Iserra',

      'hotlineBar.label': '24/7 a Hotline',
      'hotlineBar.emergency': 'Emerhensia: 911',

      'nav.about': 'Maipapan',
      'nav.services': 'Serbisio',
      'nav.transparency': 'Transparensia',
      'nav.barangays': 'Dagiti Barangay',
      'nav.gis': 'Mapa ti GIS',
      'nav.leadership': 'Panguloen',
      'nav.hotlines': 'Dagiti Hotline',
      'nav.search': 'Biroken',

      'infoBar.weather': 'Tiempo',

      'hero.pill': 'Umuna a Klase nga Ili · Daya a Pangasinan · ZIP 2445',
      'hero.title': 'Naragsak nga Isasangbay iti Tayug, Pangasinan',
      'hero.subtitle': 'Pakasaritaan a sentro ti komersio iti daya a Pangasinan iti sakaanan ti Caraballo ken pagtaengan ti Tayug Sunflower Eco-Park. Beripikado a serbisio publiko, datos dagiti 21 a barangay, badyet, ken 24/7 a hotline.',
      'hero.searchLabel': 'Biroken dagiti serbisio, barangay, opisial, wenno hotline',
      'hero.searchPlaceholder': 'Biroken ti barangay (kas. Trenchera, C. Lichauco), permit, opisial, wenno hotline…',
      'hero.ctaServices': 'Kitaen Dagiti Serbisio',
      'hero.ctaTransparency': 'Badyet ken Proyekto ti DPWH',

      'about.eyebrow': 'PSGC 0105543000 · Maika-6 a Distrito ti Pangasinan',
      'about.title': 'Maipapan iti Ili ti Tayug',
      'about.subtitle': 'Ti Tayug (Baley na Tayug · Ili ti Tayug · Bayan ng Tayug) ket umuna a klase nga ili iti daya a Pangasinan iti asideg ti sakaanan ti Banbantay Caraballo—kabeddengna ti San Nicolas, Natividad, San Quintin, Santa Maria, Asingan, ken San Manuel. Agserserbi a sentro ti komersio ken agrikultura, nalatak ti Tayug iti nabaknang a pakasaritaanna (naipasdek idi 1817; nagbalin a kabisera ti probinsia idi 1941 ken 1945) ken ti Tayug Sunflower Eco-Park idiay Brgy. C. Lichauco.',

      'stats.popLabel': 'Populasion (2024)',
      'stats.popSource': 'PSA 2024 POPCEN (45,241 idi PSA 2020 CPH · 13,055 a sangakabbalayan)',
      'stats.brgyLabel': 'Opisial a Barangay',
      'stats.brgySource': 'DILG / PSA PSGC 0105543000 (4 a Poblacion, 17 a barangay)',
      'stats.areaLabel': 'Kalawa ti Daga',
      'stats.areaSource': 'PSA / NAMRIA (19.78 sq mi · 0.94% ti Pangasinan)',
      'stats.classValue': 'Umuna a Klase',
      'stats.classLabel': 'Klasipikasion ti Sapul',
      'stats.classSource': 'RA 11964 / DOF DO 074-2024 (nairuar Nob 5, 2024; epektibo Ene 1, 2025)',
      'stats.densityLabel': 'Kapusek ti Populasion',
      'stats.densitySource': 'Nakarkulo 45,476 ÷ 51.24 km² (9.24% a PSA poverty rate idi 2023)',

      'mayors.eyebrow': 'Beripikado a Rekord ti COMELEC',
      'mayors.title': 'Pakasaritaan Dagiti Mayor ti Tayug',
      'mayors.subtitle': 'Dagiti opisial a mayor ti ili ti Tayug, Pangasinan nga addaan iti eksakto a termino manipud iti COMELEC (2001–2028).',
      'mayors.item1Desc': 'Agdama a Mayor ti Ili · Nabutosan manen idi Mayo 12, 2025 (17,354 a butos, Lakas-CMD)',
      'mayors.item1Term': '2022–2028 (Agdama)',
      'mayors.item2Desc': 'Mayor ti Ili · Nabutosan idi Mayo 13, 2019 (18,003 a butos, NPC)',
      'mayors.item3Desc': 'Mayor ti Ili · Dua nga agsasaruno a termino (2013–2016, 2016–2019)',
      'mayors.item4Desc': 'Mayor ti Ili · Tallo nga agsasaruno a termino (2004–2007, 2007–2010, 2010–2013)',
      'mayors.item5Desc': 'Mayor ti Ili · Nabutosan idi Mayo 14, 2001',

      'visit.pill': 'Giya iti Panagbisita iti Munisipio',
      'visit.title': 'Panagbisita iti Tayug Municipal Hall',
      'visit.desc': 'Address: Quezon Boulevard, Barangay D (Pob.), Tayug, Pangasinan 2445 · Oras ti Opisina: Lunes – Biernes, 8:00 AM – 5:00 PM (malaksid kadagiti holiday). Mangitugot iti balido a government ID ken barangay clearance para kadagiti transaksion iti civil registry, BPLO, ken treasury.',
      'visit.ctaGuides': 'Kitaen Dagiti Giya ti Umili',
      'visit.ctaPortal': 'Portal ti Probinsia ti Pangasinan ↗',

      'services.eyebrow': 'Giya dagiti Umili · Lun–Bier 8:00 AM – 5:00 PM',
      'services.title': 'Dagiti Serbisio ti Ili ken Giya dagiti Umili',
      'services.subtitle': 'Napapateg nga opisina ti munisipio, kasapulan a dokumento, ken serbisio publiko iti Tayug, Pangasinan.',
      'services.c1Tag': 'Opisina ti Civil Registrar',
      'services.c1Title': 'Rehistro Sibil (Civil Registry)',
      'services.c1Desc': 'Certified true copy ken panagparehistro ti Birth, Marriage, ken Death certificate, aplikasion ti Marriage License, ken panagkorehir babaen ti RA 9048 / RA 10172 iti Tayug Municipal Hall (Barangay D (Pob.)).',
      'services.c2Title': 'Permit ti Negosio ken Lisensia',
      'services.c2Desc': 'Baro ken tinawen a panagpabaro ti Mayor’s Permit, beripikasion ti DTI/SEC, Barangay Business Clearance, Sanitary Permit, ken BFP Fire Safety Inspection Certificate (FSIC).',
      'services.c3Tag': 'Opisina ti Tesorero',
      'services.c3Title': 'Buis ti Daga (Amilyar) ken Treasury',
      'services.c3Desc': 'Panagbayad ti Real Property Tax (Amilyar), panagpabaro ti Tax Declaration iti Assessor’s Office, ken panagala ti Community Tax Certificate (Cedula).',
      'services.c4Tag': 'RHU ken District Hospital',
      'services.c4Title': 'Serbisio ti Salun-at (RHU ken EPDH Tayug)',
      'services.c4Desc': 'Umuna a panagagas, bakuna para kadagiti inna ken ubbing, ken TB-DOTS idiay Tayug Health Center (Barangay D (Pob.)). 24/7 nga emerhensia ken panagpaagas idiay Eastern Pangasinan District Hospital (EPDH, Brgy. Magallanes):',
      'services.c5Title': 'Serbisio Sosial ken Pagimbagan',
      'services.c5Desc': 'Panangited ti Senior Citizen ID (OSCA), PWD ID, Solo Parent ID, Certificate of Indigency, ken Assistance to Individuals in Crisis Situations (AICS).',
      'services.c6Tag': 'Kinatalged ken Turismo',
      'services.c6Title': 'Emerhensia ken Turismo',
      'services.c6Desc1': 'Napardas a pananggun-od kadagiti',
      'services.c6Link': '24/7 emergency ken utility hotlines ti Tayug',
      'services.c6Desc2': ', pakdaar iti San Roque Dam / Karayan Agno, ken giya iti Tayug Sunflower Eco-Park (Brgy. C. Lichauco) ken piesta ni San Patricio tunggal Marso 17.',

      'transparency.eyebrow': 'Silulukat a Pinansial · BLGF · COA · DPWH',
      'transparency.title': 'Dashboard ti Transparensia: Badyet, DPWH ken COA',
      'transparency.subtitle': 'Beripikado a rekord pinansial ti Ili ti Tayug, Metro Tayug Water District, ken 21 a barangay.',
      'transparency.kpi1Lbl': 'Tinawen a Badyet ken AIP (CY 2026)',
      'transparency.kpi2Lbl': 'Tinawen a Sapul (CY 2024)',
      'transparency.kpi2Sub': 'COA CY 2024 AFR (Gastos: ₱195.5M · Sobra: ₱31.3M)',
      'transparency.kpi3Lbl': 'Dagup a Sanikua (CY 2024)',
      'transparency.kpi3Sub': 'Utang/Pannakaisagmak: ₱81.41M · Net Equity: ₱440.2M',
      'transparency.kpi4Val': '23 nga Opisina',
      'transparency.kpi4Lbl': 'Masipsiput a Publiko nga Entidad',
      'transparency.kpi4Sub': 'LGU Tayug · Metro Tayug Water District · 21 a Barangay',
      'transparency.tabBudget': 'Badyet 2026 ken Procurement',
      'transparency.tabDpwh': 'Mapa ti DPWH Pangasinan 3rd DEO',
      'transparency.tabCoa': 'Tinawen a Report ti COA',
      'transparency.budgetTitle': 'Detalye ti Naaprubaran a Tinawen a Badyet (CY 2026)',
      'transparency.budgetIntro': 'Naaprubaran babaen ti Appropriation Ordinance No. 2025-001 (Nob. 17, 2025), SB Res. No. 2025-050, ken Pangasinan Sangguniang Panlalawigan Res. No. 586-2026 (Mayo 11, 2026):',
      'transparency.budgetTotal': 'Dagup a Tinawen a Badyet ken AIP:',
      'transparency.budgetNta': 'National Tax Allotment (NTA):',
      'transparency.budgetDev': '20% Local Development Fund:',
      'transparency.budgetLdrrmf': '5% LDRRMF (Pondo iti Didigra):',
      'transparency.procTitle': 'Opisial a Portal ti Procurement ken Lehislatura',
      'transparency.procDesc': 'Beripikaren dagiti publiko a bidding, notice of award, ken resolusion ti Sangguniang Panlalawigan a direkta manipud kadagiti opisial a portal:',
      'transparency.btnPhilgeps': 'Dagiti Pakdaar iti PhilGEPS ↗',
      'transparency.btnSp': 'Dagiti Resolusion ti SP Pangasinan ↗',
      'transparency.dpwhNoticeLabel': 'Pakdaar iti Nainget a Beripikasion (Guardrail G1):',
      'transparency.dpwhNotice': 'Dagiti laeng pudno a Contract ID ti DPWH Pangasinan 3rd DEO a nalawag a manginagan iti Tayug, Pangasinan ken dagiti barangayna ti nakamapa. Kitaen dagiti live tender idiay',
      'transparency.focusMap': 'Ipokus iti Mapa',
      'transparency.coa1Title': 'Ili ti Tayug — Tinawen a Report ti Audit ti COA (AAR)',
      'transparency.coa1Desc': 'Opisial a report ti audit ken pinansial a kasuratan manipud iti Commission on Audit Region I → Pangasinan → Municipalities → Tayug.',
      'transparency.coa1Btn': 'Luktan ti COA LGU Audit Portal ↗',
      'transparency.coa2Title': 'Metro Tayug Water District — Dagiti Report ti COA',
      'transparency.coa2Desc': 'Dagiti report ti Commission on Audit para iti Metro Tayug Water District (Bonifacio St., Barangay B (Pob.), Tayug).',
      'transparency.coa2Btn': 'Luktan ti COA Water Districts Portal ↗',

      'barangays.title': 'Sukisoken Dagiti 21 a Barangay ti Tayug',
      'barangays.subtitle': 'I-click ti aniaman a barangay iti mapa wenno agpili iti baba tapno makita ti beripikado a datos ti PSA 2024 POPCEN, PSA 2020 CPH, ken COMELEC Mayo 12, 2025 (Dagup: 45,476 · 45,241 · 31,945).',
      'barangays.loading': 'Agkarkarga ti mapa dagiti 21 a barangay…',
      'barangays.quickSelect': 'Napardas a Panagpili ti Barangay',
      'barangays.pop24': 'Populasion (PSA 2024)',
      'barangays.pop20': 'Populasion (PSA 2020)',
      'barangays.voters25': 'Botante (COMELEC 2025)',
      'barangays.area': 'Tinataya a Kalawa',
      'barangays.directions': 'Agala ti Direksion iti Google Maps ↗',
      'barangays.urban': 'Urban a Barangay',
      'barangays.rural': 'Rural a Barangay',

      'gis.eyebrow': 'Beripikado a Koordinat ti OSM · 0 Out-of-Bounds POIs',
      'gis.title': 'Direktorio ti Mapa ken Pasilidad (GIS)',
      'gis.subtitle': 'I-filter dagiti beripikado nga opisina ti gobierno, estasion ti emerhensia, ospital, pagadalan ti DepEd, pasyaran, ken amin a 21 a barangay hall iti Tayug, Pangasinan.',
      'gis.countSuffix': 'beripikado a lokasion',
      'gis.cat.All': 'Amin',
      'gis.cat.Government': 'Gobierno',
      'gis.cat.Emergency': 'Emerhensia',
      'gis.cat.Health': 'Salun-at',
      'gis.cat.Landmarks': 'Pasyaran',
      'gis.cat.Schools': 'Pagadalan',
      'gis.cat.Barangay Halls': 'Barangay Hall',

      'weather.title': 'Tiempo Ita ken Mapa ti Tayug',
      'weather.pill': 'Open-Meteo Live Telemetry',
      'weather.region': 'Rehion ti Ilocos (Rehion I) · Kangato ~59 m asl',
      'weather.loading': 'Agkarkarga ti kasasaad ti tiempo…',
      'weather.humidity': 'Alibungubong (Humidity)',
      'weather.wind': 'Kapardas ti Angin',
      'weather.openMaps': 'Luktan iti Google Maps ↗',

      'landmarks.eyebrow': 'Tawid ken Beripikado a Pasyaran · Guardrail G5',
      'landmarks.title': 'Pakasaritaan ken Dagiti Pasyaran',
      'landmarks.subtitle': 'Manipud iti pannakaipasdekna idi 1817 ken ti Yaalsa a Colorum idi 1931 agingga iti akemna idi gubat ken ti moderno nga eco-turismo.',
      'history.h1Title': 'Pannakaipasdek ti Ili',
      'history.h1Desc': 'Opisial a nabukel kas munisipio; narambakan ti umuna a piesta ni San Patricio ti Ireland idi Marso 17, 1817.',
      'history.h2Title': 'Naitipon iti Pangasinan',
      'history.h2Desc': 'Kalpasan ti panagbalbaliwna iti nagbaetan ti Nueva Ecija ken Pangasinan, nagbalin a permanente a paset ti Pangasinan ti Tayug idi 1864.',
      'history.h3Title': 'Yaalsa a Colorum',
      'history.h3Desc': 'Yaalsa dagiti mannalon nga indauluan ni Pedro Calosa maibusor iti kinaawan hustisia; malaglagip iti Monumento ni Pedro Calosa.',
      'history.h4Title': 'Kabisera Idi Gubat',
      'history.h4Desc': 'Nagserbi a kabisera ti Pangasinan idi gubat ken lugar ti nasapa a panaglaban dagiti gerilia babaen ken Lt. Severino Antiporda (Abril 1942).',
      'landmarks.l1Desc': 'Nalatak a pagpasyaran ti agri-turismo iti Pangasinan nga addaan iti mulmula a sunflower, botanical maze, ken hardin para iti pamilia.',
      'landmarks.l2Desc': 'Pakasaritaan a parokia ti Katoliko iti babaen ti Diyosesis ti Urdaneta ken sentro ti tinawen a Piesta ti Patron tunggal Marso 17.',
      'landmarks.l3Title': 'Plasa ti Ili ken Tayug Municipal Hall',
      'landmarks.l3Desc': 'Sentro ti sibiko iti igid ti Quezon Boulevard a mangpagkaykaysa iti Munisipio, Publiko a Biblioteka, People’s Park, ken dagiti monumento da Rizal ken Bonifacio.',

      'leadership.eyebrow': 'COMELEC Mayo 12, 2025 · 100% a Presinto Naireport',
      'leadership.title': 'Dagiti Nabutosan nga Opisial (2025–2028)',
      'leadership.subtitle': 'Mayor ti ili, dagiti konsehal ti Sangguniang Bayan, ken pannakabagi ti Maika-6 a Distrito nga agserserbi iti Tayug, Pangasinan (31,945 a rehistrado a botante).',
      'leadership.roleMayor': 'Mayor ti Ili',
      'leadership.roleViceMayor': 'Bise Mayor ti Ili',
      'leadership.roleRep': 'Pannakabagi ti Maika-6 a Distrito',
      'leadership.sbTitle': 'Dagiti Kameng ti Sangguniang Bayan (01–08)',

      'news.eyebrow': 'Nasukimat nga RSS Feed · Opisial a Pakdaar',
      'news.title': 'Lokal a Damag ken Opisial a Pakdaar',
      'news.subtitle': 'Awtomatiko a nasukimat a damdamag maipapan iti Tayug a kadua dagiti opisial a pakdaar ken ordinansa ti Gobierno Probinsial ti Pangasinan.',
      'news.loading': 'Agkarkarga dagiti damag iti Tayug…',
      'news.channelsTitle': 'Opisial a Pagdamagan ti Probinsia ken Lehislatura',
      'news.channelsDesc': 'Suroten dagiti beripikado a resolusion ti Sangguniang Panlalawigan, ordinansa ti Tayug, ken pakdaar ti tiempo manipud iti Karayan Agno / PAGASA.',
      'news.btnSp': 'Dagiti Pakdaar ti SP Pangasinan ↗',
      'news.btnPagasa': 'Dagiti Pakdaar ti DOST-PAGASA ↗',

      'hotlines.eyebrow': 'Maysa a Pindot a Beripikado a Numero · Guardrail G6',
      'hotlines.title': 'Direktorio dagiti Emergency ken Utility Hotlines',
      'hotlines.subtitle': 'Beripikado a numero ti emerhensia, ospital, ken utility nga agserserbi iti Tayug, Pangasinan (Area Code 075).',
      'hotlines.h1Tag': '24/7 Didigra ken Panangisalakan',
      'hotlines.h1Desc': 'Nasional nga emergency dispatch ken 24/7 nga operasion ti PDRRMO a makitinnulong iti Tayug MDRRMO.',
      'hotlines.call911': 'Tawagan ti 911',
      'hotlines.h2Tag': 'Tulong ti Pulisia',
      'hotlines.h3Tag': 'Bumbero ken Panangisalakan',
      'hotlines.h4Tag': 'Ospital ti Distrito',
      'hotlines.h5Tag': 'Kooperatiba ti Koriente',
      'hotlines.h5Desc': 'Panagireport ti brownout, substation dispatch, ken serbisio kadagiti konsiumer ti Tayug.',
      'hotlines.h6Tag': 'Serbisio ti Danum',
      'hotlines.h6Desc': 'Bonifacio St., Barangay B (Pob.), Tayug 2445 · Walk-in customer service ken pagbayadan (Lun–Bier, 8:00 AM – 5:00 PM). GOCC a sinukimat ti COA.',
      'hotlines.viewMap': 'Kitaen ti Mapa ti Opisina ↗',

      'contact.dirTag': 'Direktorio ti Munisipio',
      'contact.dirTitle': 'Tayug Municipal Hall',
      'contact.addressLbl': 'Address:',
      'contact.hoursLbl': 'Oras ti Opisina:',
      'contact.hoursVal': 'Lunes – Biernes, 8:00 AM – 5:00 PM (PST)',
      'contact.numbersLbl': 'Napapateg a Beripikado a Numero:',
      'contact.stewardTag': 'Panangaywan iti Datos ti Komunidad',
      'contact.stewardTitle': 'Tumulong a Mangtaginayon a Pudno ti BetterTayug',
      'contact.stewardDesc': 'Adda nakitam a daan a hotline, baro nga ordinansa, wenno kontrata ti DPWH para iti Tayug? I-highlight ti aniaman a teksto ditoy para iti Highlight-to-Report, wenno mangipatulod iti beripikado a link kadagiti boluntariomi.',
      'contact.btnEmail': 'Ag-email iti volunteer@bettertayug.org',
      'contact.btnIssue': 'Agilukat ti GitHub Issue ↗',

      'volunteer.pill': '100% Open Source · Boluntario a Civic Tech',
      'volunteer.title': 'Gastos kadagiti umili ti Tayug, Pangasinan: ₱0',
      'volunteer.desc': 'Ti BetterTayug (bettertayug.org) ket wayawaya a binukel ken tartarimaanen dagiti boluntario para kadagiti Tayugenian—awan buis a nausar, agpannuray iti beripikado a datos publiko.',
      'volunteer.btnGithub': 'Kitaen ti Source iti GitHub ↗',

      'footer.about': 'Wayawaya nga open-source a civic portal a binukel dagiti boluntario para kadagiti Tayugenian. Amin a datos, badyet, ken hotline ket beripikado manipud kadagiti opisial a rekord.',
      'footer.linksTitle': 'Napardas a Link',
      'footer.linkAbout': 'Maipapan iti Tayug ken Demograpia',
      'footer.linkServices': 'Dagiti Serbisio dagiti Umili',
      'footer.linkTransparency': 'Transparensia iti Badyet, DPWH ken COA',
      'footer.linkBarangays': '21-Barangay Voronoi Explorer',
      'footer.linkGis': 'Direktorio ti GIS ti Ili',
      'footer.linkHotlines': '24/7 Emergency Hotlines',
      'footer.sourcesTitle': 'Opisial a Nagtaudan ken Komunidad',
      'footer.srcComelec': 'Dagiti Resulta ti COMELEC 2025 ↗',
      'footer.srcOffline': 'Offline a Panid ti Emergency Hotlines',
      'footer.volNotice': 'Pakdaar dagiti Boluntario para kadagiti Tayugenian',
      'footer.copyright': '© BetterTayug (bettertayug.org) · MIT Licensed Civic Initiative · Saan nga opisial a website ti LGU',

      'volModal.title': 'Binukel para kadagiti Tayugenian, babaen kadagiti Boluntario',
      'volModal.desc': 'Ti BetterTayug ket ₱0 a civic portal a tartarimaanen ti komunidad para kadagiti Tayugenian. Tulongandakami a mangtaginayon a pudno dagiti profile ti barangay, ordinansa, ken hotline babaen ti panangipatulod ti update iti',

      'searchModal.label': 'Biroken iti Portal ti Tayug',
      'searchModal.placeholder': 'Biroken dagiti 21 a barangay, opisial, serbisio, pagadalan, wenno hotline…'
    }
  };

  let currentLang = 'en';

  function t(key, fallback) {
    const pack = DICT[currentLang] || DICT.en;
    if (Object.prototype.hasOwnProperty.call(pack, key)) return pack[key];
    if (Object.prototype.hasOwnProperty.call(DICT.en, key)) return DICT.en[key];
    return fallback !== undefined ? fallback : key;
  }

  function applyLang(lang) {
    currentLang = DICT[lang] ? lang : 'en';
    const pack = DICT[currentLang];
    document.documentElement.lang = currentLang === 'fil' ? 'tl' : currentLang === 'ilo' ? 'ilo' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(pack, key)) {
        el.textContent = pack[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && Object.prototype.hasOwnProperty.call(pack, key)) {
        el.setAttribute('placeholder', pack[key]);
      }
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (key && Object.prototype.hasOwnProperty.call(pack, key)) {
        el.setAttribute('title', pack[key]);
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    try {
      localStorage.setItem('bettertayug-lang', currentLang);
    } catch (_) {}

    document.dispatchEvent(new CustomEvent('tayug:langchange', { detail: { lang: currentLang } }));
  }

  window.betterTayugI18n = {
    getLang: () => currentLang,
    setLang: applyLang,
    t
  };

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
