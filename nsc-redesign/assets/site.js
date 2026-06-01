(function () {
  'use strict';
  const content = window.NSC_CONTENT;
  if (!content) return;

  const body      = document.body;
  const pageKey   = body.dataset.page || 'home';
  const routeMode = body.dataset.routeMode || 'root';
  const app       = document.getElementById('app');
  const page      = content.PAGES[pageKey] || content.PAGES.home;

  /* ── Image map — FIXED (school-theme.png was 591×208, unusable as hero) ── */
  const IMG_MAP = {
    home:        'front-of',
    about:       'staff-2',      /* was school-theme.png — tiny/broken */
    learning:    'students-pe',
    news:        'students-pe',
    'nsc-life':  'students-pe',
    parents:     'staff-1',
    contact:     'front-of',
    other:       'staff-2',
  };

  function imgPath(name) {
    const prefix = routeMode === 'page' ? '../' : '';
    return `${prefix}assets/images/${name}.png`;
  }

  function heroImageFor(slug) {
    if (slug === 'home') return imgPath('front-of');
    if (slug === 'contact') return imgPath('staff-1');
    if (slug === 'news' || slug.startsWith('newsletter-')) return imgPath('students-pe');
    const cat = content.PAGES[slug]?.category || 'about';
    return imgPath(IMG_MAP[cat] || 'front-of');
  }

  /* ── Utils ──────────────────────────────────────────────────────────── */
  function esc(v) {
    return String(v)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }

  function slugFromHref(href) {
    const v = String(href || '');
    if (v === 'index.html' || v === './' || v === '/' || v === '#') return 'home';
    const m = v.match(/(?:^|\/)([^/]+)\.html$/);
    return m ? m[1] : '';
  }

  function routeHref(slug) {
    if (slug === 'home') return routeMode === 'page' ? '../index.html' : 'index.html';
    return routeMode === 'page' ? `${slug}.html` : `pages/${slug}.html`;
  }

  function resolveHref(href) {
    if (!href) return routeHref('home');
    if (/^(https?:|mailto:|tel:)/.test(href)) return href;
    if (href.startsWith('#')) return href;
    if (href === 'index.html' || href === './' || href === '/') return routeHref('home');
    const slug = slugFromHref(href);
    if (slug && content.PAGES[slug]) return routeHref(slug);
    if (href.startsWith('pages/')) return routeMode === 'page' ? href.replace(/^pages\//, '') : href;
    return href;
  }

  function categoryLabel(cat) {
    return {
      home:'Welcome', about:'Our School', learning:'Curriculum',
      news:'News & Events', 'nsc-life':'NSC Life',
      parents:'Parents & Carers', contact:'Contact', other:'Information'
    }[cat] || 'Northstowe';
  }

  /* ── Logo SVG ───────────────────────────────────────────────────────── */
  const logoSvg = `<svg class="brand__mark" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="40" height="40" rx="10" fill="#1a0a2e"/>
    <path d="M12 28V12h4l4 10 4-10h4v16h-3V17l-4 11h-2l-4-11v11h-3z" fill="white"/>
  </svg>`;

  /* ── Chevron SVG ────────────────────────────────────────────────────── */
  const chevron = `<svg class="nav-chevron" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg>`;

  /* ── External link icon ─────────────────────────────────────────────── */
  const extIcon = `<svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 2H2v6h6V6M5 1h4v4M5 5l4-4"/></svg>`;

  /* ── Shared: key points ──────────────────────────────────────────────── */
  function keyPointsMarkup(points) {
    if (!points || !points.length) return '';
    return `<div class="key-points reveal-group">
      ${points.map((p, i) => `
        <div class="key-point reveal">
          <div class="key-point__num">${i + 1}</div>
          <div class="key-point__text">${esc(p)}</div>
        </div>`).join('')}
    </div>`;
  }

  /* ── Shared: related link list ──────────────────────────────────────── */
  function relatedLinkList(slugs) {
    const items = slugs.filter(s => content.PAGES[s]).slice(0, 8);
    if (!items.length) return '';
    return `<div class="link-list reveal-group">
      ${items.map(s => {
        const t = content.PAGES[s];
        return `<a class="link-row reveal" href="${routeHref(s)}">
          <span>${esc(t.title)}</span>
          <span class="link-row__arrow">→</span>
        </a>`;
      }).join('')}
    </div>`;
  }

  /* ── Shared: card grid ──────────────────────────────────────────────── */
  function relatedCards(slugs) {
    return slugs.filter((s, i, l) => s && l.indexOf(s) === i).slice(0, 6).map(s => {
      const r = content.PAGES[s];
      if (!r) return '';
      return `<div class="card-shell reveal">
        <a class="card" href="${routeHref(s)}">
          <div class="card__meta">${esc(categoryLabel(r.category))}</div>
          <h3 class="card__title">${esc(r.title)}</h3>
          <p class="card__text">${esc(r.summary)}</p>
          <span class="card__arrow">Explore →</span>
        </a>
      </div>`;
    }).join('');
  }

  /* ── Shared: page hero ──────────────────────────────────────────────── */
  function pageHeroMarkup() {
    const img = heroImageFor(pageKey);
    const sameCat = Object.entries(content.PAGES)
      .filter(([s, p]) => s !== pageKey && p.category === page.category)
      .map(([s]) => s)[0];
    return `
      <section class="page-hero reveal">
        <img class="page-hero__img" src="${img}" alt="${esc(page.title)} — Northstowe Secondary College" loading="eager">
        <div class="page-hero__overlay"></div>
        <div class="page-hero__copy">
          <span class="eyebrow">${esc(categoryLabel(page.category))}</span>
          <h1>${esc(page.title)}</h1>
          <p class="page-hero__lede">${esc(page.summary)}</p>
          <div class="page-hero__actions">
            <a class="btn btn-primary" href="${page.officialUrl}" target="_blank" rel="noreferrer">View official page</a>
            ${sameCat ? `<a class="btn btn-outline" href="${routeHref(sameCat)}">Next: ${esc(content.PAGES[sameCat].title)}</a>` : ''}
            <a class="source-link" href="${page.officialUrl}" target="_blank" rel="noreferrer">northstowesc.org</a>
          </div>
        </div>
      </section>`;
  }

  /* ── HOME ───────────────────────────────────────────────────────────── */
  function homeMarkup() {
    const home = content.PAGES.home;
    return `
      <section class="hero">
        <div class="hero__media">
          <img class="hero__img" src="${imgPath('front-of')}" alt="Northstowe Secondary College campus — front entrance" loading="eager">
          <div class="hero__overlay"></div>
        </div>
        <div class="hero__body">
          <div class="hero__content reveal">
            <span class="eyebrow">Welcome to Northstowe</span>
            <h1>Inspiring <span>Achievement</span><br>for All</h1>
            <p class="lede">${esc(home.summary)}</p>
            <div class="hero__actions">
              <a class="btn btn-primary" href="${routeHref('welcome')}">Welcome message</a>
              <a class="btn btn-outline" href="${routeHref('admissions')}">Join us</a>
              <a class="source-link" href="${home.officialUrl}" target="_blank" rel="noreferrer">Official site ${extIcon}</a>
            </div>
          </div>
        </div>
        <div class="hero__stats">
          <div class="hero__stats-inner">
            <div class="hero__stat">
              <span class="hero__stat-value">2019</span>
              <span class="hero__stat-label">Year opened</span>
            </div>
            <div class="hero__stat">
              <span class="hero__stat-value">11–18</span>
              <span class="hero__stat-label">Age range</span>
            </div>
            <div class="hero__stat">
              <span class="hero__stat-value">3</span>
              <span class="hero__stat-label">School houses</span>
            </div>
            <div class="hero__stat">
              <span class="hero__stat-value">CMAT</span>
              <span class="hero__stat-label">Trust member</span>
            </div>
          </div>
        </div>
      </section>

      <div class="w-inner">
        <section class="page-section">
          <div class="section-head">
            <div>
              <h2 class="section-title">Quick access</h2>
              <p class="section-body">Everything parents, students, and staff need.</p>
            </div>
          </div>
          <div class="quick-grid reveal-group">
            <a class="quick-card reveal" href="${content.EXTERNAL_LINKS.parentPortal}" target="_blank" rel="noreferrer">
              <div class="quick-card__icon">👪</div>
              <span class="quick-card__label">Parent Portal</span>
              <span class="quick-card__sub">MCAS login</span>
            </a>
            <a class="quick-card reveal" href="${content.EXTERNAL_LINKS.studentEmail}" target="_blank" rel="noreferrer">
              <div class="quick-card__icon">✉️</div>
              <span class="quick-card__label">Student Email</span>
              <span class="quick-card__sub">Outlook Office 365</span>
            </a>
            <a class="quick-card reveal" href="${routeHref('term-dates-2025-2026')}">
              <div class="quick-card__icon">📅</div>
              <span class="quick-card__label">Term Dates</span>
              <span class="quick-card__sub">2025–2026</span>
            </a>
            <a class="quick-card reveal" href="${routeHref('school-day')}">
              <div class="quick-card__icon">🕐</div>
              <span class="quick-card__label">School Day</span>
              <span class="quick-card__sub">Timetable & hours</span>
            </a>
          </div>
        </section>

        <section class="page-section">
          <div class="section-head">
            <div>
              <h2 class="section-title">Explore the school</h2>
              <p class="section-body">Find information about every area of school life.</p>
            </div>
            <a class="source-link source-link--light" href="${routeHref('sitemap')}">Full sitemap →</a>
          </div>
          <div class="card-grid reveal-group">
            ${relatedCards(['about-us', 'curriculum', 'admissions', 'news', 'parents-carers', 'contact'])}
          </div>
        </section>

        <section class="page-section">
          <div class="section-head">
            <div>
              <h2 class="section-title">Latest newsletters</h2>
            </div>
            <a class="source-link source-link--light" href="${routeHref('news')}">All news →</a>
          </div>
          <div class="news-grid reveal-group">
            ${content.NEWS.slice(0, 3).map((item, i) => `
              <a class="news-card reveal ${i === 0 ? 'news-card--featured' : ''}" href="${routeHref(item.route)}">
                <div class="news-card__date">${esc(item.date)}</div>
                <h3 class="news-card__title">${esc(item.title)}</h3>
                <span class="action-link">Read newsletter →</span>
              </a>`).join('')}
          </div>
        </section>

        <section class="page-section">
          <div class="section-head">
            <h2 class="section-title">Our campus</h2>
          </div>
          <div class="staff-strip reveal-group">
            <div class="staff-strip__photo reveal">
              <img src="${imgPath('students-pe')}" alt="Students at Northstowe Secondary College" loading="lazy">
              <div class="staff-strip__caption">Students in action</div>
            </div>
            <div class="staff-strip__photo reveal">
              <img src="${imgPath('staff-2')}" alt="Staff at Northstowe Secondary College" loading="lazy">
              <div class="staff-strip__caption">Our teaching team</div>
            </div>
          </div>
        </section>

        <section class="page-section">
          <div class="section-head">
            <h2 class="section-title">Contact the school</h2>
          </div>
          <div class="info-strip reveal">
            <a class="info-chip" href="${content.CONTACT.phoneTel}">
              <span class="info-chip__label">Tel</span> ${esc(content.CONTACT.phone)}
            </a>
            <a class="info-chip" href="${content.CONTACT.emailLink}">
              <span class="info-chip__label">Email</span> ${esc(content.CONTACT.email)}
            </a>
            <a class="info-chip" href="${content.CONTACT.mapsUrl}" target="_blank" rel="noreferrer">
              <span class="info-chip__label">Address</span> ${esc(content.CONTACT.address.join(', '))}
            </a>
            <a class="info-chip" href="${routeHref('contact')}">
              <span class="info-chip__label">More</span> Contact page →
            </a>
          </div>
        </section>
      </div>`;
  }

  /* ── ABOUT ──────────────────────────────────────────────────────────── */
  function aboutMarkup() {
    const sameCat = Object.entries(content.PAGES)
      .filter(([s, p]) => s !== pageKey && p.category === 'about')
      .map(([s]) => s).slice(0, 8);
    const related = (page.relatedRoutes || []).filter(s => content.PAGES[s]);
    return `
      ${pageHeroMarkup()}
      <section class="page-section">
        <div class="section-head"><h2 class="section-title">Overview</h2></div>
        <div class="prose reveal"><p>${esc(page.summary)}</p></div>
        ${keyPointsMarkup(page.keyPoints)}
      </section>
      <section class="page-section">
        <div class="section-head">
          <h2 class="section-title">More in Our School</h2>
          <a class="source-link source-link--light" href="${routeHref('our-school')}">Section →</a>
        </div>
        ${relatedLinkList(sameCat.length ? sameCat : related)}
      </section>`;
  }

  /* ── LEARNING ───────────────────────────────────────────────────────── */
  function learningMarkup() {
    const related = (page.relatedRoutes || []).filter(s => content.PAGES[s]);
    const sameCat = Object.entries(content.PAGES)
      .filter(([s, p]) => s !== pageKey && p.category === 'learning')
      .map(([s]) => s).slice(0, 8);
    return `
      ${pageHeroMarkup()}
      <section class="page-section">
        <div class="section-head"><h2 class="section-title">Key information</h2></div>
        ${keyPointsMarkup(page.keyPoints)}
      </section>
      <section class="page-section">
        <div class="section-head">
          <h2 class="section-title">Curriculum pages</h2>
          <a class="source-link source-link--light" href="${routeHref('curriculum')}">Overview →</a>
        </div>
        <div class="card-grid reveal-group">
          ${(sameCat.length ? sameCat : related).filter(s => content.PAGES[s]).slice(0, 6).map(s => {
            const p = content.PAGES[s];
            return `<div class="card-shell reveal">
              <a class="card" href="${routeHref(s)}">
                <h3 class="card__title">${esc(p.title)}</h3>
                <p class="card__text">${esc(p.summary)}</p>
                <span class="card__arrow">Explore →</span>
              </a>
            </div>`;
          }).join('')}
        </div>
      </section>`;
  }

  /* ── NEWS ───────────────────────────────────────────────────────────── */
  function newsMarkup() {
    if (pageKey === 'news') return newsHubMarkup();
    return `
      ${pageHeroMarkup()}
      <section class="page-section">
        <div class="section-head"><h2 class="section-title">Newsletter details</h2></div>
        <div class="prose reveal"><p>${esc(page.summary)}</p></div>
        <div style="margin-top:1.25rem" class="reveal">
          <a class="btn btn-primary" href="${page.officialUrl}" target="_blank" rel="noreferrer">Read on official site</a>
          <a class="btn btn-secondary" href="${routeHref('news')}" style="margin-left:0.5rem">← All news</a>
        </div>
      </section>
      <section class="page-section">
        <div class="section-head"><h2 class="section-title">More newsletters</h2></div>
        ${relatedLinkList(content.NEWS.filter(n => n.route !== pageKey).slice(0, 6).map(n => n.route))}
      </section>`;
  }

  function newsHubMarkup() {
    return `
      ${pageHeroMarkup()}
      <section class="page-section">
        <div class="news-grid reveal-group">
          ${content.NEWS.map((item, i) => `
            <a class="news-card reveal ${i === 0 ? 'news-card--featured' : ''}" href="${routeHref(item.route)}">
              <div class="news-card__date">${esc(item.date)}</div>
              <h3 class="news-card__title">${esc(item.title)}</h3>
              <span class="action-link">Read →</span>
            </a>`).join('')}
        </div>
      </section>
      <section class="page-section">
        <div class="section-head"><h2 class="section-title">Term dates and calendar</h2></div>
        ${relatedLinkList(['calendar', 'term-dates-2025-2026', 'term-dates-2026-2027', 'term-dates-2027-2028'])}
      </section>`;
  }

  /* ── NSC LIFE ───────────────────────────────────────────────────────── */
  function nscLifeMarkup() {
    const sameCat = Object.entries(content.PAGES)
      .filter(([s, p]) => s !== pageKey && p.category === 'nsc-life')
      .map(([s]) => s).slice(0, 8);
    return `
      ${pageHeroMarkup()}
      <section class="page-section">
        <div class="section-head"><h2 class="section-title">Overview</h2></div>
        <div class="prose reveal"><p>${esc(page.summary)}</p></div>
        ${keyPointsMarkup(page.keyPoints)}
      </section>
      <section class="page-section">
        <div class="section-head">
          <h2 class="section-title">More in NSC Life</h2>
          <a class="source-link source-link--light" href="${routeHref('school-day')}">Section →</a>
        </div>
        ${relatedLinkList(sameCat)}
      </section>`;
  }

  /* ── PARENTS ────────────────────────────────────────────────────────── */
  function parentsMarkup() {
    const sameCat = Object.entries(content.PAGES)
      .filter(([s, p]) => s !== pageKey && p.category === 'parents')
      .map(([s]) => s).slice(0, 6);
    const related = (page.relatedRoutes || []).filter(s => content.PAGES[s]);
    return `
      ${pageHeroMarkup()}
      <section class="page-section">
        <div class="section-head"><h2 class="section-title">What you need to know</h2></div>
        ${keyPointsMarkup(page.keyPoints)}
      </section>
      <section class="page-section">
        <div class="section-head">
          <h2 class="section-title">More for parents</h2>
          <a class="source-link source-link--light" href="${routeHref('parents-carers')}">Section →</a>
        </div>
        ${relatedLinkList(sameCat.length ? sameCat : related)}
      </section>`;
  }

  /* ── CONTACT ────────────────────────────────────────────────────────── */
  function contactMarkup() {
    return `
      ${pageHeroMarkup()}
      <section class="page-section">
        <div class="section-head"><h2 class="section-title">Contact details</h2></div>
        <div class="info-strip reveal">
          <a class="info-chip" href="${content.CONTACT.phoneTel}">
            <span class="info-chip__label">Tel</span> ${esc(content.CONTACT.phone)}
          </a>
          <a class="info-chip" href="${content.CONTACT.emailLink}">
            <span class="info-chip__label">Email</span> ${esc(content.CONTACT.email)}
          </a>
          <a class="info-chip" href="${content.CONTACT.mapsUrl}" target="_blank" rel="noreferrer">
            <span class="info-chip__label">Address</span> ${esc(content.CONTACT.address.join(', '))}
          </a>
        </div>
      </section>
      <section class="page-section">
        <div class="section-head">
          <h2 class="section-title">Location</h2>
          <a class="source-link source-link--light" href="${content.CONTACT.mapsUrl}" target="_blank" rel="noreferrer">Open in Maps →</a>
        </div>
        <iframe class="map-frame reveal" title="Northstowe Secondary College location" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${content.CONTACT.mapsEmbed}"></iframe>
      </section>
      <section class="page-section">
        <div class="section-head"><h2 class="section-title">Quick links</h2></div>
        ${relatedLinkList(['vacancies', 'safeguarding', 'parent-portal', 'term-dates-2025-2026'])}
      </section>`;
  }

  /* ── SITEMAP ────────────────────────────────────────────────────────── */
  function sitemapMarkup() {
    const categories = [
      ['about', 'Our School'],
      ['learning', 'Curriculum'],
      ['news', 'News and Events'],
      ['nsc-life', 'NSC Life'],
      ['parents', 'Parents and Carers'],
      ['contact', 'Contact'],
      ['other', 'Other']
    ];
    return `
      ${pageHeroMarkup()}
      <section class="page-section">
        <div class="sitemap-grid reveal-group">
          ${categories.map(([cat, label]) => {
            const pages = Object.entries(content.PAGES)
              .filter(([s, p]) => s !== 'home' && p.category === cat)
              .sort((a, b) => a[1].title.localeCompare(b[1].title));
            return `<article class="sitemap-card reveal">
              <div class="sitemap-card__head">
                <h3 class="card__title">${esc(label)}</h3>
                <span class="pill">${pages.length}</span>
              </div>
              <div class="list-links">
                ${pages.map(([s, p]) => `<a href="${routeHref(s)}"><span>${esc(p.title)}</span><span class="muted">→</span></a>`).join('')}
              </div>
            </article>`;
          }).join('')}
        </div>
      </section>`;
  }

  /* ── GENERIC ────────────────────────────────────────────────────────── */
  function genericMarkup() {
    const related = (page.relatedRoutes || []).filter(s => content.PAGES[s]);
    return `
      ${pageHeroMarkup()}
      <section class="page-section">
        <div class="section-head"><h2 class="section-title">About this page</h2></div>
        <div class="prose reveal"><p>${esc(page.summary)}</p></div>
        ${keyPointsMarkup(page.keyPoints)}
      </section>
      ${related.length ? `
        <section class="page-section">
          <div class="section-head"><h2 class="section-title">Related pages</h2></div>
          ${relatedLinkList(related)}
        </section>` : ''}`;
  }

  /* ── ROUTER ─────────────────────────────────────────────────────────── */
  function pageContentMarkup() {
    if (pageKey === 'home')    return homeMarkup();
    if (pageKey === 'contact') return contactMarkup();
    if (pageKey === 'sitemap') return sitemapMarkup();
    switch (page.category) {
      case 'about':    return aboutMarkup();
      case 'learning': return learningMarkup();
      case 'news':     return newsMarkup();
      case 'nsc-life': return nscLifeMarkup();
      case 'parents':  return parentsMarkup();
      default:         return genericMarkup();
    }
  }

  /* ── Top bar ────────────────────────────────────────────────────────── */
  function topBarMarkup() {
    return `
      <div class="top-bar">
        <div class="top-bar__inner">
          <div class="top-bar__links">
            <a class="top-bar__link" href="${content.EXTERNAL_LINKS.parentPortal}" target="_blank" rel="noreferrer">Parent Portal</a>
            <a class="top-bar__link" href="${content.EXTERNAL_LINKS.studentEmail}" target="_blank" rel="noreferrer">Student Email</a>
            <a class="top-bar__link" href="${content.EXTERNAL_LINKS.microsoft365}" target="_blank" rel="noreferrer">Microsoft 365</a>
            <a class="top-bar__link" href="${content.EXTERNAL_LINKS.oliverLibrary}" target="_blank" rel="noreferrer">Library</a>
          </div>
          <div class="top-bar__contact">
            <a href="${content.CONTACT.phoneTel}">${esc(content.CONTACT.phone)}</a>
            <span>·</span>
            <a href="${content.CONTACT.emailLink}">${esc(content.CONTACT.email)}</a>
          </div>
        </div>
      </div>`;
  }

  /* ── Desktop nav ────────────────────────────────────────────────────── */
  function desktopNavMarkup() {
    return content.NAV.map(g => {
      const href = resolveHref(g.href);
      if (!g.children || !g.children.length) {
        return `<div class="nav-item">
          <a class="nav-link" href="${href}">${esc(g.label)}</a>
        </div>`;
      }
      return `<div class="nav-item" data-dropdown>
        <button class="nav-link" type="button" aria-expanded="false" aria-haspopup="true">
          ${esc(g.label)} ${chevron}
        </button>
        <div class="nav-dropdown" role="menu">
          <span class="nav-dropdown__item--head">${esc(g.label)}</span>
          <a class="nav-dropdown__item" href="${href}" role="menuitem">${esc(g.label)} overview</a>
          ${g.children.map(c =>
            `<a class="nav-dropdown__item" href="${resolveHref(c.href)}" role="menuitem">${esc(c.label)}</a>`
          ).join('')}
        </div>
      </div>`;
    }).join('');
  }

  /* ── Mobile panel ────────────────────────────────────────────────────── */
  function mobilePanelMarkup() {
    return `
      <div class="mobile-panel__head">
        <div class="brand">
          ${logoSvg}
          <span class="brand__text">
            <span class="brand__name">Northstowe SC</span>
          </span>
        </div>
        <button class="menu-close" type="button" aria-label="Close menu">&times;</button>
      </div>
      <div class="mobile-panel__body">
        ${content.NAV.map(g => `
          <section class="mobile-section">
            <div class="mobile-section__title">${esc(g.label)}</div>
            <div class="mobile-links">
              <a href="${resolveHref(g.href)}">${esc(g.label)} overview</a>
              ${(g.children || []).map(c => `<a href="${resolveHref(c.href)}">${esc(c.label)}</a>`).join('')}
            </div>
          </section>`).join('')}
      </div>`;
  }

  /* ── Shell ──────────────────────────────────────────────────────────── */
  function shellMarkup() {
    const isHome = pageKey === 'home';
    return `
      <div class="site-shell">
        ${topBarMarkup()}
        <div class="nav-wrapper">
          <header class="site-header">
            <div class="site-header__inner">
              <a class="brand" href="${routeHref('home')}">
                ${logoSvg}
                <span class="brand__text">
                  <span class="brand__name">Northstowe Secondary College</span>
                  <span class="brand__tag">Cambridge Meridian Academies Trust</span>
                </span>
              </a>
              <nav class="site-nav" id="site-nav" aria-label="Primary">
                ${desktopNavMarkup()}
              </nav>
              <button class="menu-trigger" type="button" aria-expanded="false" aria-controls="mobile-panel" aria-label="Open navigation menu">
                <span class="icon-open">Menu</span>
                <span class="icon-close">Close</span>
              </button>
            </div>
          </header>
        </div>
        <div class="mobile-overlay" id="mobile-overlay" aria-hidden="true"></div>
        <div class="mobile-panel" id="mobile-panel" aria-hidden="true" role="dialog" aria-label="Navigation menu">
          ${mobilePanelMarkup()}
        </div>
        <main class="site-main ${isHome ? '' : 'w-inner'}">
          ${pageContentMarkup()}
        </main>
        <footer class="footer">
          <div class="footer__inner">
            <div class="footer__grid">
              <div class="footer__brand">
                <div class="brand">
                  ${logoSvg}
                  <span class="brand__text">
                    <span class="brand__name">Northstowe Secondary College</span>
                    <span class="brand__tag">${esc(content.CONTACT.address.join(', '))}</span>
                  </span>
                </div>
                <p class="footer__copy">Local reference rebuild based on Northstowe's official pages. External links go to live services.</p>
                <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.25rem">
                  <a class="source-link" href="${content.OFFICIAL}" target="_blank" rel="noreferrer" style="background:rgba(255,255,255,0.08);color:rgba(255,255,255,0.7);border-color:rgba(255,255,255,0.15)">northstowesc.org ${extIcon}</a>
                  <a class="source-link" href="${content.EXTERNAL_LINKS.trustSite}" target="_blank" rel="noreferrer" style="background:rgba(255,255,255,0.08);color:rgba(255,255,255,0.7);border-color:rgba(255,255,255,0.15)">CMAT ${extIcon}</a>
                </div>
              </div>
              ${content.FOOTER.columns.map(col => `
                <div class="footer__col">
                  <div class="footer__title">${esc(col.title)}</div>
                  <div class="footer__links">
                    ${col.links.map(l => `<a class="footer-link" href="${resolveHref(l.href)}"${l.external ? ' target="_blank" rel="noreferrer"' : ''}>${esc(l.label)}</a>`).join('')}
                  </div>
                </div>`).join('')}
            </div>
            <div class="footer__legal">
              <div>&copy; ${new Date().getFullYear()} Northstowe Secondary College · ${esc(content.CONTACT.trust)}</div>
              <div class="footer__legal-links">
                ${content.FOOTER.legal.map(l => `<a class="action-link" href="${resolveHref(l.href)}">${esc(l.label)}</a>`).join('')}
              </div>
            </div>
          </div>
        </footer>
      </div>`;
  }

  /* ── Render ─────────────────────────────────────────────────────────── */
  app.innerHTML = shellMarkup();

  /* ── Dropdown nav ───────────────────────────────────────────────────── */
  let openDropdown = null;

  function closeDropdown(item) {
    if (!item) return;
    item.classList.remove('open');
    const btn = item.querySelector('.nav-link[aria-expanded]');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    openDropdown = null;
  }

  function openDropdownFn(item) {
    if (openDropdown && openDropdown !== item) closeDropdown(openDropdown);
    item.classList.add('open');
    const btn = item.querySelector('.nav-link[aria-expanded]');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    openDropdown = item;
  }

  document.querySelectorAll('[data-dropdown]').forEach(item => {
    const btn = item.querySelector('.nav-link');
    btn?.addEventListener('click', (e) => {
      e.stopPropagation();
      item.classList.contains('open') ? closeDropdown(item) : openDropdownFn(item);
    });
    /* keyboard: close on Escape */
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDropdown(item);
    });
    /* Close when focus leaves dropdown */
    item.addEventListener('focusout', (e) => {
      if (!item.contains(e.relatedTarget)) closeDropdown(item);
    });
  });

  document.addEventListener('click', () => closeDropdown(openDropdown));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDropdown(openDropdown);
  });

  /* ── Mobile menu ────────────────────────────────────────────────────── */
  const menuTrigger   = document.querySelector('.menu-trigger');
  const mobilePanel   = document.getElementById('mobile-panel');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const menuClose     = document.querySelector('.menu-close');

  function openMenu() {
    menuTrigger?.setAttribute('aria-expanded', 'true');
    mobilePanel?.setAttribute('aria-hidden', 'false');
    mobileOverlay?.classList.add('active');
    mobileOverlay?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    menuClose?.focus();
  }
  function closeMenu() {
    menuTrigger?.setAttribute('aria-expanded', 'false');
    mobilePanel?.setAttribute('aria-hidden', 'true');
    mobileOverlay?.classList.remove('active');
    mobileOverlay?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  menuTrigger?.addEventListener('click', () => {
    menuTrigger.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu();
  });
  menuClose?.addEventListener('click', closeMenu);
  mobileOverlay?.addEventListener('click', closeMenu);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobilePanel?.getAttribute('aria-hidden') === 'false') closeMenu();
  });
  mobilePanel?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  /* ── Header scroll behaviour ────────────────────────────────────────── */
  const header = document.querySelector('.site-header');
  if (header) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          header.classList.toggle('scrolled', window.scrollY > 60);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ── Scroll reveal (IntersectionObserver) ───────────────────────────── */
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    /* Hero content is eager — reveal immediately */
    const heroContent = document.querySelector('.hero__content');
    if (heroContent) {
      requestAnimationFrame(() => {
        heroContent.classList.add('visible');
      });
    }

    setTimeout(() => {
      document.querySelectorAll(
        '.reveal, .card-shell, .news-card, .key-point, .quick-card, .sitemap-card, .link-row, .staff-strip__photo'
      ).forEach(el => {
        if (!el.classList.contains('reveal')) el.classList.add('reveal');
        /* Skip hero content — already revealed */
        if (el.closest('.hero__content')) return;
        observer.observe(el);
      });
    }, 30);
  } else {
    /* Fallback: no IntersectionObserver */
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }

  /* ── Page title sync ────────────────────────────────────────────────── */
  if (page && page.title && pageKey !== 'home') {
    document.title = `${page.title} — Northstowe Secondary College`;
  }

})();
