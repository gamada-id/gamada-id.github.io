/* =========================================================================
   NEXORA DIGITAL — VANILLA JAVASCRIPT INTERACTIVE CONTROLLER
   Zero Frameworks, Zero Build Tools, GitHub Pages Subfolder Compatible
   ========================================================================= */
(function () {
  'use strict';

  /* -------------------------------------------------------------------------
     1. LUCIDE ICONS INITIALIZATION WITH BUILT-IN OFFLINE FALLBACK
     ------------------------------------------------------------------------- */
  var FALLBACK_SVG_PATHS = {
    'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'arrow-up': '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    'menu': '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'home': '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    'building-2': '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
    'layers': '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    'briefcase': '<rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    'mail': '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    'globe': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    'code-2': '<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
    'smartphone': '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    'pen-tool': '<path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"/><path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"/><path d="m2.3 2.3 7.286 7.286"/><circle cx="11" cy="11" r="2"/>',
    'compass': '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    'cpu': '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
    'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    'handshake': '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
    'quote': '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
    'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    'map-pin': '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    'copy': '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'alert-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    'send': '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    'check-circle-2': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    'linkedin': '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    'github': '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    'dribbble': '<circle cx="12" cy="12" r="10"/><path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94"/><path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32"/><path d="M8.56 2.75c4.37 6 6 9.42 8 17.72"/>',
    'instagram': '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
    'line-chart': '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
    'shopping-bag': '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>'
  };

  function renderIcons(root) {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
      return;
    }
    var scope = root || document;
    var nodes = scope.querySelectorAll('i[data-lucide]');
    nodes.forEach(function (el) {
      var name = el.getAttribute('data-lucide');
      var paths = FALLBACK_SVG_PATHS[name];
      if (!paths) return;
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '1.9');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');
      if (el.getAttribute('style')) svg.setAttribute('style', el.getAttribute('style'));
      svg.innerHTML = paths;
      el.replaceWith(svg);
    });
  }

  function init() {
    renderIcons(document);
    window.addEventListener('load', function () {
      renderIcons(document);
    });

    /* -----------------------------------------------------------------------
       2. IMAGE FALLBACK BINDING (ZERO BROKEN IMAGES)
       ----------------------------------------------------------------------- */
    document.querySelectorAll('.media-slot img').forEach(function (img) {
      img.addEventListener('error', function () {
        var slot = img.closest('.media-slot');
        if (slot) slot.classList.add('is-fallback');
      });
      if (img.complete && img.naturalWidth === 0) {
        var slot = img.closest('.media-slot');
        if (slot) slot.classList.add('is-fallback');
      }
    });

    /* -----------------------------------------------------------------------
       3. STICKY DESKTOP HEADER & BACK-TO-TOP VISIBILITY
       ----------------------------------------------------------------------- */
    var desktopHeader = document.getElementById('desktop-header');
    var backToTopBtn = document.getElementById('back-to-top');

    function updateScrollChrome() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (desktopHeader) {
        desktopHeader.classList.toggle('is-scrolled', y > 28);
      }
      if (backToTopBtn) {
        backToTopBtn.classList.toggle('is-visible', y > 480);
      }
    }

    window.addEventListener('scroll', updateScrollChrome, { passive: true });
    updateScrollChrome();

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    /* -----------------------------------------------------------------------
       4. SMOOTH SCROLLING & SUBFOLDER-SAFE HASH UPDATES
       ----------------------------------------------------------------------- */
    var NAV_SECTION_IDS = ['home', 'about', 'services', 'projects', 'contact'];
    var desktopNavLinks = Array.from(document.querySelectorAll('.desktop-nav-link[data-nav-target]'));
    var mobileNavItems = Array.from(document.querySelectorAll('.mobile-nav-item[data-nav-target]'));

    function setActiveNav(activeId) {
      desktopNavLinks.forEach(function (link) {
        var match = link.getAttribute('data-nav-target') === activeId;
        link.classList.toggle('is-active', match);
        if (match) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });

      mobileNavItems.forEach(function (item) {
        var match = item.getAttribute('data-nav-target') === activeId;
        item.classList.toggle('is-active', match);
        if (match) {
          item.setAttribute('aria-current', 'page');
        } else {
          item.removeAttribute('aria-current');
        }
      });
    }

    function smoothScrollToSection(targetId, focusElementId) {
      var target = document.getElementById(targetId);
      if (!target) return;
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (focusElementId) {
        window.setTimeout(function () {
          var focusEl = document.getElementById(focusElementId);
          if (focusEl && typeof focusEl.focus === 'function') {
            focusEl.focus({ preventScroll: true });
          }
        }, 520);
      }
    }

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (event) {
        var href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        var id = href.slice(1);
        var target = document.getElementById(id);
        if (!target) return;
        event.preventDefault();
        var navTarget = anchor.getAttribute('data-nav-target');
        if (navTarget) setActiveNav(navTarget);
        var focusId = anchor.getAttribute('data-scroll-focus');
        smoothScrollToSection(id, focusId);
        // Preserve current pathname (works seamlessly on /landing-demo/company-profile/)
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#' + id);
        }
      });
    });

    /* -----------------------------------------------------------------------
       5. ACTIVE NAVIGATION VIA INTERSECTION OBSERVER (DESKTOP + MOBILE)
       ----------------------------------------------------------------------- */
    var sectionVisibility = new Map();
    var navSections = NAV_SECTION_IDS
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    if ('IntersectionObserver' in window && navSections.length) {
      var navObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            sectionVisibility.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
          });

          var bestId = null;
          var bestRatio = 0;
          sectionVisibility.forEach(function (ratio, id) {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          });

          if (bestId) {
            setActiveNav(bestId);
          }
        },
        {
          root: null,
          rootMargin: '-18% 0px -42% 0px',
          threshold: [0, 0.15, 0.35, 0.6, 0.85]
        }
      );

      navSections.forEach(function (sec) {
        navObserver.observe(sec);
      });
    }

    window.addEventListener('scroll', function () {
      var y = window.scrollY || 0;
      var docH = document.documentElement.scrollHeight;
      var winH = window.innerHeight;
      if (y < 120) {
        setActiveNav('home');
      } else if (y + winH >= docH - 60) {
        setActiveNav('contact');
      }
    }, { passive: true });

    /* -----------------------------------------------------------------------
       6. SCROLL REVEAL ANIMATION (COMPOSITOR-ONLY, PROGRESSIVE)
       ----------------------------------------------------------------------- */
    var revealNodes = Array.from(document.querySelectorAll('.reveal'));
    var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion && 'IntersectionObserver' in window && revealNodes.length) {
      document.documentElement.classList.add('js-reveal-ready');
      var revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-inview');
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -6% 0px', threshold: 0.08 }
      );

      revealNodes.forEach(function (node) {
        var rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          node.classList.add('is-inview');
        } else {
          revealObserver.observe(node);
        }
      });
    }

    /* -----------------------------------------------------------------------
       7. INTERACTIVE DETAIL MODAL & MOBILE BOTTOM SHEET CONTROLLER
       ----------------------------------------------------------------------- */
    var DETAIL_CONTENT = {
      'about-company': {
        kicker: 'Company Overview · NEXORA DIGITAL',
        title: 'Built for Long-Horizon Digital Transformation',
        lead: 'Founded in 2014 in Yogyakarta, NEXORA DIGITAL combines engineering rigor, brand clarity, and executive consulting to help modern enterprises build durable digital ecosystems.',
        metrics: [
          { label: 'Core Team', value: '45+ Senior Specialists' },
          { label: 'Client Footprint', value: '9 Countries & APAC' }
        ],
        listTitle: 'Operating Principles',
        items: [
          'Principal-led architecture and design reviews on every sprint',
          'Security-first engineering aligned with enterprise compliance standards',
          'Full source-code ownership, documentation, and internal team enablement',
          'Transparent quarterly product roadmaps tied to measurable KPIs'
        ],
        ctaLabel: 'Schedule a Discovery Call',
        servicePreselect: 'Digital Transformation Partnership'
      },
      'service-web': {
        kicker: 'Service 01 · Website Development',
        title: 'Editorial Corporate & Marketing Platforms',
        lead: 'We design and engineer fast, accessible corporate websites that articulate brand authority and convert high-intent enterprise visitors into qualified conversations.',
        metrics: [
          { label: 'Typical Delivery', value: '6 – 10 Weeks' },
          { label: 'Performance Target', value: '95+ Core Web Vitals' }
        ],
        listTitle: 'Key Deliverables',
        items: [
          'Information architecture, editorial UX, and custom visual design system',
          'Responsive desktop and app-like mobile presentation',
          'Technical SEO structure, schema markup, and CMS integration',
          'Accessibility verification (WCAG 2.1 AA) and analytics instrumentation'
        ],
        ctaLabel: 'Discuss Website Development',
        servicePreselect: 'Website Development'
      },
      'service-software': {
        kicker: 'Service 02 · Software Development',
        title: 'Mission-Critical Enterprise Software',
        lead: 'From internal operational platforms to multi-tenant SaaS products, we engineer resilient software systems designed to handle complex workflows and scale cleanly.',
        metrics: [
          { label: 'Architecture', value: 'Cloud-Native & Modular' },
          { label: 'Reliability Target', value: '99.95%+ Uptime SLA' }
        ],
        listTitle: 'Key Deliverables',
        items: [
          'Domain-driven system architecture and API contract specification',
          'Automated unit, integration, and end-to-end test pipelines',
          'Role-based access governance, audit logging, and security hardening',
          'CI/CD infrastructure, observability dashboards, and runbooks'
        ],
        ctaLabel: 'Discuss Software Development',
        servicePreselect: 'Software Development'
      },
      'service-mobile': {
        kicker: 'Service 03 · Mobile Application',
        title: 'High-Craft iOS & Android Applications',
        lead: 'We build responsive, thumb-friendly mobile applications engineered for smooth 60fps interaction, reliable offline synchronization, and secure biometric workflows.',
        metrics: [
          { label: 'Platforms', value: 'iOS & Android' },
          { label: 'Release Cadence', value: 'Bi-Weekly Sprints' }
        ],
        listTitle: 'Key Deliverables',
        items: [
          'Native-feel interaction design and mobile ergonomics testing',
          'Secure API integration, push notifications, and offline state handling',
          'App Store and Google Play release management & telemetry',
          'Post-launch performance monitoring and OS compatibility updates'
        ],
        ctaLabel: 'Discuss Mobile Application',
        servicePreselect: 'Mobile Application'
      },
      'service-uiux': {
        kicker: 'Service 04 · UI/UX Design',
        title: 'Human-Centered Product & Design Systems',
        lead: 'We transform intricate enterprise data and workflows into refined, self-evident interfaces backed by user research and reusable component libraries.',
        metrics: [
          { label: 'Deliverable Format', value: 'Figma Systems & Specs' },
          { label: 'Validation', value: 'Moderated Usability Tests' }
        ],
        listTitle: 'Key Deliverables',
        items: [
          'User journey mapping, stakeholder workshops, and UX audits',
          'Interactive high-fidelity prototypes tested with real end users',
          'Tokenized multi-platform design systems for engineering handoff',
          'Micro-interaction choreography and accessibility contrast guidelines'
        ],
        ctaLabel: 'Discuss UI/UX Design',
        servicePreselect: 'UI/UX Design'
      },
      'service-branding': {
        kicker: 'Service 05 · Digital Branding',
        title: 'Executive Brand Identity & Digital Language',
        lead: 'We craft unmistakable brand identities that communicate precision, trust, and category leadership across every digital and physical touchpoint.',
        metrics: [
          { label: 'Scope', value: 'Identity to Digital Kit' },
          { label: 'Typical Timeline', value: '4 – 8 Weeks' }
        ],
        listTitle: 'Key Deliverables',
        items: [
          'Brand positioning narrative, messaging hierarchy, and tone of voice',
          'Logo architecture, color palette, and bespoke typographic pairings',
          'Executive pitch decks, social templates, and art direction',
          'Comprehensive digital brand guideline manual'
        ],
        ctaLabel: 'Discuss Digital Branding',
        servicePreselect: 'Digital Branding'
      },
      'service-consulting': {
        kicker: 'Service 06 · IT Consulting',
        title: 'Pragmatic Technology Strategy & Architecture Advisory',
        lead: 'Our principal architects partner with executive teams to evaluate legacy systems, plan cloud migrations, and build high-performing engineering organizations.',
        metrics: [
          { label: 'Engagement Model', value: 'Audit or Retainer' },
          { label: 'Focus Areas', value: 'Cloud, Security & Scale' }
        ],
        listTitle: 'Key Deliverables',
        items: [
          'Independent architecture, codebase, and security posture assessment',
          'Multi-quarter digital transformation and modernization roadmap',
          'Vendor evaluation, build-vs-buy analysis, and cost optimization',
          'Engineering process governance and technical leadership coaching'
        ],
        ctaLabel: 'Discuss IT Consulting',
        servicePreselect: 'IT Consulting'
      },
      'project-fintech': {
        kicker: 'Case Study 01 · Financial Technology',
        title: 'Fintech Digital Platform',
        lead: 'A regional institutional finance group needed to replace fragmented spreadsheet and legacy terminal workflows with a unified real-time treasury and portfolio analytics platform.',
        metrics: [
          { label: 'Settlement Speed', value: '42% Faster Reconciliation' },
          { label: 'Monthly Volume', value: '$180M+ Processed' }
        ],
        listTitle: 'Architecture & Outcomes',
        items: [
          'Unified multi-currency liquidity dashboard with sub-second position updates',
          'Granular maker-checker approval workflows and immutable compliance audit trails',
          'Modular design system adopted across web command center and executive mobile views',
          'Zero downtime migration across 6 regional operating subsidiaries'
        ],
        ctaLabel: 'Start a Similar Project',
        servicePreselect: 'Software Development'
      },
      'project-ecommerce': {
        kicker: 'Case Study 02 · Luxury Retail',
        title: 'E-Commerce Experience',
        lead: 'A contemporary luxury design house sought an editorial flagship storefront capable of delivering gallery-grade storytelling with instantaneous mobile checkout performance.',
        metrics: [
          { label: 'Conversion Impact', value: '+64% Mobile Conversion' },
          { label: 'Speed Benchmark', value: '0.8s Median Load Time' }
        ],
        listTitle: 'Architecture & Outcomes',
        items: [
          'Headless commerce storefront separating rich editorial curation from high-speed cart APIs',
          'Dedicated app-like mobile thumb navigation and one-tap localized checkout',
          'Real-time inventory synchronization across 18 flagship boutiques',
          '2.1x increase in repeat customer session depth within 90 days of launch'
        ],
        ctaLabel: 'Start a Similar Project',
        servicePreselect: 'Website Development'
      },
      'project-corporate': {
        kicker: 'Case Study 03 · Enterprise Operations',
        title: 'Corporate Business Platform',
        lead: 'A multi-country logistics enterprise consolidated twelve siloed regional reporting and workforce management applications into one coherent cloud command platform.',
        metrics: [
          { label: 'Active Adoption', value: '14,000+ Daily Staff' },
          { label: 'Platform Uptime', value: '99.98% Availability' }
        ],
        listTitle: 'Architecture & Outcomes',
        items: [
          'Single sign-on enterprise portal unifying fleet, finance, and SLA reporting',
          'Role-tailored operational dashboards reducing weekly manual reporting by 70%',
          'Offline-resilient mobile companion workflows for field supervisors',
          'Phased regional rollout completed two weeks ahead of board deadline'
        ],
        ctaLabel: 'Start a Similar Project',
        servicePreselect: 'IT Consulting'
      }
    };

    var modalBackdrop = document.getElementById('detail-modal');
    var modalKicker = document.getElementById('modal-kicker');
    var modalTitle = document.getElementById('modal-title');
    var modalBody = document.getElementById('modal-body');
    var modalFooter = document.getElementById('modal-footer');
    var modalCloseBtn = document.getElementById('modal-close-btn');
    var lastFocusedTrigger = null;

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function clearFieldError(inputId, errorId) {
      var input = document.getElementById(inputId);
      var errorEl = document.getElementById(errorId);
      if (input) input.removeAttribute('aria-invalid');
      if (errorEl) errorEl.classList.remove('is-visible');
    }

    function closeModal() {
      if (!modalBackdrop) return;
      modalBackdrop.classList.remove('is-open');
      modalBackdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus();
      }
    }

    function openDetailModal(key, triggerEl) {
      var data = DETAIL_CONTENT[key];
      if (!data || !modalBackdrop) return;
      lastFocusedTrigger = triggerEl || document.activeElement;

      modalKicker.textContent = data.kicker;
      modalTitle.textContent = data.title;

      var metricsHtml = data.metrics
        .map(function (m) {
          return '<div class="modal-metric-box">' +
            '<div class="modal-metric-label">' + escapeHtml(m.label) + '</div>' +
            '<div class="modal-metric-val tabular-nums">' + escapeHtml(m.value) + '</div>' +
            '</div>';
        })
        .join('');

      var itemsHtml = data.items
        .map(function (item) {
          return '<li><i data-lucide="check" aria-hidden="true"></i><span>' + escapeHtml(item) + '</span></li>';
        })
        .join('');

      modalBody.innerHTML =
        '<p class="modal-lead">' + escapeHtml(data.lead) + '</p>' +
        '<div class="modal-metrics">' + metricsHtml + '</div>' +
        '<div><div class="modal-list-title">' + escapeHtml(data.listTitle) + '</div>' +
        '<ul class="modal-list">' + itemsHtml + '</ul></div>';

      modalFooter.innerHTML =
        '<button type="button" class="btn btn-ghost-dark" id="modal-dismiss-btn">Close</button>' +
        '<button type="button" class="btn btn-dark" id="modal-cta-btn">' +
        escapeHtml(data.ctaLabel) +
        ' <i data-lucide="arrow-right" aria-hidden="true"></i></button>';

      renderIcons(modalBackdrop);

      var dismissBtn = document.getElementById('modal-dismiss-btn');
      var ctaBtn = document.getElementById('modal-cta-btn');
      if (dismissBtn) dismissBtn.addEventListener('click', closeModal);
      if (ctaBtn) {
        ctaBtn.addEventListener('click', function () {
          var serviceSelect = document.getElementById('contact-service');
          if (serviceSelect && data.servicePreselect) {
            serviceSelect.value = data.servicePreselect;
            clearFieldError('contact-service', 'error-service');
          }
          closeModal();
          smoothScrollToSection('contact', 'contact-name');
        });
      }

      modalBackdrop.classList.add('is-open');
      modalBackdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (modalCloseBtn) modalCloseBtn.focus();
    }

    function openMobileQuickSheet(triggerEl) {
      if (!modalBackdrop) return;
      lastFocusedTrigger = triggerEl || document.activeElement;
      modalKicker.textContent = 'NEXORA DIGITAL · Quick Navigation';
      modalTitle.textContent = 'Building Tomorrow Through Digital Innovation.';

      modalBody.innerHTML =
        '<p class="modal-lead">Jump directly to any section or connect with our team in Yogyakarta.</p>' +
        '<div class="modal-sheet-links">' +
          '<button type="button" class="btn btn-ghost-dark modal-sheet-link-btn" data-sheet-nav="about"><span>About Company</span><i data-lucide="arrow-right" aria-hidden="true"></i></button>' +
          '<button type="button" class="btn btn-ghost-dark modal-sheet-link-btn" data-sheet-nav="why-us"><span>Why Choose NEXORA</span><i data-lucide="arrow-right" aria-hidden="true"></i></button>' +
          '<button type="button" class="btn btn-ghost-dark modal-sheet-link-btn" data-sheet-nav="process"><span>Our 4-Stage Process</span><i data-lucide="arrow-right" aria-hidden="true"></i></button>' +
          '<button type="button" class="btn btn-ghost-dark modal-sheet-link-btn" data-sheet-nav="testimonials"><span>Client Perspectives</span><i data-lucide="arrow-right" aria-hidden="true"></i></button>' +
        '</div>' +
        '<div class="modal-metrics">' +
          '<a href="mailto:hello@nexora.digital" class="modal-metric-box">' +
            '<div class="modal-metric-label">Email Directly</div>' +
            '<div class="modal-metric-val">hello@nexora.digital</div>' +
          '</a>' +
          '<a href="tel:+6281234567890" class="modal-metric-box">' +
            '<div class="modal-metric-label">Call Studio</div>' +
            '<div class="modal-metric-val tabular-nums">+62 812 3456 7890</div>' +
          '</a>' +
        '</div>';

      modalFooter.innerHTML =
        '<button type="button" class="btn btn-dark" id="sheet-contact-cta" style="width:100%;">Start a Conversation <i data-lucide="arrow-right" aria-hidden="true"></i></button>';

      renderIcons(modalBackdrop);

      modalBody.querySelectorAll('[data-sheet-nav]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var targetId = btn.getAttribute('data-sheet-nav');
          closeModal();
          smoothScrollToSection(targetId);
        });
      });

      var sheetContactBtn = document.getElementById('sheet-contact-cta');
      if (sheetContactBtn) {
        sheetContactBtn.addEventListener('click', function () {
          closeModal();
          smoothScrollToSection('contact', 'contact-name');
        });
      }

      modalBackdrop.classList.add('is-open');
      modalBackdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (modalCloseBtn) modalCloseBtn.focus();
    }

    document.querySelectorAll('[data-modal-open]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openDetailModal(btn.getAttribute('data-modal-open'), btn);
      });
    });

    var mobileMenuTrigger = document.getElementById('mobile-menu-trigger');
    if (mobileMenuTrigger) {
      mobileMenuTrigger.addEventListener('click', function () {
        openMobileQuickSheet(mobileMenuTrigger);
      });
    }

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeModal);
    }

    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', function (event) {
        if (event.target === modalBackdrop) closeModal();
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modalBackdrop && modalBackdrop.classList.contains('is-open')) {
        closeModal();
      }
    });

    /* -----------------------------------------------------------------------
       8. COPY EMAIL UTILITY
       ----------------------------------------------------------------------- */
    var copyEmailBtn = document.getElementById('copy-email-btn');
    var copyEmailLabel = document.getElementById('copy-email-label');

    if (copyEmailBtn && copyEmailLabel) {
      copyEmailBtn.addEventListener('click', function () {
        var email = 'hello@nexora.digital';
        var onSuccess = function () {
          copyEmailLabel.textContent = 'Copied';
          window.setTimeout(function () {
            copyEmailLabel.textContent = 'Copy';
          }, 2000);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(onSuccess).catch(onSuccess);
        } else {
          var temp = document.createElement('textarea');
          temp.value = email;
          temp.setAttribute('readonly', '');
          temp.style.position = 'absolute';
          temp.style.left = '-9999px';
          document.body.appendChild(temp);
          temp.select();
          try { document.execCommand('copy'); } catch (e) {}
          document.body.removeChild(temp);
          onSuccess();
        }
      });
    }

    /* -----------------------------------------------------------------------
       9. CONTACT FORM VALIDATION & HONEST MAILTO SIMULATION
       ----------------------------------------------------------------------- */
    var contactForm = document.getElementById('contact-form');
    var formFeedback = document.getElementById('form-feedback');
    var formSummaryBox = document.getElementById('form-summary-box');
    var mailtoLaunchBtn = document.getElementById('mailto-launch-btn');
    var formResetBtn = document.getElementById('form-reset-btn');
    var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function validateContactValues(values) {
      var errors = {};
      var name = (values.name || '').trim();
      var email = (values.email || '').trim();
      var service = (values.service || '').trim();
      var message = (values.message || '').trim();

      if (name.length < 2) {
        errors.name = 'Please enter your full name (at least 2 characters).';
      }
      if (!EMAIL_PATTERN.test(email)) {
        errors.email = 'Please enter a valid work email address.';
      }
      if (!service) {
        errors.service = 'Please select the service you would like to discuss.';
      }
      if (message.length < 15) {
        errors.message = 'Please share a brief overview of at least 15 characters.';
      }
      return errors;
    }

    function setFieldError(inputId, errorId, message) {
      var input = document.getElementById(inputId);
      var errorEl = document.getElementById(errorId);
      if (input) input.setAttribute('aria-invalid', 'true');
      if (errorEl) {
        var textSpan = errorEl.querySelector('span');
        if (textSpan && message) textSpan.textContent = message;
        errorEl.classList.add('is-visible');
      }
    }

    function buildMailtoHref(values) {
      var subject = '[NEXORA Inquiry] ' + values.service + ' — ' + values.name;
      var bodyLines = [
        'Hello NEXORA DIGITAL Team,',
        '',
        'Name: ' + values.name,
        'Work Email: ' + values.email,
        'Company: ' + (values.company || 'Not specified'),
        'Service Interest: ' + values.service,
        '',
        'Project Brief:',
        values.message
      ];
      return 'mailto:hello@nexora.digital?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(bodyLines.join('\n'));
    }

    if (contactForm) {
      var fieldBindings = [
        { inputId: 'contact-name', errorId: 'error-name', key: 'name' },
        { inputId: 'contact-email', errorId: 'error-email', key: 'email' },
        { inputId: 'contact-service', errorId: 'error-service', key: 'service' },
        { inputId: 'contact-message', errorId: 'error-message', key: 'message' }
      ];

      fieldBindings.forEach(function (binding) {
        var el = document.getElementById(binding.inputId);
        if (!el) return;
        var eventName = el.tagName === 'SELECT' ? 'change' : 'input';
        el.addEventListener(eventName, function () {
          if (el.getAttribute('aria-invalid') === 'true') {
            var snapshot = {
              name: document.getElementById('contact-name').value,
              email: document.getElementById('contact-email').value,
              service: document.getElementById('contact-service').value,
              message: document.getElementById('contact-message').value
            };
            var errs = validateContactValues(snapshot);
            if (!errs[binding.key]) {
              clearFieldError(binding.inputId, binding.errorId);
            }
          }
        });
      });

      contactForm.addEventListener('submit', function (event) {
        event.preventDefault();

        var values = {
          name: document.getElementById('contact-name').value.trim(),
          email: document.getElementById('contact-email').value.trim(),
          company: document.getElementById('contact-company').value.trim(),
          service: document.getElementById('contact-service').value.trim(),
          message: document.getElementById('contact-message').value.trim()
        };

        var errors = validateContactValues(values);
        var firstInvalidId = null;

        fieldBindings.forEach(function (b) {
          if (errors[b.key]) {
            setFieldError(b.inputId, b.errorId, errors[b.key]);
            if (!firstInvalidId) firstInvalidId = b.inputId;
          } else {
            clearFieldError(b.inputId, b.errorId);
          }
        });

        if (firstInvalidId) {
          var firstEl = document.getElementById(firstInvalidId);
          if (firstEl) firstEl.focus();
          return;
        }

        var refId = 'NXR-' + String(Date.now()).slice(-6);
        formSummaryBox.innerHTML =
          '<div><strong>Reference:</strong> <span class="tabular-nums">' + escapeHtml(refId) + '</span></div>' +
          '<div><strong>From:</strong> ' + escapeHtml(values.name) + ' (' + escapeHtml(values.email) + ')</div>' +
          (values.company ? '<div><strong>Company:</strong> ' + escapeHtml(values.company) + '</div>' : '') +
          '<div><strong>Capability:</strong> ' + escapeHtml(values.service) + '</div>' +
          '<div><strong>Brief:</strong> ' + escapeHtml(values.message) + '</div>';

        if (mailtoLaunchBtn) {
          mailtoLaunchBtn.setAttribute('href', buildMailtoHref(values));
        }

        contactForm.style.display = 'none';
        formFeedback.classList.add('is-visible');
        renderIcons(formFeedback);
        formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }

    if (formResetBtn && contactForm && formFeedback) {
      formResetBtn.addEventListener('click', function () {
        contactForm.reset();
        ['contact-name', 'contact-email', 'contact-service', 'contact-message'].forEach(function (id) {
          var errId = id.replace('contact-', 'error-');
          clearFieldError(id, errId);
        });
        formFeedback.classList.remove('is-visible');
        contactForm.style.display = '';
        var nameInput = document.getElementById('contact-name');
        if (nameInput) nameInput.focus();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
