(function () {
  const CONFIG = window.IRIS_SITE_CONFIG || {};
  const BUSINESS = CONFIG.business || {};
  const PRICING = CONFIG.pricing || {};
  const COPY = CONFIG.copy || {};
  const HERO_SLIDES = CONFIG.heroSlides || [];
  const DESTINATIONS = CONFIG.destinations || [];
  const EXPEDITIONS = CONFIG.expeditions || [];
  const PLANNER_CONFIG = CONFIG.planner || {};
  const CULTURE = CONFIG.culture || {};
  const GER_ETIQUETTE_RULES = CULTURE.etiquetteRules || [];
  const GER_ANATOMY = CULTURE.gerAnatomy || [];
  const NOMADIC_FOODS = CULTURE.nomadicFoods || [];
  const FESTIVALS = CONFIG.festivals || [];
  const VISA_COUNTRIES = CONFIG.visaCountries || [];
  const STAFF_MEMBERS = CONFIG.staff || [];
  const ACHIEVEMENTS = CONFIG.achievements || [];
  const REVIEWS = CONFIG.reviews || [];
  const FAQS = CONFIG.faqs || [];

  const IRIS = window.IRIS || {};
  const icon = IRIS.icon;
  const soundscape = IRIS.soundscape;

  const CURRENCY_RATES = PRICING.mntExchangeRates || {
    USD: 3450,
    EUR: 3750,
    GBP: 4420,
    CNY: 485,
    JPY: 23,
    KRW: 2.55
  };

  function getUsdRate() {
    return CURRENCY_RATES.USD || 3450;
  }

  function detectInitialLanguage() {
    try {
      const saved = localStorage.getItem('gomongolia_lang');
      if (saved === 'en' || saved === 'ja' || saved === 'mn') return saved;
      const navLang = (navigator.language || '').toLowerCase();
      if (navLang.startsWith('ja')) return 'ja';
      if (navLang.startsWith('mn')) return 'mn';
    } catch (e) {
      // ignore storage errors
    }
    return 'en';
  }

  const state = {
    language: detectInitialLanguage(),
    mobileMenuOpen: false,
    currentSlide: 0,
    isPaused: false,
    isPlayingAudio: false,
    failedSlideImages: {},
    failedDestImages: {},
    selectedDestFilter: 'All',
    activeExpeditionId: (EXPEDITIONS[0] && EXPEDITIONS[0].id) || '',
    expandedDay: 1,
    plannerDuration: 8,
    plannerStyle: '4x4',
    plannerRegions: ['Gobi', 'Central Steppe'],
    plannerMonth: 'July',
    cultureTab: 'etiquette',
    foreignAmount: 100,
    currency: 'USD',
    visaSearch: '',
    selectedDestinationId: null,
    copiedCoords: false,
    copiedAddress: false,
    copiedChannelId: '',
    expandedFaqId: (FAQS[0] && FAQS[0].items && FAQS[0].items[0] && FAQS[0].items[0].id) || '',
    contactSubmitted: false,
    contactSubmitting: false,
    contactStatusMode: '',
    contactRef: '',
    contactForm: {
      name: '',
      email: '',
      subject: 'General Expedition Inquiry',
      message: ''
    },
    bookingOpen: false,
    bookingStep: 'form',
    bookingSubmitting: false,
    bookingStatusMode: '',
    bookingTour: '',
    bookingDate: '2026-07-10',
    bookingTravelers: 2,
    bookingLodging: 'ger-standard',
    bookingName: '',
    bookingEmail: '',
    bookingPhone: '',
    bookingNotes: '',
    bookingRef: ''
  };

  let slideTimer = null;
  let copyAddrTimer = null;
  let copyCoordsTimer = null;
  let copyChannelTimer = null;

  function isSafeHref(url) {
    if (!url || typeof url !== 'string') return false;
    return /^(https?:|mailto:|tel:|viber:)/i.test(url.trim());
  }

  function copyTextSafely(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(function () {});
      return;
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', '');
      ta.style.position = 'absolute';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) {
      // ignore fallback errors
    }
  }

  function getNotificationEmails() {
    if (Array.isArray(BUSINESS.notificationEmails) && BUSINESS.notificationEmails.length > 0) {
      return BUSINESS.notificationEmails.filter(Boolean);
    }
    return [BUSINESS.email || 'info@iristours.mn'];
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
  }

  function buildMailtoFallbackUrl(payload) {
    const recipients = getNotificationEmails().join(',');
    const subjectPrefix = payload.type === 'booking'
      ? `[IRIS TOURS Booking ${payload.reference}] ${payload.tourOrSubject}`
      : `[IRIS TOURS Inquiry ${payload.reference}] ${payload.tourOrSubject}`;
    const lines = [
      `Reference: ${payload.reference}`,
      `Type: ${payload.type === 'booking' ? 'Expedition Booking Inquiry' : 'Contact Message'}`,
      `Name: ${payload.name}`,
      `Email: ${payload.email}`
    ];
    if (payload.phone) lines.push(`Phone / Messaging: ${payload.phone}`);
    if (payload.tourOrSubject) lines.push(`${payload.type === 'booking' ? 'Tour / Region' : 'Subject'}: ${payload.tourOrSubject}`);
    if (payload.departureDate) lines.push(`Departure Date: ${payload.departureDate}`);
    if (payload.travelers) lines.push(`Travelers: ${payload.travelers}`);
    if (payload.lodging) lines.push(`Lodging: ${payload.lodging}`);
    if (payload.message) {
      lines.push('');
      lines.push('Message:');
      lines.push(payload.message);
    }
    return `mailto:${recipients}?subject=${encodeURIComponent(subjectPrefix)}&body=${encodeURIComponent(lines.join('\n'))}`;
  }

  async function sendInquiryWebhook(payload, honeypotValue) {
    if (honeypotValue && String(honeypotValue).trim() !== '') {
      return { ok: true, spam: true };
    }
    const webhookUrl = String(BUSINESS.inquiryWebhookUrl || '').trim();
    if (!webhookUrl || !/^https:\/\/script\.google\.com\//i.test(webhookUrl)) {
      return { ok: false, mode: 'pending' };
    }
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(function () { controller.abort(); }, 12000) : null;
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined
      });
      if (timeoutId) clearTimeout(timeoutId);
      if (!response.ok) return { ok: false, mode: 'error' };
      try {
        const result = await response.json();
        if (result && result.ok === false) return { ok: false, mode: 'error' };
      } catch (parseErr) {
        // opaque/non-JSON 200 treated as delivered
      }
      return { ok: true };
    } catch (err) {
      if (timeoutId) clearTimeout(timeoutId);
      return { ok: false, mode: 'error' };
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pickText(val, lang) {
    const activeLang = lang || state.language;
    if (typeof val === 'string') return val;
    if (Array.isArray(val)) return val;
    if (val && typeof val === 'object') {
      return val[activeLang] || val.en || val.ja || val.mn || '';
    }
    return '';
  }

  function t() {
    return COPY[state.language] || COPY.en || {};
  }

  function getByPath(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj);
  }

  function getDestDisplayName(dest) {
    if (state.language === 'ja' && dest.japaneseName) return dest.japaneseName;
    if (state.language === 'mn' && dest.mongolianName) return dest.mongolianName;
    return dest.name || dest.mongolianName || '';
  }

  function applyStaticTranslations() {
    const dict = t();
    const enDict = COPY.en || {};
    document.documentElement.lang = state.language;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const path = el.getAttribute('data-i18n');
      const val = getByPath(dict, path);
      const fallback = getByPath(enDict, path);
      const text = val !== undefined ? val : fallback;
      if (text) el.textContent = text;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const path = el.getAttribute('data-i18n-placeholder');
      const val = getByPath(dict, path);
      const fallback = getByPath(enDict, path);
      const text = val !== undefined ? val : fallback;
      if (text) el.setAttribute('placeholder', text);
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === state.language);
    });

    // Hydrate brand identity from site-config.js
    if (BUSINESS.brandName) {
      document.querySelectorAll('[data-brand-name]').forEach(function (el) {
        el.textContent = BUSINESS.brandName;
      });
    }
    if (BUSINESS.logoPath) {
      document.querySelectorAll('[data-brand-logo]').forEach(function (el) {
        el.setAttribute('src', BUSINESS.logoPath);
        if (BUSINESS.brandName) el.setAttribute('alt', BUSINESS.brandName);
      });
    }

    const footerYearEl = document.getElementById('footer-year');
    if (footerYearEl) footerYearEl.textContent = String(new Date().getFullYear());
  }

  function renderHeroSlideshow() {
    const stageEl = document.getElementById('hero-carousel-stage');
    const stripEl = document.getElementById('hero-slide-strip');
    const counterEl = document.getElementById('hero-slide-counter');
    const coordsEl = document.getElementById('hero-slide-coords');
    const titleEl = document.getElementById('hero-slide-title');
    const captionEl = document.getElementById('hero-slide-caption');
    const pauseBtn = document.getElementById('hero-pause-btn');

    if (!stageEl || !stripEl || HERO_SLIDES.length === 0) return;

    if (state.currentSlide >= HERO_SLIDES.length) state.currentSlide = 0;
    const lang = state.language;
    const dict = t();
    const activeSlide = HERO_SLIDES[state.currentSlide];

    if (stageEl.children.length === 0) {
      stageEl.innerHTML = HERO_SLIDES.map(function (slide, idx) {
        return `
          <div class="slide-item ${idx === state.currentSlide ? 'active' : ''}" data-slide-index="${idx}" aria-hidden="${idx !== state.currentSlide}">
            <img src="${slide.image}" alt="${escapeHtml(pickText(slide.alt, lang))}" referrerpolicy="no-referrer" class="slide-img" data-slide-img="${slide.id}" />
            <div class="slide-fallback hidden" data-slide-fallback="${slide.id}">
              ${icon('compass', 40, 'mb-3')}
              <div style="font-size:1.125rem;font-weight:600;" data-fallback-title="${slide.id}"></div>
              <div class="font-mono" style="font-size:0.75rem;color:#94a3b8;margin-top:0.25rem;">${escapeHtml(slide.coords || '')}</div>
            </div>
            <div class="slide-scrim"></div>
          </div>
        `;
      }).join('');

      stageEl.querySelectorAll('[data-slide-img]').forEach(function (img) {
        img.addEventListener('error', function () {
          const id = img.getAttribute('data-slide-img');
          state.failedSlideImages[id] = true;
          img.classList.add('hidden');
          const fb = stageEl.querySelector('[data-slide-fallback="' + id + '"]');
          if (fb) fb.classList.remove('hidden');
        });
      });
    } else {
      stageEl.querySelectorAll('.slide-item').forEach(function (item, idx) {
        const isActive = idx === state.currentSlide;
        item.classList.toggle('active', isActive);
        item.setAttribute('aria-hidden', String(!isActive));
      });
    }

    HERO_SLIDES.forEach(function (slide) {
      const fbTitle = stageEl.querySelector('[data-fallback-title="' + slide.id + '"]');
      if (fbTitle) fbTitle.textContent = pickText(slide.title, lang);
    });

    const slideRegion = pickText(activeSlide.region, lang);
    if (counterEl) {
      counterEl.innerHTML = `${String(state.currentSlide + 1).padStart(2, '0')} / ${String(HERO_SLIDES.length).padStart(2, '0')} <span style="margin:0 0.5rem;opacity:0.5;">·</span> <span>${escapeHtml(slideRegion)}</span>`;
    }
    if (coordsEl) coordsEl.textContent = activeSlide.coords || '';

    const heroCopy = dict.hero || {};
    const slideTitle =
      state.currentSlide === 0 && heroCopy.captionTitle
        ? heroCopy.captionTitle
        : pickText(activeSlide.title, lang);
    const slideCaption =
      state.currentSlide === 0 && heroCopy.captionDesc
        ? heroCopy.captionDesc
        : pickText(activeSlide.caption, lang);

    if (titleEl) titleEl.textContent = slideTitle;
    if (captionEl) captionEl.textContent = slideCaption;

    if (pauseBtn) {
      pauseBtn.innerHTML = state.isPaused ? icon('play', 16) : icon('pause', 16);
      pauseBtn.setAttribute('aria-label', state.isPaused ? 'Resume slideshow' : 'Pause slideshow');
      pauseBtn.setAttribute('title', state.isPaused ? 'Play' : 'Pause');
    }

    stripEl.style.gridTemplateColumns = `repeat(${HERO_SLIDES.length}, minmax(0, 1fr))`;
    stripEl.innerHTML = HERO_SLIDES.map(function (slide, idx) {
      const isActive = idx === state.currentSlide;
      const label = pickText(slide.region, lang);
      return `
        <button type="button" class="slide-tab ${isActive ? 'active' : ''}" data-select-slide="${idx}" aria-label="View slide ${idx + 1}: ${escapeHtml(label)}" ${isActive ? 'aria-current="true"' : ''}>
          <div class="slide-tab-bar"></div>
          <div class="slide-tab-num">0${idx + 1}</div>
          <div class="slide-tab-label">${escapeHtml(label)}</div>
        </button>
      `;
    }).join('');

    stripEl.querySelectorAll('[data-select-slide]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.currentSlide = Number(btn.getAttribute('data-select-slide'));
        renderHeroSlideshow();
      });
    });
  }

  function renderSoundscapeButton() {
    const btn = document.getElementById('soundscape-btn');
    if (!btn) return;
    const dict = t();
    const heroCopy = dict.hero || {};
    btn.classList.toggle('playing', state.isPlayingAudio);
    btn.setAttribute('title', heroCopy.soundscapeNote || '');
    btn.setAttribute('aria-label', state.isPlayingAudio ? (heroCopy.soundscapePlaying || 'Playing') : (heroCopy.soundscapeListen || 'Listen'));
    btn.innerHTML = state.isPlayingAudio
      ? `${icon('volume2', 14)}<span class="soundscape-label">${escapeHtml(heroCopy.soundscapePlaying || 'Steppe Soundscape Playing')}</span>`
      : `${icon('volumeX', 14)}<span class="soundscape-label">${escapeHtml(heroCopy.soundscapeListen || 'Listen to Steppe Soundscape')}</span>`;
  }

  function renderDestinations() {
    const filterBar = document.getElementById('dest-filter-bar');
    const grid = document.getElementById('destinations-grid');
    if (!filterBar || !grid) return;

    const dict = t();
    const destCopy = dict.destinations || {};
    const lang = state.language;
    const filterOptions = [
      { id: 'All', label: destCopy.filterAll || 'All Regions' },
      { id: 'Gobi', label: destCopy.filterGobi || 'Gobi' },
      { id: 'Khuvsgul', label: destCopy.filterKhuvsgul || 'Khuvsgul' },
      { id: 'Altai', label: destCopy.filterAltai || 'Altai' },
      { id: 'Central Steppe', label: destCopy.filterCentral || 'Central Steppe' },
      { id: 'Capital & East', label: destCopy.filterCapital || 'Capital & East' }
    ];

    filterBar.innerHTML = filterOptions.map(function (opt) {
      return `<button type="button" class="filter-tab ${state.selectedDestFilter === opt.id ? 'active' : ''}" data-dest-filter="${escapeHtml(opt.id)}">${escapeHtml(opt.label)}</button>`;
    }).join('');

    filterBar.querySelectorAll('[data-dest-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.selectedDestFilter = btn.getAttribute('data-dest-filter');
        renderDestinations();
      });
    });

    const filtered = state.selectedDestFilter === 'All'
      ? DESTINATIONS
      : DESTINATIONS.filter(function (d) { return d.region === state.selectedDestFilter; });

    grid.innerHTML = filtered.map(function (dest, idx) {
      const isFeatured = idx === 0 && state.selectedDestFilter === 'All';
      const displayName = getDestDisplayName(dest);
      const tagline = pickText(dest.tagline, lang);
      const highlights = pickText(dest.highlights, lang) || [];
      const bestSeason = pickText(dest.bestSeason, lang);
      const terrain = pickText(dest.terrain, lang).split('、')[0].split(',')[0];
      const hasFailed = Boolean(state.failedDestImages[dest.id]);

      return `
        <article class="dest-card ${isFeatured ? 'featured' : ''}">
          <div class="dest-media">
            ${hasFailed
              ? `<div style="width:100%;height:100%;background:linear-gradient(135deg,#e2e8f0,#cbd5e1);display:flex;align-items:center;justify-content:center;color:#475569;font-size:0.875rem;font-weight:500;padding:1.5rem;text-align:center;">${escapeHtml(displayName)}</div>`
              : `<img src="${dest.image}" alt="${escapeHtml(displayName)}" referrerpolicy="no-referrer" class="dest-img" data-dest-img="${dest.id}" />`
            }
            <div class="dest-media-scrim"></div>
            <div class="dest-media-overlay">
              <div class="dest-media-meta">
                <span>${escapeHtml(dest.region)}</span>
                <span aria-hidden="true">·</span>
                <span class="font-mono tabular-nums">${dest.travelDistanceKm} ${escapeHtml(destCopy.fromUb || 'km from UB')}</span>
              </div>
              <h3 class="dest-media-title">${escapeHtml(displayName)}</h3>
            </div>
          </div>
          <div class="dest-body">
            <div>
              <p class="dest-tagline">${escapeHtml(tagline)}</p>
              <div class="dest-highlights">
                ${highlights.slice(0, isFeatured ? 4 : 3).map(function (hl) {
                  return `<div class="dest-highlight-item"><span class="dest-highlight-dash">—</span><span>${escapeHtml(hl)}</span></div>`;
                }).join('')}
              </div>
            </div>
            <div class="dest-footer">
              <div class="dest-specs">
                <div class="dest-spec-item">
                  ${icon('calendar', 14)}
                  <span>${escapeHtml(bestSeason)}</span>
                </div>
                <div class="dest-spec-item">
                  ${icon('mountain', 14)}
                  <span class="dest-spec-terrain">${escapeHtml(terrain)}</span>
                </div>
              </div>
              <div class="dest-actions">
                <button type="button" class="btn-card-guide" data-open-dest="${dest.id}">
                  <span>${escapeHtml(destCopy.guideButton || 'Full Guide & GPS')}</span>
                  ${icon('arrowUpRight', 14)}
                </button>
                <button type="button" class="btn-primary" data-book-item="${escapeHtml(displayName)}">
                  ${escapeHtml(destCopy.bookTripButton || 'Book Trip')}
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-dest-img]').forEach(function (img) {
      img.addEventListener('error', function () {
        const id = img.getAttribute('data-dest-img');
        state.failedDestImages[id] = true;
        renderDestinations();
      });
    });

    grid.querySelectorAll('[data-open-dest]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openDestinationModal(btn.getAttribute('data-open-dest'));
      });
    });

    grid.querySelectorAll('[data-book-item]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openBookingModal(btn.getAttribute('data-book-item'));
      });
    });
  }

  function renderExpeditions() {
    const tabsEl = document.getElementById('expedition-tabs');
    const panelEl = document.getElementById('expedition-panel');
    if (!tabsEl || !panelEl || EXPEDITIONS.length === 0) return;

    const dict = t();
    const expCopy = dict.expeditions || {};
    const lang = state.language;
    const selected = EXPEDITIONS.find(function (e) { return e.id === state.activeExpeditionId; }) || EXPEDITIONS[0];

    tabsEl.innerHTML = EXPEDITIONS.map(function (exp) {
      const title = pickText(exp.title, lang);
      const isActive = exp.id === selected.id;
      return `
        <button type="button" class="expedition-tab ${isActive ? 'active' : ''}" data-select-exp="${exp.id}">
          ${escapeHtml(title)}
          <span class="tabular-nums" style="margin-left:0.5rem;font-size:0.6875rem;opacity:0.75;">(${exp.durationDays} ${escapeHtml(expCopy.days || 'Days')})</span>
        </button>
      `;
    }).join('');

    tabsEl.querySelectorAll('[data-select-exp]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeExpeditionId = btn.getAttribute('data-select-exp');
        state.expandedDay = 1;
        renderExpeditions();
      });
    });

    const expTitle = pickText(selected.title, lang);
    const expRegion = pickText(selected.region, lang);
    const expStyle = pickText(selected.style, lang);
    const expDiff = pickText(selected.difficulty, lang);
    const expSummary = pickText(selected.highlightSummary, lang);
    const expVehicle = pickText(selected.vehicle, lang);
    const includedList = pickText(selected.included, lang) || [];

    panelEl.innerHTML = `
      <div class="expedition-left">
        <div>
          <div class="expedition-meta">
            <span>${escapeHtml(expRegion)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(expStyle)}</span>
            <span aria-hidden="true">·</span>
            <span style="color:var(--accent-green);font-weight:600;">${escapeHtml(expCopy.difficulty || 'Difficulty')}: ${escapeHtml(expDiff)}</span>
          </div>
          <h3 class="expedition-title">${escapeHtml(expTitle)}</h3>
          <p class="expedition-summary">${escapeHtml(expSummary)}</p>

          <div class="specs-list">
            <div class="spec-row">
              <span style="color:var(--accent-blue);display:flex;">${icon('car', 16)}</span>
              <span><strong style="font-weight:600;color:var(--text-900);">${escapeHtml(expCopy.vehicle || 'Expedition Vehicle:')}</strong> ${escapeHtml(expVehicle)}</span>
            </div>
            <div class="spec-row">
              <span style="color:var(--accent-blue);display:flex;">${icon('clock', 16)}</span>
              <span><strong style="font-weight:600;color:var(--text-900);">${escapeHtml(expCopy.duration || 'Duration:')}</strong> ${selected.durationDays} ${escapeHtml(expCopy.days || 'Days')}</span>
            </div>
            <div class="spec-row">
              <span style="color:var(--accent-green);display:flex;">${icon('userCheck', 16)}</span>
              <span>${escapeHtml(expCopy.smallGroup || 'Small Group: 2 to 6 travelers maximum')}</span>
            </div>
          </div>
        </div>

        <div>
          <div class="inclusions-heading">${escapeHtml(expCopy.includedHeading || 'Included in Expedition')}</div>
          <div class="inclusions-grid">
            ${includedList.map(function (item) {
              return `<div class="inclusion-item"><span style="color:var(--accent-green);display:flex;flex-shrink:0;">${icon('check', 14)}</span><span>${escapeHtml(item)}</span></div>`;
            }).join('')}
          </div>
          <div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border-light);">
            <button type="button" class="btn-primary btn-full" id="book-selected-exp-btn">${escapeHtml(expCopy.inquireButton || 'Inquire & Customize This Expedition')}</button>
          </div>
        </div>
      </div>

      <div class="expedition-right">
        <div class="itinerary-header">
          <span style="font-family:var(--font-heading);font-weight:600;color:var(--text-950);font-size:0.9375rem;">${escapeHtml(expCopy.dayByDayHeading || 'Day-by-Day Route & Lodgings')}</span>
          <span style="font-size:0.75rem;">${escapeHtml(expCopy.dayByDayHint || 'Click any day to view details')}</span>
        </div>
        <div class="itinerary-list">
          ${(selected.stops || []).map(function (stop) {
            const isOpen = state.expandedDay === stop.day;
            const stopTitle = pickText(stop.title, lang);
            const stopDesc = pickText(stop.description, lang);
            const stopStay = pickText(stop.stay, lang);
            return `
              <div class="day-card ${isOpen ? 'open' : ''}">
                <button type="button" class="day-trigger" data-toggle-day="${stop.day}">
                  <div style="display:flex;align-items:center;gap:0.875rem;">
                    <span class="day-badge tabular-nums">D${stop.day}</span>
                    <div>
                      <div style="font-family:var(--font-heading);font-size:0.9375rem;font-weight:600;color:var(--text-950);line-height:1.3;">${escapeHtml(stopTitle)}</div>
                      <div style="font-size:0.75rem;color:var(--text-500);margin-top:0.1875rem;">
                        ${escapeHtml(expCopy.stay || 'Stay:')} <span style="color:var(--accent-green);font-weight:600;">${escapeHtml(stopStay)}</span>
                      </div>
                    </div>
                  </div>
                  <span style="color:var(--text-500);display:flex;flex-shrink:0;">${isOpen ? icon('chevronUp', 16) : icon('chevronDown', 16)}</span>
                </button>
                ${isOpen ? `
                  <div class="day-details">
                    <p>${escapeHtml(stopDesc)}</p>
                    <div class="day-amenity">
                      <span style="color:var(--accent-green);display:flex;flex-shrink:0;">${icon('shieldCheck', 14)}</span>
                      <span>${escapeHtml(expCopy.amenityNote || '')}</span>
                    </div>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    const bookExpBtn = document.getElementById('book-selected-exp-btn');
    if (bookExpBtn) {
      bookExpBtn.addEventListener('click', function () {
        openBookingModal(expTitle);
      });
    }

    panelEl.querySelectorAll('[data-toggle-day]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const day = Number(btn.getAttribute('data-toggle-day'));
        state.expandedDay = state.expandedDay === day ? null : day;
        renderExpeditions();
      });
    });
  }

  function getPlannerComputation() {
    const regionsList = PLANNER_CONFIG.regions || [];
    const baseDistance = state.plannerRegions.reduce(function (acc, curr) {
      const found = regionsList.find(function (r) { return r.id === curr; });
      return acc + (found ? Number(found.distanceKm) : 300);
    }, 0);

    const totalKm = Math.round(baseDistance * 1.3);
    const avgHoursPerDay = Math.max(3, Math.min(7, Math.round(totalKm / state.plannerDuration / 50)));

    return {
      totalKm: totalKm,
      avgHoursPerDay: avgHoursPerDay
    };
  }

  function renderPlanner() {
    const lang = state.language;
    const dict = t();
    const expCopy = dict.expeditions || {};
    const plannerCopy = dict.planner || {};

    const regionsList = PLANNER_CONFIG.regions || [];
    const stylesList = PLANNER_CONFIG.styles || [];
    const monthsList = PLANNER_CONFIG.months || [];

    const durationBadge = document.getElementById('planner-duration-badge');
    const nightsWord = lang === 'ja' ? '泊' : lang === 'mn' ? 'шөнө' : 'Nights';
    if (durationBadge) {
      durationBadge.textContent = `${state.plannerDuration} ${expCopy.days || 'Days'} / ${state.plannerDuration - 1} ${nightsWord}`;
    }

    const regionsGrid = document.getElementById('planner-regions-grid');
    if (regionsGrid) {
      regionsGrid.innerHTML = regionsList.map(function (r) {
        const isChecked = state.plannerRegions.includes(r.id);
        return `
          <button type="button" class="region-toggle-btn ${isChecked ? 'selected' : ''}" data-planner-region="${escapeHtml(r.id)}">
            <span>${escapeHtml(pickText(r.label, lang))}</span>
            <span class="region-checkbox">${isChecked ? icon('check', 12) : ''}</span>
          </button>
        `;
      }).join('');

      regionsGrid.querySelectorAll('[data-planner-region]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const id = btn.getAttribute('data-planner-region');
          if (state.plannerRegions.includes(id)) {
            if (state.plannerRegions.length > 1) {
              state.plannerRegions = state.plannerRegions.filter(function (r) { return r !== id; });
            }
          } else {
            state.plannerRegions = state.plannerRegions.concat([id]);
          }
          renderPlanner();
        });
      });
    }

    const stylesGrid = document.getElementById('planner-styles-grid');
    if (stylesGrid) {
      stylesGrid.innerHTML = stylesList.map(function (st) {
        const isSelected = state.plannerStyle === st.id;
        return `
          <button type="button" class="style-btn ${isSelected ? 'selected' : ''}" data-planner-style="${escapeHtml(st.id)}">
            <div style="font-weight:600;color:var(--text-950);">${escapeHtml(pickText(st.label, lang))}</div>
            <div style="font-size:0.75rem;color:var(--text-500);margin-top:0.1875rem;">${escapeHtml(pickText(st.sub, lang))}</div>
          </button>
        `;
      }).join('');

      stylesGrid.querySelectorAll('[data-planner-style]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.plannerStyle = btn.getAttribute('data-planner-style');
          renderPlanner();
        });
      });
    }

    const monthSelect = document.getElementById('planner-month-select');
    if (monthSelect) {
      monthSelect.innerHTML = monthsList.map(function (m) {
        return `<option value="${escapeHtml(m.id)}" ${state.plannerMonth === m.id ? 'selected' : ''}>${escapeHtml(pickText(m.label, lang))}</option>`;
      }).join('');
    }

    const calc = getPlannerComputation();

    let vehicleAdvice = '';
    if (state.plannerRegions.includes('Altai') || state.plannerRegions.includes('Khuvsgul')) {
      vehicleAdvice = lang === 'ja'
        ? 'トヨタ ランドクルーザー 70系 または ロシア製UAZパトリオット（渡河用高車高仕様）'
        : lang === 'mn'
        ? 'Toyota Land Cruiser 70 эсвэл UAZ Патриот (Гол гатлах өндөр тэнхлэгтэй)'
        : 'Toyota Land Cruiser 70-Series or UAZ Patriot 4WD (High clearance required for river crossings)';
    } else {
      vehicleAdvice = lang === 'ja'
        ? '名車ロシア製UAZワゴニア または 4WDランドクルーザー（シュノーケル完備）'
        : lang === 'mn'
        ? 'Оросын UAZ Фургон эсвэл Land Cruiser 4WD бартаат замын тоногтой'
        : 'Classic Russian UAZ Furgon or Land Cruiser 4WD with off-road snorkel';
    }

    let gearAdvice = '';
    if (state.plannerMonth === 'July' || state.plannerMonth === 'August') {
      gearAdvice = lang === 'ja'
        ? '防塵ネックゲイター、偏光サングラス、日焼け止め、ゲル脱ぎ履きしやすい靴。'
        : lang === 'mn'
        ? 'Тоосны хамгаалалт, нарны шил, малгай, гэрт орж гарахад хялбар гутал.'
        : 'Dust buff/gaiter, UV sun protection, polarized sunglasses, lightweight layers, slip-on shoes for ger entry.';
    } else {
      gearAdvice = lang === 'ja'
        ? '防風シェルジャケット、ウールアンダーウェア、ヘッドランプ、トレッキングシューズ。'
        : lang === 'mn'
        ? 'Салхины хамгаалалттай дулаан хувцас, ноосон дотуур хувцас, толгойн гэрэл, бат бөх гутал.'
        : 'Thermal wool base layers, windproof shell, headlamp, sturdy hiking boots, lip balm for arid steppe winds.';
    }

    const titleOut = document.getElementById('planner-out-title');
    const distOut = document.getElementById('planner-out-distance');
    const driveOut = document.getElementById('planner-out-drive');
    const vehicleOut = document.getElementById('planner-out-vehicle');
    const gearTitleOut = document.getElementById('planner-out-gear-title');
    const gearOut = document.getElementById('planner-out-gear');

    if (titleOut) titleOut.textContent = `${state.plannerDuration} ${expCopy.days || 'Days'} · ${plannerCopy.customPlanTitle || 'Custom Expedition Plan'}`;
    if (distOut) distOut.textContent = `${calc.totalKm.toLocaleString()} km`;
    if (driveOut) {
      const unit = lang === 'ja' ? '時間/日' : lang === 'mn' ? 'цаг/өдөр' : 'hrs / day';
      driveOut.textContent = `${calc.avgHoursPerDay} ${unit}`;
    }
    if (vehicleOut) vehicleOut.textContent = vehicleAdvice;
    if (gearTitleOut) gearTitleOut.textContent = `${plannerCopy.seasonGear || 'Season & Gear Advisory'} (${state.plannerMonth})`;
    if (gearOut) gearOut.textContent = gearAdvice;
  }

  function renderCulture() {
    const grid = document.getElementById('culture-cards-grid');
    if (!grid) return;

    const lang = state.language;
    const dict = t();
    const cultureCopy = dict.culture || {};

    document.querySelectorAll('[data-culture-tab]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-culture-tab') === state.cultureTab);
    });

    if (state.cultureTab === 'etiquette') {
      grid.innerHTML = GER_ETIQUETTE_RULES.map(function (rule) {
        return `
          <div class="subtle-card">
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.75rem;margin-bottom:0.625rem;color:var(--text-500);">
                <span style="color:var(--accent-blue);font-weight:600;">${escapeHtml(rule.mongolian || '')}</span>
                <span>${escapeHtml(pickText(rule.importance, lang))}</span>
              </div>
              <h4 style="font-size:1.0625rem;font-weight:600;color:var(--text-950);margin-bottom:0.5rem;">${escapeHtml(pickText(rule.rule, lang))}</h4>
              <p style="font-size:0.8125rem;color:var(--text-600);line-height:1.65;">${escapeHtml(pickText(rule.explanation, lang))}</p>
            </div>
          </div>
        `;
      }).join('');
    } else if (state.cultureTab === 'anatomy') {
      grid.innerHTML = GER_ANATOMY.map(function (item) {
        return `
          <div class="subtle-card">
            <div>
              <div style="font-size:0.75rem;font-weight:600;color:var(--accent-blue);margin-bottom:0.25rem;">${escapeHtml(item.part || '')}</div>
              <h4 style="font-size:1.0625rem;font-weight:600;color:var(--text-950);margin-bottom:0.5rem;">${escapeHtml(pickText(item.name, lang))}</h4>
              <p style="font-size:0.8125rem;color:var(--text-600);line-height:1.65;margin-bottom:1rem;">${escapeHtml(pickText(item.desc, lang))}</p>
            </div>
            <div style="font-size:0.75rem;color:var(--text-500);line-height:1.5;padding-top:0.875rem;border-top:1px solid var(--border-light);">
              ${escapeHtml(pickText(item.symbolism, lang))}
            </div>
          </div>
        `;
      }).join('');
    } else {
      grid.innerHTML = NOMADIC_FOODS.map(function (food) {
        return `
          <div class="subtle-card">
            <div>
              <div style="font-size:0.75rem;font-weight:600;color:var(--accent-blue);margin-bottom:0.25rem;">${escapeHtml(food.name || '')}</div>
              <h4 style="font-size:1.0625rem;font-weight:600;color:var(--text-950);margin-bottom:0.5rem;">${escapeHtml(pickText(food.trans, lang))}</h4>
              <p style="font-size:0.8125rem;color:var(--text-600);line-height:1.65;margin-bottom:1rem;">${escapeHtml(pickText(food.desc, lang))}</p>
            </div>
            <div style="font-size:0.75rem;color:var(--text-600);line-height:1.5;padding-top:0.875rem;border-top:1px solid var(--border-light);display:flex;align-items:flex-start;gap:0.375rem;">
              <span style="color:var(--accent-blue);display:flex;margin-top:0.125rem;flex-shrink:0;">${icon('bookOpen', 14)}</span>
              <span><strong style="color:var(--text-900);font-weight:600;">${escapeHtml(cultureCopy.nomadCustom || 'Nomad Custom:')}</strong> ${escapeHtml(pickText(food.ritual, lang))}</span>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  function renderToolkitDynamic() {
    const lang = state.language;

    // Currency output
    const mntEl = document.getElementById('mnt-output-value');
    if (mntEl) {
      const mnt = Math.round(state.foreignAmount * (CURRENCY_RATES[state.currency] || getUsdRate()));
      mntEl.textContent = mnt.toLocaleString();
    }

    // Benchmarks from config
    const benchmarks = PRICING.benchmarks || {};
    const buuzEl = document.getElementById('benchmark-buuz');
    const horseEl = document.getElementById('benchmark-horse');
    const cashmereEl = document.getElementById('benchmark-cashmere');
    if (buuzEl && benchmarks.buuz) buuzEl.textContent = benchmarks.buuz;
    if (horseEl && benchmarks.horse) horseEl.textContent = benchmarks.horse;
    if (cashmereEl && benchmarks.cashmere) cashmereEl.textContent = benchmarks.cashmere;

    // Visa list
    const visaListEl = document.getElementById('visa-list');
    if (visaListEl) {
      const q = state.visaSearch.toLowerCase();
      const filteredVisa = VISA_COUNTRIES.filter(function (v) {
        return v.country.toLowerCase().includes(q) || v.code.toLowerCase().includes(q);
      });
      visaListEl.innerHTML = filteredVisa.slice(0, 6).map(function (item) {
        const statusLabel = lang === 'ja' ? item.statusJa : lang === 'mn' ? item.statusMn : item.statusEn;
        return `
          <div class="visa-row">
            <div style="display:flex;align-items:center;gap:0.5rem;">
              <span style="font-size:1rem;">${item.flag}</span>
              <span style="font-weight:600;color:var(--text-900);">${escapeHtml(item.country)}</span>
            </div>
            <span style="color:var(--accent-green);font-weight:600;font-size:0.75rem;display:flex;align-items:center;gap:0.25rem;">
              ${icon('checkCircle', 12)}
              <span>${escapeHtml(statusLabel)}</span>
            </span>
          </div>
        `;
      }).join('');
    }

    // Festivals from config
    const festEl = document.getElementById('festivals-list');
    if (festEl) {
      festEl.innerHTML = FESTIVALS.map(function (fest) {
        return `
          <div style="padding:0.875rem;background:var(--bg-subtle);border-radius:var(--radius-md);border:1px solid var(--border-light);">
            <div style="display:flex;justify-content:space-between;font-weight:600;color:var(--text-950);margin-bottom:0.25rem;gap:0.5rem;">
              <span>${escapeHtml(pickText(fest.title, lang))}</span>
              <span style="color:var(--accent-red);font-weight:600;font-size:0.75rem;white-space:nowrap;">${escapeHtml(pickText(fest.date, lang))}</span>
            </div>
            <p style="color:var(--text-600);font-size:0.75rem;line-height:1.55;">${escapeHtml(pickText(fest.desc, lang))}</p>
          </div>
        `;
      }).join('');
    }
  }

  function renderAbout() {
    const lang = state.language;
    const dict = t();
    const aboutCopy = dict.about || {};

    const ethosEl = document.getElementById('about-ethos');
    if (ethosEl) {
      ethosEl.textContent = lang === 'ja' ? '創業の理念' : lang === 'mn' ? 'Бидний үнэт зүйл' : 'Authentic Ethos';
    }

    const opTagEl = document.getElementById('about-operator-tag');
    if (opTagEl && BUSINESS.operatorTag) {
      opTagEl.textContent = pickText(BUSINESS.operatorTag, lang);
    }

    const specsEl = document.getElementById('about-brand-specs');
    if (specsEl) {
      const specs = BUSINESS.specs || {};
      const regLabel = lang === 'ja' ? '登録地' : lang === 'mn' ? 'Бүртгэл' : 'Registration';
      const langLabel = lang === 'ja' ? '対応言語' : lang === 'mn' ? 'Хэлүүд' : 'Languages';
      const fleetLabel = lang === 'ja' ? '車両フリート' : lang === 'mn' ? 'Унааны төрөл' : 'Fleet';
      const safetyLabel = lang === 'ja' ? '緊急支援' : lang === 'mn' ? 'Аюулгүй байдал' : 'Safety';

      specsEl.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:0.25rem 0;border-bottom:1px solid var(--bg-slate-100);">
          <span style="font-weight:600;color:var(--text-700);">${escapeHtml(regLabel)}:</span>
          <span style="font-weight:500;color:var(--text-900);">${escapeHtml(pickText(specs.registration, lang) || 'Ulaanbaatar, Mongolia')}</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding:0.25rem 0;border-bottom:1px solid var(--bg-slate-100);">
          <span style="font-weight:600;color:var(--text-700);">${escapeHtml(langLabel)}:</span>
          <span style="font-weight:500;color:var(--text-900);">${escapeHtml(pickText(specs.languages, lang) || 'English, 日本語, Монгол хэл')}</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding:0.25rem 0;border-bottom:1px solid var(--bg-slate-100);">
          <span style="font-weight:600;color:var(--text-700);">${escapeHtml(fleetLabel)}:</span>
          <span style="font-weight:500;color:var(--text-900);">${escapeHtml(pickText(specs.fleet, lang) || 'Custom 4WD Land Cruisers')}</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding:0.25rem 0;">
          <span style="font-weight:600;color:var(--text-700);">${escapeHtml(safetyLabel)}:</span>
          <span style="font-weight:500;color:var(--accent-green);">${escapeHtml(pickText(specs.safety, lang) || 'Garmin InReach Satellite GPS')}</span>
        </div>
      `;
    }

    const achGrid = document.getElementById('achievements-grid');
    if (achGrid) {
      achGrid.innerHTML = ACHIEVEMENTS.map(function (item) {
        return `
          <div class="subtle-card" style="display:block;">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.75rem;margin-bottom:0.875rem;">
              <div>
                <div class="tabular-nums" style="font-family:var(--font-heading);font-size:1.5rem;font-weight:600;color:var(--text-950);letter-spacing:-0.025em;line-height:1.15;">${escapeHtml(item.metric)}</div>
                <div style="font-size:0.8125rem;font-weight:600;color:var(--accent-blue);margin-top:0.25rem;">${escapeHtml(pickText(item.label, lang))}</div>
              </div>
              <div style="width:2.25rem;height:2.25rem;border-radius:var(--radius-md);background:var(--bg-white);border:1px solid var(--border-light);display:flex;align-items:center;justify-content:center;color:var(--accent-blue);flex-shrink:0;">
                ${icon(item.icon, 16)}
              </div>
            </div>
            <p style="font-size:0.8125rem;color:var(--text-600);line-height:1.6;">${escapeHtml(pickText(item.desc, lang))}</p>
          </div>
        `;
      }).join('');
    }

    const teamGrid = document.getElementById('team-grid');
    if (teamGrid) {
      teamGrid.innerHTML = STAFF_MEMBERS.map(function (staff) {
        return `
          <div class="subtle-card" style="padding:1.5rem;">
            <div>
              <div style="display:flex;align-items:center;gap:0.875rem;margin-bottom:1.125rem;">
                <div class="avatar-badge" style="background-color:${staff.color};">${escapeHtml(staff.initials)}</div>
                <div>
                  <h4 style="font-weight:600;color:var(--text-950);font-size:0.9375rem;line-height:1.25;">${escapeHtml(staff.name)}</h4>
                  <div style="font-size:0.75rem;color:var(--text-500);margin-top:0.125rem;">${escapeHtml(staff.nativeName || '')}</div>
                </div>
              </div>
              <div style="font-size:0.8125rem;font-weight:600;color:var(--accent-blue);margin-bottom:0.25rem;">${escapeHtml(pickText(staff.role, lang))}</div>
              <div style="font-size:0.75rem;color:var(--text-500);font-weight:500;margin-bottom:0.875rem;">${escapeHtml(pickText(staff.experience, lang))}</div>
              <p style="font-size:0.8125rem;color:var(--text-600);line-height:1.65;margin-bottom:1.125rem;">${escapeHtml(pickText(staff.bio, lang))}</p>
            </div>
            <div style="border-top:1px solid var(--border-light);padding-top:0.75rem;font-size:0.75rem;color:var(--text-500);">
              ${escapeHtml((staff.languages || []).join(' · '))}
            </div>
          </div>
        `;
      }).join('');
    }

    // Contact cards populated from BUSINESS in site-config.js
    const officeAddrEl = document.getElementById('about-office-address');
    if (officeAddrEl) {
      officeAddrEl.textContent = pickText(BUSINESS.officeAddress, lang);
    }

    const mapsLink = document.getElementById('about-maps-link');
    const mapsLabel = document.getElementById('about-maps-label');
    if (BUSINESS.officeCoords) {
      const lat = Number(BUSINESS.officeCoords.lat);
      const lng = Number(BUSINESS.officeCoords.lng);
      if (mapsLink) mapsLink.setAttribute('href', `https://maps.google.com/?q=${lat},${lng}`);
      if (mapsLabel) mapsLabel.textContent = `Google Maps (${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E)`;
    }

    const phoneValEl = document.getElementById('about-phone-val');
    if (phoneValEl) phoneValEl.textContent = pickText(BUSINESS.phone, lang);

    const hoursValEl = document.getElementById('about-hours-val');
    if (hoursValEl) hoursValEl.textContent = pickText(BUSINESS.hours, lang);

    const copyBtnText = document.getElementById('copy-address-label');
    if (copyBtnText) {
      copyBtnText.textContent = state.copiedAddress
        ? (aboutCopy.copiedAddress || 'Address copied to clipboard!')
        : (aboutCopy.copyAddressBtn || 'Copy Office Address');
    }

    const phoneSub = document.getElementById('contact-phone-sub');
    if (phoneSub) {
      const msgExtra = BUSINESS.messaging ? ` · ${BUSINESS.messaging}` : '';
      phoneSub.textContent = (lang === 'ja'
        ? '日本語対応可（緊急連絡先・SNS連絡窓口）'
        : lang === 'mn'
        ? 'Монгол, Япон, Англи хэлээр холбогдох боломжтой'
        : 'Japanese, English & Mongolian support') + msgExtra;
    }

    const emailLink = document.getElementById('contact-email-link');
    const businessEmail = BUSINESS.email || aboutCopy.emailVal || 'info@iristours.mn';
    if (emailLink) {
      emailLink.setAttribute('href', 'mailto:' + businessEmail);
      emailLink.textContent = businessEmail;
    }

    const emailSub = document.getElementById('contact-email-sub');
    if (emailSub) {
      const secEmail = BUSINESS.secondaryEmail ? ` (${BUSINESS.secondaryEmail})` : '';
      const fbText = BUSINESS.facebookUrl ? ' · Facebook: @iristoursmongolia' : '';
      emailSub.textContent = (lang === 'ja'
        ? `通常24時間以内に詳細日程をご案内します${secEmail}`
        : lang === 'mn'
        ? `Аяллын төлөвлөгөөг 24 цагийн дотор илгээнэ${secEmail}`
        : `Direct custom itinerary proposals within 24 hours${secEmail}`) + fbText;
    }

    const formNote = document.getElementById('contact-form-note');
    if (formNote) {
      formNote.textContent = lang === 'ja'
        ? 'モンゴル旅行に関するご質問やご要望はお気軽に下記フォームよりお送りください。'
        : lang === 'mn'
        ? 'Асуулт, хүсэлтээ доорх маягтаар илгээвэл бид тантай холбогдох болно.'
        : 'Have a specific route in mind or questions about traveling in Mongolia? Leave us a note.';
    }

    const nameInput = document.getElementById('contact-name');
    if (nameInput) {
      nameInput.setAttribute('placeholder', lang === 'ja' ? '山田 太郎' : lang === 'mn' ? 'Б. Бат' : 'John Doe');
    }

    const msgInput = document.getElementById('contact-message');
    if (msgInput) {
      msgInput.setAttribute('placeholder', lang === 'ja'
        ? '希望日程、参加人数、訪問したい地域などをご記入ください。'
        : lang === 'mn'
        ? 'Хүсэж буй хугацаа, аялагчдын тоо, зочлох газруудаа бичнэ үү.'
        : 'Tell us about your ideal travel dates, group size, and interests...');
    }

    const subjSelect = document.getElementById('contact-subject');
    if (subjSelect) {
      const subjects = [
        { val: 'General Expedition Inquiry', label: lang === 'ja' ? '一般的なツアーのお問い合わせ' : lang === 'mn' ? 'Ерөнхий аяллын талаар лавлах' : 'General Expedition Inquiry' },
        { val: 'Custom Group Tour Request', label: lang === 'ja' ? 'オーダーメイド団体ツアーのご相談' : lang === 'mn' ? 'Захиалгат багийн аялал зохион байгуулах' : 'Custom Group Tour Request' },
        { val: 'Flight & Visa Assistance', label: lang === 'ja' ? 'フライトおよびビザについて' : lang === 'mn' ? 'Нислэг ба визийн талаар' : 'Flight & Visa Assistance' },
        { val: 'Partnership & Media', label: lang === 'ja' ? '提携・メディア取材について' : lang === 'mn' ? 'Хамтын ажиллагаа, хэвлэл мэдээлэл' : 'Partnership & Media' }
      ];
      subjSelect.innerHTML = subjects.map(function (s) {
        return `<option value="${escapeHtml(s.val)}" ${state.contactForm.subject === s.val ? 'selected' : ''}>${escapeHtml(s.label)}</option>`;
      }).join('');
    }

    const msgGrid = document.getElementById('contact-messaging-grid');
    if (msgGrid) {
      const channels = Array.isArray(BUSINESS.messagingChannels) ? BUSINESS.messagingChannels : [];
      const copiedLabel = aboutCopy.copyIdCopied || 'Copied!';
      const extSvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';
      const copySvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';
      const checkSvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

      msgGrid.innerHTML = channels.map(function (ch) {
        const hasSafeLink = ch.url && isSafeHref(ch.url);
        const isCopied = state.copiedChannelId === ch.id;
        const displayHandle = isCopied ? copiedLabel : (ch.handle || '');
        if (hasSafeLink && ch.action === 'link') {
          return `
            <a href="${escapeHtml(ch.url)}" target="_blank" rel="noopener noreferrer" class="messaging-btn">
              <span class="messaging-btn-left">
                <span class="messaging-btn-name">${escapeHtml(ch.label)}</span>
                <span class="messaging-btn-handle">${escapeHtml(displayHandle)}</span>
              </span>
              <span class="messaging-btn-icon">${extSvg}</span>
            </a>
          `;
        }
        return `
          <button type="button" class="messaging-btn${isCopied ? ' copied' : ''}" data-copy-channel="${escapeHtml(ch.id)}" data-copy-val="${escapeHtml(ch.handle || '')}" aria-label="Copy ${escapeHtml(ch.label)} ID">
            <span class="messaging-btn-left">
              <span class="messaging-btn-name">${escapeHtml(ch.label)}</span>
              <span class="messaging-btn-handle">${escapeHtml(displayHandle)}</span>
            </span>
            <span class="messaging-btn-icon">${isCopied ? checkSvg : copySvg}</span>
          </button>
        `;
      }).join('');

      msgGrid.querySelectorAll('[data-copy-channel]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const chId = btn.getAttribute('data-copy-channel');
          const val = btn.getAttribute('data-copy-val') || '';
          if (!val) return;
          copyTextSafely(val);
          state.copiedChannelId = chId;
          renderAbout();
          clearTimeout(copyChannelTimer);
          copyChannelTimer = setTimeout(function () {
            state.copiedChannelId = '';
            renderAbout();
          }, 2000);
        });
      });
    }

    const contactFormEl = document.getElementById('contact-form');
    const contactSuccessEl = document.getElementById('contact-success');
    const contactSuccessSub = document.getElementById('contact-success-sub');
    const contactRefBadge = document.getElementById('contact-ref-badge');
    const contactResetBtn = document.getElementById('contact-reset-btn');
    const contactSubmitBtn = document.getElementById('contact-submit-btn');
    const contactSubmitLabel = document.getElementById('contact-submit-label');
    const contactStatusBox = document.getElementById('contact-status-box');
    const contactStatusText = document.getElementById('contact-status-text');
    const contactMailtoLink = document.getElementById('contact-mailto-fallback');
    const contactMailtoLabel = document.getElementById('contact-mailto-label');

    if (contactFormEl && contactSuccessEl) {
      contactFormEl.classList.toggle('hidden', state.contactSubmitted);
      contactSuccessEl.classList.toggle('hidden', !state.contactSubmitted);
    }
    if (contactRefBadge && state.contactRef) {
      contactRefBadge.textContent = `REF: ${state.contactRef}`;
    }
    if (contactSubmitBtn) contactSubmitBtn.disabled = state.contactSubmitting;
    if (contactSubmitLabel) {
      contactSubmitLabel.textContent = state.contactSubmitting
        ? (aboutCopy.formSending || 'Sending Inquiry...')
        : (aboutCopy.formSubmit || 'Send Message to IRIS TOURS');
    }
    if (contactStatusBox) {
      const showStatus = !state.contactSubmitted && Boolean(state.contactStatusMode);
      contactStatusBox.classList.toggle('hidden', !showStatus);
      if (showStatus) {
        if (contactStatusText) {
          contactStatusText.textContent = state.contactStatusMode === 'pending'
            ? (aboutCopy.formPendingSetup || 'Online form delivery is almost ready. Click below to send this exact message directly by email to our team.')
            : (aboutCopy.formError || 'We could not send your message automatically right now. Please click below to send it directly by email.');
        }
        if (contactMailtoLink) {
          contactMailtoLink.setAttribute('href', buildMailtoFallbackUrl({
            type: 'contact',
            reference: state.contactRef || 'DRAFT',
            name: state.contactForm.name,
            email: state.contactForm.email,
            tourOrSubject: state.contactForm.subject,
            message: state.contactForm.message
          }));
        }
        if (contactMailtoLabel) {
          contactMailtoLabel.textContent = aboutCopy.formMailtoBtn || 'Send via Email App';
        }
      }
    }
    if (contactSuccessSub) {
      contactSuccessSub.textContent = lang === 'ja'
        ? `${state.contactForm.email} 宛てに返信いたします。`
        : lang === 'mn'
        ? `${state.contactForm.email} хаяг руу хариу илгээх болно.`
        : `Our team will reply to ${state.contactForm.email} shortly.`;
    }
    if (contactResetBtn) {
      contactResetBtn.textContent = lang === 'ja' ? '別のメッセージを送る' : lang === 'mn' ? 'Өөр зурвас илгээх' : 'Send another message';
    }
  }

  function renderReviews() {
    const grid = document.getElementById('reviews-grid');
    if (!grid) return;
    const lang = state.language;

    grid.innerHTML = REVIEWS.map(function (review, idx) {
      const isFeatured = idx === 0;
      const author = pickText(review.name, lang);
      const title = pickText(review.title, lang);
      const quote = pickText(review.quote, lang);
      const initials = review.initials || (author ? author.slice(0, 2).toUpperCase() : 'IT');
      const color = review.color || '#0066b2';

      return `
        <article class="review-card${isFeatured ? ' review-card-featured' : ''}">
          <div class="review-content">
            <div class="review-quote-mark" aria-hidden="true">&ldquo;</div>
            <h4 class="review-title">${escapeHtml(title)}</h4>
            <blockquote class="review-body">${escapeHtml(quote)}</blockquote>
          </div>
          <footer class="review-footer">
            <div class="avatar-badge review-avatar" style="background-color:${escapeHtml(color)};" aria-hidden="true">${escapeHtml(initials)}</div>
            <div class="review-author">${escapeHtml(author)}</div>
          </footer>
        </article>
      `;
    }).join('');
  }

  function renderFaqs() {
    const container = document.getElementById('faq-container');
    if (!container) return;
    const lang = state.language;
    let qNumber = 0;

    container.innerHTML = FAQS.map(function (group) {
      const catTitle = pickText(group.category, lang);
      const itemsHtml = (group.items || []).map(function (item) {
        qNumber += 1;
        const isOpen = state.expandedFaqId === item.id;
        const panelId = 'faq-panel-' + item.id;
        return `
          <div class="faq-item${isOpen ? ' open' : ''}">
            <button type="button" class="faq-trigger" data-faq-id="${escapeHtml(item.id)}" aria-expanded="${isOpen}" aria-controls="${escapeHtml(panelId)}">
              <span class="faq-question-wrap">
                <span class="faq-qcode">Q${qNumber}</span>
                <span class="faq-question">${escapeHtml(pickText(item.question, lang))}</span>
              </span>
              <span class="faq-toggle-icon" aria-hidden="true"></span>
            </button>
            <div id="${escapeHtml(panelId)}" class="faq-answer-panel" role="region">
              ${escapeHtml(pickText(item.answer, lang))}
            </div>
          </div>
        `;
      }).join('');

      return `
        <div class="faq-group">
          <h4 class="faq-category-title">${escapeHtml(catTitle)}</h4>
          <div class="faq-list">${itemsHtml}</div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('[data-faq-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-faq-id');
        state.expandedFaqId = state.expandedFaqId === id ? '' : id;
        renderFaqs();
      });
    });
  }

  function renderFooter() {
    const lang = state.language;
    const dict = t();
    const cultureCopy = dict.culture || {};

    const regionsList = document.getElementById('footer-regions-list');
    if (regionsList) {
      regionsList.innerHTML = DESTINATIONS.map(function (dest) {
        return `<li><a href="#destinations">${escapeHtml(getDestDisplayName(dest))}</a></li>`;
      }).join('');
    }

    const contactLink = document.getElementById('footer-contact-link');
    if (contactLink) {
      contactLink.textContent = lang === 'ja' ? 'お問い合わせ・会社情報' : lang === 'mn' ? 'Холбоо барих' : 'Contact & Headquarters';
    }
    const rulesLink = document.getElementById('footer-rules-link');
    if (rulesLink) rulesLink.textContent = cultureCopy.tabRules || '5 Golden Rules of Etiquette';

    const touristPoliceEl = document.getElementById('footer-tourist-police');
    if (touristPoliceEl && BUSINESS.touristPolicePhone) {
      touristPoliceEl.textContent = BUSINESS.touristPolicePhone;
    }

    const citiesRow = document.getElementById('footer-cities-row');
    if (citiesRow && Array.isArray(BUSINESS.footerCities) && BUSINESS.footerCities.length > 0) {
      citiesRow.innerHTML = BUSINESS.footerCities.map(function (city, idx) {
        const sep = idx > 0 ? '<span aria-hidden="true" style="color:#cbd5e1;">·</span>' : '';
        return `${sep}<span>${escapeHtml(city)}</span>`;
      }).join('');
    }
  }

  function openDestinationModal(destId) {
    state.selectedDestinationId = destId;
    state.copiedCoords = false;
    renderDestinationModal();
    document.body.classList.add('modal-open');
  }

  function closeDestinationModal() {
    state.selectedDestinationId = null;
    const modal = document.getElementById('destination-modal');
    if (modal) modal.classList.add('hidden');
    if (!state.bookingOpen) document.body.classList.remove('modal-open');
  }

  function renderDestinationModal() {
    const modal = document.getElementById('destination-modal');
    const body = document.getElementById('destination-modal-body');
    if (!modal || !body) return;

    if (!state.selectedDestinationId) {
      modal.classList.add('hidden');
      return;
    }

    const dest = DESTINATIONS.find(function (d) { return d.id === state.selectedDestinationId; });
    if (!dest) return;

    const lang = state.language;
    const dict = t();
    const destCopy = dict.destinations || {};
    const displayName = getDestDisplayName(dest);
    const descriptionText = pickText(dest.description, lang);
    const bestSeasonText = pickText(dest.bestSeason, lang);
    const terrainText = pickText(dest.terrain, lang).split('、')[0].split(',')[0];
    const highlightsList = pickText(dest.highlights, lang) || [];
    const lat = Number(dest.coordinates.lat);
    const lng = Number(dest.coordinates.lng);
    const coordsString = `${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E`;
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

    body.innerHTML = `
      <div style="position:relative;height:16rem;width:100%;background:var(--bg-slate-100);">
        <img src="${dest.image}" alt="${escapeHtml(displayName)}" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;" />
        <div style="position:absolute;inset:0;background:linear-gradient(to top, rgba(2,6,23,0.82), rgba(2,6,23,0.22), transparent);"></div>
        <div style="position:absolute;bottom:1.25rem;left:1.5rem;right:1.5rem;color:#ffffff;">
          <div style="font-size:0.75rem;font-weight:600;color:#4ade80;margin-bottom:0.25rem;">
            ${escapeHtml(dest.mongolianName || '')} · ${escapeHtml(dest.region)}
          </div>
          <h2 style="font-size:1.625rem;font-weight:600;color:#ffffff;letter-spacing:-0.02em;">${escapeHtml(displayName)}</h2>
        </div>
      </div>

      <div style="padding:1.75rem;display:flex;flex-direction:column;gap:1.5rem;">
        <div>
          <h3 style="font-size:0.9375rem;font-weight:600;color:var(--text-950);margin-bottom:0.5rem;">
            ${lang === 'ja' ? '地域概要' : lang === 'mn' ? 'Танилцуулга' : 'Overview'}
          </h3>
          <p style="font-size:0.9375rem;color:var(--text-600);line-height:1.65;">${escapeHtml(descriptionText)}</p>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));gap:0.875rem;padding:1rem 1.125rem;background:var(--bg-slate-50);border-radius:var(--radius-lg);border:1px solid var(--border-light);">
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <span style="color:var(--accent-blue);display:flex;flex-shrink:0;">${icon('calendar', 20)}</span>
            <div>
              <div style="font-size:0.75rem;color:var(--text-500);">${escapeHtml(destCopy.bestSeasonLabel || 'Best Season')}</div>
              <div style="font-size:0.8125rem;font-weight:600;color:var(--text-900);">${escapeHtml(bestSeasonText)}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <span style="color:var(--accent-green);display:flex;flex-shrink:0;">${icon('mapPin', 20)}</span>
            <div>
              <div style="font-size:0.75rem;color:var(--text-500);">${lang === 'ja' ? 'ウランバートルからの距離' : lang === 'mn' ? 'Улаанбаатараас' : 'From Ulaanbaatar'}</div>
              <div class="tabular-nums" style="font-size:0.8125rem;font-weight:600;color:var(--text-900);">${dest.travelDistanceKm} ${escapeHtml(destCopy.fromUb || 'km from UB')}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <span style="color:var(--accent-blue);display:flex;flex-shrink:0;">${icon('compass', 20)}</span>
            <div style="min-width:0;">
              <div style="font-size:0.75rem;color:var(--text-500);">${escapeHtml(destCopy.terrainLabel || 'Terrain')}</div>
              <div style="font-size:0.8125rem;font-weight:600;color:var(--text-900);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(terrainText)}</div>
            </div>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.875rem 1rem;background:var(--bg-slate-50);border:1px solid var(--border-light);border-radius:var(--radius-lg);font-size:0.8125rem;">
          <div style="display:flex;align-items:center;gap:0.5rem;">
            <span style="color:var(--text-500);font-weight:500;">GPS Waypoint:</span>
            <span class="font-mono" style="color:var(--accent-green);font-weight:600;">${escapeHtml(coordsString)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem;">
            <button type="button" id="copy-coords-btn" style="padding:0.375rem 0.75rem;border-radius:var(--radius-md);background:#ffffff;border:1px solid var(--border-light);color:var(--text-700);font-size:0.8125rem;font-weight:500;display:inline-flex;align-items:center;gap:0.25rem;cursor:pointer;">
              ${state.copiedCoords ? icon('check', 14) : icon('copy', 14)}
              <span>${state.copiedCoords ? (lang === 'ja' ? 'コピー完了' : lang === 'mn' ? 'Хуулагдлаа' : 'Copied') : (lang === 'ja' ? '座標をコピー' : lang === 'mn' ? 'Координат хуулах' : 'Copy Coordinates')}</span>
            </button>
            <a href="${googleMapsUrl}" target="_blank" rel="noopener noreferrer" style="padding:0.375rem 0.75rem;border-radius:var(--radius-md);background:#f0f9ff;color:var(--accent-blue);font-size:0.8125rem;font-weight:600;border:1px solid #bfdbfe;display:inline-flex;align-items:center;gap:0.25rem;">
              <span>Google Maps</span>
              ${icon('externalLink', 14)}
            </a>
          </div>
        </div>

        <div>
          <h3 style="font-size:0.9375rem;font-weight:600;color:var(--text-950);margin-bottom:0.75rem;">
            ${lang === 'ja' ? '見どころ' : lang === 'mn' ? 'Үзэсгэлэнт газрууд' : 'Key Highlights'}
          </h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:0.625rem;">
            ${highlightsList.map(function (hl) {
              return `<div style="display:flex;align-items:flex-start;gap:0.5rem;font-size:0.8125rem;line-height:1.5;color:var(--text-700);padding:0.625rem 0.75rem;background:var(--bg-slate-50);border-radius:var(--radius-md);border:1px solid var(--border-light);"><span style="color:var(--accent-blue);font-weight:600;">•</span><span>${escapeHtml(hl)}</span></div>`;
            }).join('')}
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:flex-end;gap:0.75rem;padding-top:1rem;border-top:1px solid var(--border-light);">
          <button type="button" id="dest-modal-cancel" style="padding:0.5rem 1rem;font-size:0.8125rem;font-weight:600;color:var(--text-500);background:transparent;border:none;cursor:pointer;">
            ${lang === 'ja' ? '閉じる' : lang === 'mn' ? 'Хаах' : 'Close'}
          </button>
          <button type="button" id="dest-modal-book" class="btn-primary">
            ${escapeHtml(destCopy.bookTripButton || 'Book Trip')} (${escapeHtml(dest.region)})
          </button>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');

    const copyBtn = document.getElementById('copy-coords-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(`${lat}, ${lng}`);
        }
        state.copiedCoords = true;
        renderDestinationModal();
        clearTimeout(copyCoordsTimer);
        copyCoordsTimer = setTimeout(function () {
          state.copiedCoords = false;
          if (state.selectedDestinationId) renderDestinationModal();
        }, 2000);
      });
    }

    const cancelBtn = document.getElementById('dest-modal-cancel');
    if (cancelBtn) cancelBtn.addEventListener('click', closeDestinationModal);

    const bookBtn = document.getElementById('dest-modal-book');
    if (bookBtn) {
      bookBtn.addEventListener('click', function () {
        closeDestinationModal();
        openBookingModal(displayName);
      });
    }
  }

  function openBookingModal(prefill) {
    const lang = state.language;
    state.bookingOpen = true;
    state.bookingStep = 'form';
    state.bookingSubmitting = false;
    state.bookingStatusMode = '';
    state.bookingTour = prefill || (EXPEDITIONS[0] ? pickText(EXPEDITIONS[0].title, lang) : 'Custom Multi-Region Itinerary');
    renderBookingModal();
    document.body.classList.add('modal-open');
  }

  function closeBookingModal() {
    state.bookingOpen = false;
    state.bookingStep = 'form';
    state.bookingSubmitting = false;
    state.bookingStatusMode = '';
    const modal = document.getElementById('booking-modal');
    if (modal) modal.classList.add('hidden');
    if (!state.selectedDestinationId) document.body.classList.remove('modal-open');
  }

  function updateBookingQuote() {
    const lang = state.language;
    const dict = t();
    const bookingCopy = dict.booking || {};
    const quoteLabel = document.getElementById('booking-quote-label');
    const unit = lang === 'ja' ? '名様' : lang === 'mn' ? 'хүн' : 'Travelers';
    if (quoteLabel) quoteLabel.textContent = `${bookingCopy.quoteLabel || 'Inquiry Summary'} (${state.bookingTravelers} ${unit})`;
  }

  function renderBookingModal() {
    const modal = document.getElementById('booking-modal');
    if (!modal) return;
    modal.classList.toggle('hidden', !state.bookingOpen);
    if (!state.bookingOpen) return;

    const lang = state.language;
    const dict = t();
    const expCopy = dict.expeditions || {};
    const bookingCopy = dict.booking || {};
    const formWrap = document.getElementById('booking-form-wrap');
    const confirmedWrap = document.getElementById('booking-confirmed-wrap');

    if (formWrap && confirmedWrap) {
      formWrap.classList.toggle('hidden', state.bookingStep !== 'form');
      confirmedWrap.classList.toggle('hidden', state.bookingStep !== 'confirmed');
    }

    if (state.bookingStep === 'form') {
      const selectEl = document.getElementById('booking-tour-select');
      if (selectEl) {
        const customVal = lang === 'ja' ? 'カスタム遠征ルート' : lang === 'mn' ? 'Захиалгат аяллын маршрут' : 'Custom Multi-Region Itinerary';
        const customLabel = lang === 'ja' ? 'カスタム遠征ルート（希望に合わせて作成）' : lang === 'mn' ? 'Захиалгат аяллын маршрут' : 'Custom Multi-Region Itinerary';
        let optionsHtml = EXPEDITIONS.map(function (exp) {
          const titleText = pickText(exp.title, lang);
          return `<option value="${escapeHtml(titleText)}">${escapeHtml(titleText)} (${exp.durationDays} ${escapeHtml(expCopy.days || 'Days')})</option>`;
        }).join('');
        optionsHtml += `<option value="${escapeHtml(customVal)}">${escapeHtml(customLabel)}</option>`;
        if (state.bookingTour && !EXPEDITIONS.some(function (e) { return pickText(e.title, lang) === state.bookingTour; }) && state.bookingTour !== customVal) {
          optionsHtml = `<option value="${escapeHtml(state.bookingTour)}">${escapeHtml(state.bookingTour)}</option>` + optionsHtml;
        }
        selectEl.innerHTML = optionsHtml;
        selectEl.value = state.bookingTour;
      }

      const lodgingGrid = document.getElementById('booking-lodging-grid');
      if (lodgingGrid) {
        const lodgingOptions = [
          { id: 'ger-standard', label: lang === 'ja' ? 'ツーリストゲル' : lang === 'mn' ? 'Жуулчны гэр бааз' : 'Tourist Ger Camp', sub: lang === 'ja' ? '暖炉付き伝統フェルトゲル' : lang === 'mn' ? 'Зуух галлагаатай эсгий гэр' : 'Traditional felt yurt with wood stove' },
          { id: 'homestay', label: lang === 'ja' ? '遊牧民ホームステイ' : lang === 'mn' ? 'Малчин өрхөд хоноглох' : 'Nomad Homestay', sub: lang === 'ja' ? '現役遊牧民の暮らしに密着' : lang === 'mn' ? 'Малчин айлын өдөр тутмын амьдрал' : 'Sleep with authentic herder families' },
          { id: 'deluxe', label: lang === 'ja' ? '高級グランピングゲル' : lang === 'mn' ? 'Люкс зэрэглэлийн гэр' : 'Deluxe Glamping Ger', sub: lang === 'ja' ? '専用シャワー・トイレ・電源完備' : lang === 'mn' ? 'Дотроо ариун цэврийн өрөөтэй' : 'En-suite bathroom & solar power' }
        ];
        lodgingGrid.innerHTML = lodgingOptions.map(function (item) {
          const isSelected = state.bookingLodging === item.id;
          return `
            <button type="button" class="lodging-btn ${isSelected ? 'selected' : ''}" data-lodging="${item.id}">
              <div style="font-weight:600;color:${isSelected ? 'var(--accent-blue)' : 'var(--text-950)'};">${escapeHtml(item.label)}</div>
              <div style="font-size:0.75rem;color:var(--text-500);margin-top:0.1875rem;line-height:1.45;">${escapeHtml(item.sub)}</div>
            </button>
          `;
        }).join('');

        lodgingGrid.querySelectorAll('[data-lodging]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            state.bookingLodging = btn.getAttribute('data-lodging');
            renderBookingModal();
          });
        });
      }

      updateBookingQuote();

      const aboutCopy = dict.about || {};
      const bookingSubmitBtn = document.getElementById('booking-submit-btn');
      const bookingSubmitLabel = document.getElementById('booking-submit-label');
      const bookingStatusBox = document.getElementById('booking-status-box');
      const bookingStatusText = document.getElementById('booking-status-text');
      const bookingMailtoLink = document.getElementById('booking-mailto-fallback');
      const bookingMailtoLabel = document.getElementById('booking-mailto-label');

      if (bookingSubmitBtn) bookingSubmitBtn.disabled = state.bookingSubmitting;
      if (bookingSubmitLabel) {
        bookingSubmitLabel.textContent = state.bookingSubmitting
          ? (aboutCopy.formSending || 'Sending Inquiry...')
          : (bookingCopy.submitButton || 'Submit Expedition Inquiry');
      }
      if (bookingStatusBox) {
        const showStatus = Boolean(state.bookingStatusMode);
        bookingStatusBox.classList.toggle('hidden', !showStatus);
        if (showStatus) {
          if (bookingStatusText) {
            bookingStatusText.textContent = state.bookingStatusMode === 'pending'
              ? (aboutCopy.formPendingSetup || 'Online form delivery is almost ready. Click below to send this exact message directly by email to our team.')
              : (aboutCopy.formError || 'We could not send your message automatically right now. Please click below to send it directly by email.');
          }
          if (bookingMailtoLink) {
            bookingMailtoLink.setAttribute('href', buildMailtoFallbackUrl({
              type: 'booking',
              reference: state.bookingRef || 'DRAFT',
              name: state.bookingName,
              email: state.bookingEmail,
              phone: state.bookingPhone,
              tourOrSubject: state.bookingTour,
              departureDate: state.bookingDate,
              travelers: state.bookingTravelers,
              lodging: state.bookingLodging,
              message: state.bookingNotes
            }));
          }
          if (bookingMailtoLabel) {
            bookingMailtoLabel.textContent = aboutCopy.formMailtoBtn || 'Send via Email App';
          }
        }
      }
    } else {
      const refBadge = document.getElementById('booking-ref-badge');
      const stepsEl = document.getElementById('booking-next-steps');
      const brandLabel = BUSINESS.brandName || 'IRIS TOURS';
      if (refBadge) refBadge.textContent = `${bookingCopy.refLabel || 'BOOKING REFERENCE'}: ${state.bookingRef}`;
      if (stepsEl) {
        const s1 = lang === 'ja' ? `確認メールが ${state.bookingEmail} 宛てに送信されました。` : lang === 'mn' ? `Баталгаажуулалт ${state.bookingEmail} хаяг руу илгээгдлээ.` : `A confirmation copy has been queued for ${state.bookingEmail}.`;
        const s2 = lang === 'ja' ? `${brandLabel}の専任ツアーディレクターがルートと車両を手配します。` : lang === 'mn' ? `${brandLabel}-ийн аяллын менежер замын байдал, унааг шалгана.` : `Our senior ${brandLabel} expedition leader in Ulaanbaatar will review seasonal trail conditions.`;
        const s3 = lang === 'ja' ? 'GPS座標付き日程表、持ち物チェックリストをお送りします。' : lang === 'mn' ? 'Өдөр тутмын GPS координаттай маршрут, аяллын хувцасны жагсаалтыг илгээнэ.' : 'You will receive a day-by-day GPS coordinate route and packing checklist.';
        stepsEl.innerHTML = `
          <div style="font-weight:600;color:var(--text-950);display:flex;align-items:center;gap:0.375rem;">
            <span style="color:var(--accent-blue);display:flex;">${icon('compass', 14)}</span>
            <span>${escapeHtml(bookingCopy.whatNext || 'What Happens Next:')}</span>
          </div>
          <p style="color:var(--text-600);font-size:0.8125rem;line-height:1.6;">1. ${escapeHtml(s1)}</p>
          <p style="color:var(--text-600);font-size:0.8125rem;line-height:1.6;">2. ${escapeHtml(s2)}</p>
          <p style="color:var(--text-600);font-size:0.8125rem;line-height:1.6;">3. ${escapeHtml(s3)}</p>
        `;
      }
    }
  }

  function renderAll() {
    applyStaticTranslations();
    renderHeroSlideshow();
    renderSoundscapeButton();
    renderDestinations();
    renderExpeditions();
    renderPlanner();
    renderCulture();
    renderToolkitDynamic();
    renderAbout();
    renderReviews();
    renderFaqs();
    renderFooter();
    if (state.selectedDestinationId) renderDestinationModal();
    if (state.bookingOpen) renderBookingModal();
  }

  function startCarouselTimer() {
    clearInterval(slideTimer);
    if (HERO_SLIDES.length <= 1) return;
    slideTimer = setInterval(function () {
      if (!state.isPaused) {
        state.currentSlide = (state.currentSlide + 1) % HERO_SLIDES.length;
        renderHeroSlideshow();
      }
    }, 6000);
  }

  function bindStaticEvents() {
    // Language buttons
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const lang = btn.getAttribute('data-lang');
        state.language = lang;
        try {
          localStorage.setItem('gomongolia_lang', lang);
        } catch (e) {
          // ignore
        }
        renderAll();
      });
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.innerHTML = icon('menu', 20);
      mobileMenuBtn.addEventListener('click', function () {
        state.mobileMenuOpen = !state.mobileMenuOpen;
        mobileDrawer.classList.toggle('hidden', !state.mobileMenuOpen);
        mobileMenuBtn.innerHTML = state.mobileMenuOpen ? icon('x', 20) : icon('menu', 20);
      });
      mobileDrawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          state.mobileMenuOpen = false;
          mobileDrawer.classList.add('hidden');
          mobileMenuBtn.innerHTML = icon('menu', 20);
        });
      });
    }

    // Book triggers
    document.querySelectorAll('[data-open-booking]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (mobileDrawer && state.mobileMenuOpen) {
          state.mobileMenuOpen = false;
          mobileDrawer.classList.add('hidden');
          if (mobileMenuBtn) mobileMenuBtn.innerHTML = icon('menu', 20);
        }
        openBookingModal();
      });
    });

    // Hero carousel controls
    const carousel = document.getElementById('hero-carousel');
    if (carousel) {
      carousel.addEventListener('mouseenter', function () {
        state.isPaused = true;
        renderHeroSlideshow();
      });
      carousel.addEventListener('mouseleave', function () {
        state.isPaused = false;
        renderHeroSlideshow();
      });
    }

    const pauseBtn = document.getElementById('hero-pause-btn');
    if (pauseBtn) {
      pauseBtn.addEventListener('click', function () {
        state.isPaused = !state.isPaused;
        renderHeroSlideshow();
      });
    }

    const prevBtn = document.getElementById('hero-prev-btn');
    if (prevBtn) {
      prevBtn.innerHTML = icon('chevronLeft', 20);
      prevBtn.addEventListener('click', function () {
        if (HERO_SLIDES.length === 0) return;
        state.currentSlide = (state.currentSlide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
        renderHeroSlideshow();
      });
    }

    const nextBtn = document.getElementById('hero-next-btn');
    if (nextBtn) {
      nextBtn.innerHTML = icon('chevronRight', 20);
      nextBtn.addEventListener('click', function () {
        if (HERO_SLIDES.length === 0) return;
        state.currentSlide = (state.currentSlide + 1) % HERO_SLIDES.length;
        renderHeroSlideshow();
      });
    }

    const exploreBtn = document.getElementById('hero-explore-btn');
    if (exploreBtn) {
      exploreBtn.addEventListener('click', function () {
        const el = document.getElementById('destinations');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    }

    const soundBtn = document.getElementById('soundscape-btn');
    if (soundBtn) {
      soundBtn.addEventListener('click', function () {
        state.isPlayingAudio = soundscape.toggle();
        renderSoundscapeButton();
      });
    }

    // Planner controls
    const durationSlider = document.getElementById('planner-duration-slider');
    if (durationSlider) {
      durationSlider.addEventListener('input', function () {
        state.plannerDuration = Number(durationSlider.value);
        renderPlanner();
      });
    }

    const monthSelect = document.getElementById('planner-month-select');
    if (monthSelect) {
      monthSelect.addEventListener('change', function () {
        state.plannerMonth = monthSelect.value;
        renderPlanner();
      });
    }

    const plannerQuoteBtn = document.getElementById('planner-quote-btn');
    if (plannerQuoteBtn) {
      plannerQuoteBtn.addEventListener('click', function () {
        const calc = getPlannerComputation();
        const summary = `${state.plannerDuration}-Day Plan: ${state.plannerRegions.join(', ')} (${state.plannerStyle.toUpperCase()}, ${state.plannerMonth}). Est. ${calc.totalKm} km.`;
        openBookingModal(summary);
      });
    }

    // Culture tabs
    document.querySelectorAll('[data-culture-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.cultureTab = btn.getAttribute('data-culture-tab');
        renderCulture();
      });
    });

    // Toolkit inputs
    const amountInput = document.getElementById('currency-amount-input');
    if (amountInput) {
      amountInput.addEventListener('input', function () {
        state.foreignAmount = Math.max(1, Number(amountInput.value) || 1);
        renderToolkitDynamic();
      });
    }

    const currencySelect = document.getElementById('currency-code-select');
    if (currencySelect) {
      currencySelect.addEventListener('change', function () {
        state.currency = currencySelect.value;
        renderToolkitDynamic();
      });
    }

    const visaSearchInput = document.getElementById('visa-search-input');
    if (visaSearchInput) {
      visaSearchInput.addEventListener('input', function () {
        state.visaSearch = visaSearchInput.value;
        renderToolkitDynamic();
      });
    }

    // About Us interactions
    const copyAddrBtn = document.getElementById('copy-address-btn');
    if (copyAddrBtn) {
      copyAddrBtn.addEventListener('click', function () {
        const addrToCopy = BUSINESS.clipboardAddress || pickText(BUSINESS.officeAddress, state.language) || 'Flower Hotel West Wing 100A, Zaluuchuud street-1, Bayanzurkh district-18, Ulaanbaatar 15160, Mongolia';
        if (navigator.clipboard) {
          navigator.clipboard.writeText(addrToCopy);
        }
        state.copiedAddress = true;
        renderAbout();
        clearTimeout(copyAddrTimer);
        copyAddrTimer = setTimeout(function () {
          state.copiedAddress = false;
          renderAbout();
        }, 2500);
      });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        if (state.contactSubmitting) return;
        const nameEl = document.getElementById('contact-name');
        const emailEl = document.getElementById('contact-email');
        const subjEl = document.getElementById('contact-subject');
        const msgEl = document.getElementById('contact-message');
        const hpEl = document.getElementById('contact-website');
        state.contactForm.name = nameEl ? nameEl.value.trim() : '';
        state.contactForm.email = emailEl ? emailEl.value.trim() : '';
        state.contactForm.subject = subjEl ? subjEl.value : 'General Expedition Inquiry';
        state.contactForm.message = msgEl ? msgEl.value.trim() : '';
        if (!state.contactForm.name || !isValidEmail(state.contactForm.email) || !state.contactForm.message) return;

        state.contactRef = `IRIS-MSG-${Math.floor(1000 + Math.random() * 9000)}`;
        state.contactSubmitting = true;
        state.contactStatusMode = '';
        renderAbout();

        const res = await sendInquiryWebhook({
          type: 'contact',
          reference: state.contactRef,
          language: state.language,
          name: state.contactForm.name,
          email: state.contactForm.email,
          tourOrSubject: state.contactForm.subject,
          message: state.contactForm.message
        }, hpEl ? hpEl.value : '');

        state.contactSubmitting = false;
        if (res.ok) {
          state.contactSubmitted = true;
          state.contactStatusMode = '';
        } else {
          state.contactStatusMode = res.mode || 'error';
        }
        renderAbout();
      });
    }

    const contactResetBtn = document.getElementById('contact-reset-btn');
    if (contactResetBtn) {
      contactResetBtn.addEventListener('click', function () {
        state.contactSubmitted = false;
        state.contactSubmitting = false;
        state.contactStatusMode = '';
        state.contactRef = '';
        state.contactForm = { name: '', email: '', subject: 'General Expedition Inquiry', message: '' };
        const formEl = document.getElementById('contact-form');
        if (formEl) formEl.reset();
        renderAbout();
      });
    }

    // Destination modal close
    const destModal = document.getElementById('destination-modal');
    const destCloseBtn = document.getElementById('destination-modal-close');
    if (destCloseBtn) destCloseBtn.addEventListener('click', closeDestinationModal);
    if (destModal) {
      destModal.addEventListener('click', function (e) {
        if (e.target === destModal) closeDestinationModal();
      });
    }

    // Booking modal controls
    const bookingModal = document.getElementById('booking-modal');
    const bookingCloseBtn = document.getElementById('booking-modal-close');
    const bookingCancelBtn = document.getElementById('booking-cancel-btn');
    const bookingReturnBtn = document.getElementById('booking-return-btn');

    if (bookingCloseBtn) bookingCloseBtn.addEventListener('click', closeBookingModal);
    if (bookingCancelBtn) bookingCancelBtn.addEventListener('click', closeBookingModal);
    if (bookingReturnBtn) bookingReturnBtn.addEventListener('click', closeBookingModal);
    if (bookingModal) {
      bookingModal.addEventListener('click', function (e) {
        if (e.target === bookingModal) closeBookingModal();
      });
    }

    const bookingTourSelect = document.getElementById('booking-tour-select');
    if (bookingTourSelect) {
      bookingTourSelect.addEventListener('change', function () {
        state.bookingTour = bookingTourSelect.value;
        updateBookingQuote();
      });
    }

    const bookingDateInput = document.getElementById('booking-date-input');
    if (bookingDateInput) {
      bookingDateInput.addEventListener('change', function () {
        state.bookingDate = bookingDateInput.value;
      });
    }

    const bookingTravelersInput = document.getElementById('booking-travelers-input');
    if (bookingTravelersInput) {
      bookingTravelersInput.addEventListener('input', function () {
        state.bookingTravelers = Math.max(1, Number(bookingTravelersInput.value) || 1);
        updateBookingQuote();
      });
    }

    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        if (state.bookingSubmitting) return;
        const nameInput = document.getElementById('booking-name-input');
        const emailInput = document.getElementById('booking-email-input');
        const phoneInput = document.getElementById('booking-phone-input');
        const notesInput = document.getElementById('booking-notes-input');
        const hpInput = document.getElementById('booking-website');
        state.bookingName = nameInput ? nameInput.value.trim() : '';
        state.bookingEmail = emailInput ? emailInput.value.trim() : '';
        state.bookingPhone = phoneInput ? phoneInput.value.trim() : '';
        state.bookingNotes = notesInput ? notesInput.value.trim() : '';
        if (!state.bookingName || !isValidEmail(state.bookingEmail)) return;

        state.bookingRef = `IRIS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
        state.bookingSubmitting = true;
        state.bookingStatusMode = '';
        renderBookingModal();

        const res = await sendInquiryWebhook({
          type: 'booking',
          reference: state.bookingRef,
          language: state.language,
          name: state.bookingName,
          email: state.bookingEmail,
          phone: state.bookingPhone,
          tourOrSubject: state.bookingTour,
          departureDate: state.bookingDate,
          travelers: state.bookingTravelers,
          lodging: state.bookingLodging,
          message: state.bookingNotes
        }, hpInput ? hpInput.value : '');

        state.bookingSubmitting = false;
        if (res.ok) {
          state.bookingStep = 'confirmed';
          state.bookingStatusMode = '';
        } else {
          state.bookingStatusMode = res.mode || 'error';
        }
        renderBookingModal();
      });
    }

    // Escape closes active modals
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (state.selectedDestinationId) closeDestinationModal();
        if (state.bookingOpen) closeBookingModal();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindStaticEvents();
    renderAll();
    startCarouselTimer();
  });
})();
