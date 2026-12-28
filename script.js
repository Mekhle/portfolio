(function () {
  const PROJECTS = [
    {
      num: '01',
      group: 'erp',
      title: 'SpiderSale ERP & Android Field Suite',
      short: 'SpiderSale ERP',
      cat: 'Enterprise ERP · PHP, MySQL & Android',
      img: 'images/proj_erp.jpg',
      summary: 'Full-featured sales and ERP platform handling order intake, GST-ready billing, stock control, customer ledgers, and daily revenue analytics for multi-role teams—paired with REST APIs synced to companion Android field applications.',
      problem: 'Multi-role sales, accounting, and field teams needed live inventory synchronization, GST-ready invoicing, and unified customer ledgers across web and mobile.',
      arch: 'Normalized MySQL ledger schema behind a role-gated PHP & JavaScript ERP web suite exposing REST APIs to companion Android field apps.',
      impact: 'Unified quotations, GST billing, real-time stock control, customer ledgers, and daily analytics across admin, accountant, and field sales roles.',
      access: 'Private Commercial Deployment',
      repo: 'https://github.com/VirendraMekhle',
      features: [
        'Order intake, GST-ready invoicing & returns',
        'Multi-role dashboards (admin, accountant, sales)',
        'Customer ledgers, stock control & daily analytics',
        'REST API sync with companion Android field apps'
      ],
      stack: ['PHP', 'MySQL', 'Android', 'JavaScript (ES6+)', 'Bootstrap', 'REST API', 'RBAC', 'Schema Design']
    },
    {
      num: '02',
      group: 'mobile',
      title: 'Offline-First Smart Parking App',
      short: 'Smart Parking',
      cat: 'Android · Kotlin & Jetpack Compose',
      img: 'images/proj_mobile.jpg',
      summary: 'Resilient Android ticketing and parking operations app built to run smoothly with zero connectivity, keeping vehicle entry/exit logging alive locally in Room DB and syncing automatically via OkHttp REST APIs once back online.',
      problem: 'Parking gates frequently lose cellular signal, causing cloud-only ticketing apps to stall vehicle queues at entry and exit.',
      arch: 'Kotlin & Jetpack Compose Android client backed by Room DB/SQLite local persistence and automatic OkHttp background REST reconciliation.',
      impact: 'Eliminated connectivity downtime at active gates with instant digital ticketing and zero-loss cloud sync on reconnect.',
      access: 'Production Field Android App',
      repo: 'https://github.com/VirendraMekhle',
      features: [
        'Full offline-first entry & exit logging',
        'Local persistence with Room DB/SQLite',
        'Instant digital ticket generation',
        'Automatic background sync via OkHttp REST APIs'
      ],
      stack: ['Kotlin', 'Jetpack Compose', 'Room DB/SQLite', 'OkHttp', 'REST API', 'JSON']
    },
    {
      num: '03',
      group: 'ai',
      title: 'AI Lead-Generation & Outreach CRM',
      short: 'AI LeadGen CRM',
      cat: 'AI Automation · PHP · MySQL · LLMs',
      img: 'images/proj_agent_ecom.jpg',
      summary: 'Zero-paid-API internal AI CRM combining a PHP/MySQL CRM dashboard with Playwright browser automation, CSV/XLSX ingestion, local Ollama & Groq LLM prospect scoring, Click-to-Call queues, and automated SMTP/WhatsApp outreach.',
      problem: 'Finding qualified software leads and preparing tailored call briefs manually consumed hours every day across sales operations.',
      arch: 'PHP & MySQL CRM backend integrated with local Playwright automation and Ollama, Groq, and Gemini LLM scoring pipelines, Click-to-Call queues, and PHPMailer/WhatsApp outreach.',
      impact: 'Automated prospect discovery, structured call brief generation, and multi-channel follow-ups end to end without paid AI subscriptions.',
      access: 'Internal AI Automation Suite',
      repo: 'https://github.com/VirendraMekhle',
      features: [
        'Playwright browser automation with freshness filters',
        'CSV/XLSX ingestion & prospect deduplication',
        'Local Ollama & Groq LLM scoring + call briefs',
        'Click-to-Call queue with SMTP & WhatsApp outreach'
      ],
      stack: ['PHP', 'MySQL', 'Ollama (Local LLMs)', 'Groq API', 'Gemini API', 'Playwright', 'AI Agent Workflows', 'PHPMailer/SMTP']
    },
    {
      num: '04',
      group: 'fintech',
      title: 'Live Market Data Dashboard',
      short: 'Trading Feed',
      cat: 'Fintech APIs · Upstox & Zerodha Kite',
      img: 'images/proj_wallet.jpg',
      summary: 'Internal web dashboard integrating Upstox and Zerodha Kite live trading APIs to fetch, normalize, and monitor real-time market values and instrument feeds continuously.',
      problem: 'Tracking live market values across multiple broker feeds required fragmented session logins and lacked a unified real-time view.',
      arch: 'PHP, MySQL & JavaScript dashboard backed by authenticated REST integrations normalizing Upstox and Zerodha Kite session tokens and live instrument feeds.',
      impact: 'Centralized continuous trading data visibility and instrument monitoring with reliable authenticated feed updates.',
      access: 'Internal Fintech Dashboard',
      repo: 'https://github.com/VirendraMekhle',
      features: [
        'Upstox API live instrument integration',
        'Zerodha Kite API market feed sync',
        'Normalized real-time value monitoring',
        'Authenticated API session management'
      ],
      stack: ['Upstox API', 'Zerodha Kite API', 'REST API', 'JSON', 'JWT', 'JavaScript (ES6+)', 'PHP', 'MySQL']
    },
    {
      num: '05',
      group: 'mobile',
      title: 'WhatsApp Session Automation & SBMChat',
      short: 'SBMChat',
      cat: 'Node.js · whatsapp-web.js · Flutter',
      img: 'images/proj_sbmchat.jpg',
      summary: 'Node.js session automation backend (whatsapp-web.js) managing persistent WhatsApp sessions and programmatic message dispatch, paired with SBMChat—a cross-platform Flutter messaging client connected via REST APIs.',
      problem: 'Operations teams spent hours manually sending repetitive customer updates and follow-ups over WhatsApp without session persistence.',
      arch: 'Node.js service powered by whatsapp-web.js exposing REST endpoints consumed by a clean Flutter & Dart client for automated WhatsApp workflows.',
      impact: 'Automated outbound WhatsApp messaging workflows with persistent session management and a fast mobile chat interface.',
      access: 'Production Automation & Flutter App',
      repo: 'https://github.com/VirendraMekhle',
      features: [
        'Persistent WhatsApp sessions via whatsapp-web.js',
        'Programmatic message dispatch over REST APIs',
        'Cross-platform Flutter & Dart chat UI',
        'Automated customer outreach workflows'
      ],
      stack: ['Node.js', 'whatsapp-web.js', 'Flutter', 'Dart', 'REST API', 'JSON']
    },
    {
      num: '06',
      group: 'erp',
      title: 'Kailashi Traders — POS & Billing',
      short: 'Kailashi POS',
      cat: 'Retail POS · PHP, MySQL & Barcode',
      img: 'images/proj_technest.jpg',
      summary: 'Dedicated point-of-sale billing software supporting fast counter checkout, barcode-assisted item entry, GST-ready invoice printing, sales returns, real-time stock deduction, and party-wise ledgers.',
      problem: 'Busy retail counters needed instant barcode billing, return handling, and accurate daily party balances without slow manual lookups.',
      arch: 'PHP & MySQL POS engine with AJAX barcode lookup, jQuery counter shortcuts, printable GST receipts, and automated ledger updates.',
      impact: 'Accelerated counter checkout and unified party-wise customer ledgers, payment tracking, and daily/monthly balance reporting.',
      access: 'Production Retail POS',
      repo: 'https://github.com/VirendraMekhle',
      features: [
        'Fast counter checkout & barcode item entry',
        'GST-ready invoice printing & sales returns',
        'Real-time stock deduction',
        'Party-wise ledgers & daily/monthly reports'
      ],
      stack: ['PHP', 'MySQL', 'JavaScript (ES6+)', 'jQuery', 'Bootstrap', 'Barcode Scanning']
    },
    {
      num: '07',
      group: 'erp',
      title: 'ColdStorage Real-Time Inventory',
      short: 'ColdStorage ERP',
      cat: 'Logistics ERP · PHP & Android',
      img: 'images/proj_storage.jpg',
      summary: 'Real-time warehouse tracking built for produce and goods cold-storage facilities—managing inward/outward movement, lot-wise chamber allocations, party accounts, and field operations via a companion Android app.',
      problem: 'Tracking perishable lots, chamber allocations, and party accounts across paper registers created slow dispatch reconciliation.',
      arch: 'PHP & MySQL inventory ledger with stored procedures and REST APIs paired with a companion Android app for floor staff.',
      impact: 'Delivered real-time party-wise and lot-wise visibility alongside automated account statements and daily operational reports.',
      access: 'Private Enterprise Deployment',
      repo: 'https://github.com/VirendraMekhle',
      features: [
        'Live inward & outward movement logs',
        'Party-wise and lot-wise chamber inventory',
        'Automated ledgers & account statements',
        'Companion Android app for floor staff'
      ],
      stack: ['PHP', 'MySQL', 'Android', 'JavaScript (ES6+)', 'Bootstrap', 'REST API', 'Stored Procedures']
    },
    {
      num: '08',
      group: 'web',
      title: 'Meridian Festive — Fireworks E-Commerce',
      short: 'Meridian Festive',
      cat: 'Marketplace · PHP, MySQL & Android',
      img: 'images/client_dayan.jpg',
      summary: 'Production fireworks e-commerce storefront and unified admin portal supporting catalog browsing, cart/checkout, reference-agent order intake, delivery tracking, stock control, and customer ledgers.',
      problem: 'Wholesale and seasonal orders placed over phone calls left admin teams without centralized stock visibility or agent tracking.',
      arch: 'PHP, MySQL & AJAX storefront + unified admin fulfillment dashboard paired with an Android WebView companion ordering app.',
      impact: 'Streamlined agent-based and direct ordering, live catalog stock deductions, and integrated party ledger accounting across web and mobile.',
      access: 'Production Commercial Platform',
      repo: 'https://github.com/VirendraMekhle',
      features: [
        'Catalog browsing, cart & checkout workflow',
        'Agent-based order intake & delivery tracking',
        'Unified admin stock & customer ledger hub',
        'Responsive web storefront + Android companion'
      ],
      stack: ['PHP', 'MySQL', 'Android WebView', 'AJAX', 'HTML5', 'CSS3', 'Bootstrap']
    },
    {
      num: '09',
      group: 'web',
      title: 'PurpleSpareX Marketplace',
      short: 'PurpleSpareX',
      cat: 'E-Commerce · Spare Parts Portal',
      img: 'images/client_purplesparex.jpg',
      summary: 'Live mobile spare parts marketplace featuring category and brand filtering, OEM/OG part listings, shop advertisements, direct vendor chat, and an admin-managed banner & catalog dashboard.',
      problem: 'Repair shops and buyers lacked a single searchable portal to compare OEM/OG spare parts and connect directly with vendors.',
      arch: 'Mobile-responsive PHP & MySQL marketplace with indexed category/brand filtering, ad banner CMS, and direct vendor messaging.',
      impact: 'Shipped live at purplesparex.in with fast mobile browsing, structured spare parts discovery, and streamlined catalog administration.',
      access: 'Live Client Marketplace',
      repo: 'https://github.com/VirendraMekhle',
      features: [
        'Category & brand spare parts filtering',
        'OEM/OG part listings & direct vendor chat',
        'Shop advertisements & promo banners',
        'Admin-managed catalog dashboard'
      ],
      stack: ['PHP', 'MySQL', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Query Optimization']
    },
    {
      num: '10',
      group: 'mobile',
      title: 'Navdurga Reminder System',
      short: 'Navdurga App',
      cat: 'Android & Web · Kotlin, FCM & PHP',
      img: 'images/proj_mobile.jpg',
      summary: 'Cross-platform reminder and notification system pairing an Android mobile client with a web dashboard for scheduling recurring tasks, tracking completions, and delivering timely FCM alerts.',
      problem: 'Manual follow-ups for scheduled operational reminders led to missed deadlines and inconsistent team tracking.',
      arch: 'Kotlin Android client using OkHttp and Firebase Cloud Messaging (FCM) synced via REST APIs with a PHP/MySQL web administration portal.',
      impact: 'Centralized recurring reminder creation and reliable mobile push alert delivery across Android and web.',
      access: 'Production Android & Web App',
      repo: 'https://github.com/VirendraMekhle',
      features: [
        'Recurring task & event scheduling',
        'Real-time Android push alerts via FCM',
        'Web dashboard for reminder management',
        'REST API synchronization across devices'
      ],
      stack: ['Kotlin', 'Android', 'FCM', 'OkHttp', 'PHP', 'MySQL', 'REST API']
    },
    {
      num: '11',
      group: 'erp',
      title: 'Newspaper Distribution ERP',
      short: 'Newspaper ERP',
      cat: 'Billing & Route Command · PHP & MySQL',
      img: 'images/proj_newspaper.jpg',
      summary: 'Specialized billing and distribution suite tailored for newspaper agencies—combining recurring subscriber invoicing, multi-store inventory, revenue analytics, and a daily delivery command center.',
      problem: 'Daily print distribution agencies struggled to reconcile fluctuating subscriber bills, multi-store stock, and early-morning route sheets.',
      arch: 'Multi-store PHP & MySQL ERP with optimized reporting queries, stored procedures, role-based access, and automated recurring subscriber billing.',
      impact: 'Automated monthly billing cycles and gave agency owners instant visibility into daily delivery schedules and revenue.',
      access: 'Private Commercial Deployment',
      repo: 'https://github.com/VirendraMekhle',
      features: [
        'Automated subscriber billing & sales',
        'Accounts & party ledger tracking',
        'Multi-store stock visibility',
        'Daily delivery command center & analytics'
      ],
      stack: ['PHP', 'MySQL', 'JavaScript (ES6+)', 'Bootstrap', 'RBAC', 'Query Optimization', 'Stored Procedures']
    },
    {
      num: '12',
      group: 'web',
      title: 'TechNest Commerce Engine',
      short: 'TechNest Store',
      cat: 'Core Java · JSP · Servlets · JDBC',
      img: 'images/proj_technest.jpg',
      summary: 'End-to-end online retail platform built on Core Java web technologies, uniting catalog discovery, cart/wishlist flows, encrypted authentication, inventory administration, and automated order emails.',
      problem: 'Building a full retail lifecycle from scratch without heavy frameworks requires clean MVC architecture, session security, and email automation.',
      arch: 'Core Java MVC architecture using JSP, Servlets, JDBC connection pooling, encrypted credential handling, and MySQL.',
      impact: 'Shipped full catalog search, cart/wishlist persistence, admin stock controls, and automated order confirmation emails.',
      access: 'Java Web Engineering Build',
      repo: 'https://github.com/VirendraMekhle',
      features: [
        'Full catalog, cart & wishlist experience',
        'End-to-end checkout workflow',
        'Encrypted auth & session handling',
        'Admin inventory dashboard & order emails'
      ],
      stack: ['Core Java', 'JSP', 'Servlets', 'JDBC', 'MySQL', 'MVC', 'OOP']
    }
  ];

  const CAPABILITIES = [
    {
      num: '01',
      name: 'Enterprise ERP, POS & Billing',
      desc: 'End-to-end accounting, quotations, GST-ready invoicing, barcode POS billing, party ledgers, multi-store inventory movement, and role-based analytics dashboards synced with mobile apps.',
      tags: ['PHP', 'MySQL', 'GST Billing', 'Barcode POS', 'Multi-User RBAC']
    },
    {
      num: '02',
      name: 'Offline-First Android & Flutter',
      desc: 'Field-ready mobile apps built with Kotlin, Jetpack Compose, Flutter, Room DB/SQLite, OkHttp, and FCM that stay fast offline and synchronize reliably with backend APIs.',
      tags: ['Kotlin', 'Jetpack Compose', 'Room DB / OkHttp', 'Flutter & FCM']
    },
    {
      num: '03',
      name: 'Java, Spring Boot & Trading APIs',
      desc: 'Production REST APIs and real-time integrations powered by Core Java, Spring Boot, Spring Security (JWT/RBAC), Hibernate JPA, Node.js, Upstox API, and Zerodha Kite API.',
      tags: ['Core Java', 'Spring Boot', 'Hibernate JPA', 'Upstox & Kite', 'JWT / REST']
    },
    {
      num: '04',
      name: 'AI & Workflow Automation',
      desc: 'Practical AI agent workflows combining local Ollama models, Groq and Gemini APIs, Playwright browser automation, lead scoring, and Node.js (whatsapp-web.js) + SMTP outreach pipelines.',
      tags: ['Ollama & Groq', 'Gemini API', 'Playwright', 'Node.js', 'whatsapp-web.js']
    },
    {
      num: '05',
      name: 'E-Commerce & Client Platforms',
      desc: 'Multi-role marketplaces, agent-driven wholesale portals, and responsive client websites featuring catalog search, cart/checkout, admin panels, and Android WebView companions.',
      tags: ['PHP & MySQL', 'JavaScript (ES6+)', 'AJAX', 'Android WebView', 'Vercel']
    },
    {
      num: '06',
      name: 'Database Architecture & Quality',
      desc: 'Normalized MySQL schemas, stored procedures, indexed reporting queries, Git/GitHub workflows, Postman verification, and unit/integration testing built for long-term reliability.',
      tags: ['MySQL', 'Schema Design', 'Query Optimization', 'Stored Procedures', 'Testing']
    }
  ];

  let activeIdx = 0;
  let openCap = 0;

  // ================= 3D PERSPECTIVE PROJECT DECK + INLINE CASE STUDY =================
  const deckStage = document.getElementById('deck-stage');
  const projectTabs = document.getElementById('project-tabs');

  function buildDeck() {
    if (!deckStage || !projectTabs) return;
    PROJECTS.forEach((p, idx) => {
      const card = document.createElement('article');
      card.className = 'deck-card';
      card.innerHTML = `
        <div class="deck-card-img">
          <img src="${p.img}" alt="${p.title}" loading="lazy">
          <span class="deck-num">${p.num} / ${String(PROJECTS.length).padStart(2, '0')}</span>
        </div>
        <div class="deck-card-body">
          <span class="deck-cat">${p.cat}</span>
          <h3 class="deck-title">${p.title}</h3>
          <p class="deck-desc">${p.summary}</p>
          <div class="deck-foot">
            <span class="deck-stack">${p.stack.slice(0, 3).join(' · ')}</span>
            <button type="button" class="deck-inspect" data-idx="${idx}">Inspect →</button>
          </div>
        </div>
      `;
      card.addEventListener('click', () => selectProject(idx));
      const inspectBtn = card.querySelector('.deck-inspect');
      if (inspectBtn) {
        inspectBtn.addEventListener('click', e => {
          e.stopPropagation();
          selectProject(idx);
          const dossier = document.getElementById('inline-case');
          if (dossier) dossier.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }
      deckStage.appendChild(card);

      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'p-idx-btn';
      tab.innerHTML = `<span class="mono">${p.num}</span><b>${p.short}</b>`;
      tab.addEventListener('click', () => selectProject(idx));
      projectTabs.appendChild(tab);
    });
  }

  function selectProject(i) {
    const n = PROJECTS.length;
    activeIdx = ((i % n) + n) % n;
    const p = PROJECTS[activeIdx];
    const cards = deckStage ? deckStage.querySelectorAll('.deck-card') : [];
    const spread = window.innerWidth < 720 ? 155 : 345;

    cards.forEach((card, idx) => {
      let diff = idx - activeIdx;
      if (diff > n / 2) diff -= n;
      if (diff < -n / 2) diff += n;
      const abs = Math.abs(diff);

      if (abs === 0) {
        card.style.transform = 'translateX(0px) translateZ(70px) rotateY(0deg) scale(1)';
        card.style.opacity = '1';
        card.style.zIndex = '10';
        card.classList.add('is-center');
      } else if (abs === 1) {
        card.style.transform = `translateX(${diff * spread}px) translateZ(-90px) rotateY(${diff * -18}deg) scale(0.86)`;
        card.style.opacity = '0.74';
        card.style.zIndex = '5';
        card.classList.remove('is-center');
      } else {
        card.style.transform = 'translateX(0px) translateZ(-260px) scale(0.58)';
        card.style.opacity = '0';
        card.style.zIndex = '1';
        card.classList.remove('is-center');
      }
    });

    const catEl = document.getElementById('ic-cat');
    if (catEl) catEl.textContent = `${p.num} / ${String(n).padStart(2, '0')} · ${p.cat}`;
    const titleEl = document.getElementById('ic-title');
    if (titleEl) titleEl.textContent = p.title;
    const descEl = document.getElementById('ic-desc');
    if (descEl) descEl.textContent = p.summary;
    const probEl = document.getElementById('ic-problem');
    if (probEl) probEl.textContent = p.problem;
    const archEl = document.getElementById('ic-arch');
    if (archEl) archEl.textContent = p.arch;
    const impEl = document.getElementById('ic-impact');
    if (impEl) impEl.textContent = p.impact;
    const tagsEl = document.getElementById('ic-tags');
    if (tagsEl) tagsEl.innerHTML = p.stack.map(t => `<span class="tag">${t}</span>`).join('');
    const featsEl = document.getElementById('ic-feats');
    if (featsEl) featsEl.innerHTML = p.features.map(f => `<li>${f}</li>`).join('');
    const linksEl = document.getElementById('ic-links');
    if (linksEl) {
      linksEl.innerHTML = `<a class="dossier-pill" href="${p.repo}" target="_blank" rel="noopener noreferrer">GitHub Profile ↗</a><span class="dossier-note">${p.access}</span>`;
    }

    if (projectTabs) {
      projectTabs.querySelectorAll('.p-idx-btn').forEach((btn, idx) => btn.classList.toggle('active', idx === activeIdx));
    }
  }

  const deckPrev = document.getElementById('deck-prev');
  const deckNext = document.getElementById('deck-next');
  if (deckPrev) deckPrev.addEventListener('click', () => selectProject(activeIdx - 1));
  if (deckNext) deckNext.addEventListener('click', () => selectProject(activeIdx + 1));
  window.addEventListener('resize', () => selectProject(activeIdx));

  // Drag / Swipe to Spin Deck
  if (deckStage) {
    let startX = null;
    deckStage.addEventListener('pointerdown', e => { startX = e.clientX; });
    deckStage.addEventListener('pointerup', e => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 46) selectProject(activeIdx + (dx < 0 ? 1 : -1));
      startX = null;
    });
    deckStage.addEventListener('pointercancel', () => { startX = null; });
  }

  // ================= KINETIC CAPABILITIES ACCORDION =================

  // ================= MOBILE DRAWER & LIVE IST CLOCK =================
  const mobBtn = document.getElementById('mob-btn');
  const mobDrawer = document.getElementById('mob-drawer');
  const mobBackdrop = document.getElementById('mob-backdrop');
  const mobClose = document.getElementById('mob-close');
  const setDrawer = (open) => {
    mobDrawer.classList.toggle('open', open);
    mobBtn.classList.toggle('is-open', open);
    if (mobBackdrop) mobBackdrop.classList.toggle('open', open);
    mobBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  mobBtn.addEventListener('click', () => setDrawer(!mobDrawer.classList.contains('open')));
  if (mobClose) mobClose.addEventListener('click', () => setDrawer(false));
  if (mobBackdrop) mobBackdrop.addEventListener('click', () => setDrawer(false));
  mobDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setDrawer(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && mobDrawer.classList.contains('open')) setDrawer(false); });

  // Bottom app bar active sync & floating back-to-top button
  const toTopBtn = document.getElementById('to-top-btn');
  // ================= UNIFIED RAF-THROTTLED SCROLL CHROME, PROGRESS & SCROLLSPY =================
  const rail = document.getElementById('progress-rail');
  const navBar = document.getElementById('nav-bar');
  const navAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const sections = Array.from(document.querySelectorAll('section[id]'));
  let lastNavId = null;
  let scrollTicking = false;
  let sectionOffsets = [];
  let maxScroll = 1;

  function cacheLayoutMetrics() {
    const h = document.documentElement;
    maxScroll = Math.max(1, h.scrollHeight - h.clientHeight);
    sectionOffsets = sections.map(sec => ({ id: '#' + sec.id, top: sec.offsetTop }));
  }

  function onScrollFrame() {
    scrollTicking = false;
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    if (toTopBtn) toTopBtn.classList.toggle('visible', y > 480);
    if (navBar) navBar.classList.toggle('scrolled', y > 40);
    if (rail) {
      const pct = Math.min(1, Math.max(0, y / maxScroll));
      rail.style.width = '100%';
      rail.style.transform = `scaleX(${pct})`;
    }
    const probe = y + Math.min(240, window.innerHeight * 0.28);
    let currentId = '';
    for (let i = 0; i < sectionOffsets.length; i++) {
      if (probe >= sectionOffsets[i].top) currentId = sectionOffsets[i].id;
    }
    if (currentId === '#home' || currentId === '#contact') currentId = '';
    if (currentId !== lastNavId) {
      lastNavId = currentId;
      navAnchors.forEach(a => a.classList.remove('active'));
      if (currentId) {
        const hit = navAnchors.find(a => a.getAttribute('href') === currentId);
        if (hit) hit.classList.add('active');
      }
    }
  }

  function requestScrollSync() {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(onScrollFrame);
    }
  }

  cacheLayoutMetrics();
  window.addEventListener('scroll', requestScrollSync, { passive: true });
  window.addEventListener('resize', () => { cacheLayoutMetrics(); requestScrollSync(); }, { passive: true });
  window.addEventListener('load', () => { cacheLayoutMetrics(); requestScrollSync(); });
  onScrollFrame();

  if (toTopBtn) {
    toTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ================= VERCEL /api/contact FORM =================
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('c-status');
  const submitBtn = document.getElementById('c-submit');
  const msgInput = document.getElementById('c-msg');
  const wordHint = document.getElementById('c-word-hint');
  const formLoadedAt = Date.now();
  const DISPOSABLE_DOMAINS = new Set([
    'mailinator.com', 'yopmail.com', '10minutemail.com', 'tempmail.com',
    'guerrillamail.com', 'guerrillamailblock.com', 'sharklasers.com',
    'trashmail.com', 'throwawaymail.com', 'fakeinbox.com', 'getnada.com',
    'temp-mail.org', 'dispostable.com', 'maildrop.cc'
  ]);

  function countWords(text) {
    return (text || '').trim().split(/\s+/).filter(Boolean).length;
  }

  let statusTimer = null;
  function setFormStatus(state, message) {
    if (!statusEl) return;
    if (statusTimer) {
      clearTimeout(statusTimer);
      statusTimer = null;
    }
    statusEl.dataset.state = state;
    statusEl.textContent = message;
    if (state === 'success' || state === 'error') {
      const delay = state === 'success' ? 6000 : 8000;
      statusTimer = setTimeout(() => {
        statusEl.textContent = '';
        delete statusEl.dataset.state;
        statusTimer = null;
      }, delay);
    }
  }

  function updateWordHint() {
    if (!msgInput || !wordHint) return;
    const n = countWords(msgInput.value);
    wordHint.textContent = n >= 5 ? `${n} words ✓` : `${n} / 5 words min`;
    wordHint.classList.toggle('is-valid', n >= 5);
  }

  if (msgInput) {
    msgInput.addEventListener('input', updateWordHint);
    updateWordHint();
  }

  if (form) {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const name = document.getElementById('c-name').value.trim();
      const email = document.getElementById('c-email').value.trim().toLowerCase();
      const message = msgInput ? msgInput.value.trim() : '';
      const website = (document.getElementById('c-website')?.value || '').trim();
      const words = countWords(message);

      if (name.length < 2) {
        setFormStatus('error', 'Please enter your name (at least 2 characters).');
        return;
      }
      const emailOk = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email);
      const [localPart = '', domain = ''] = email.split('@');
      const FAKE_LOCAL_PARTS = new Set(['test', 'testing', 'fake', 'demo', 'example', 'asdf', 'qwerty', 'abc', 'xyz', 'admin', 'noreply', 'no-reply', 'null', 'none', 'spam']);
      if (!emailOk) {
        setFormStatus('error', 'Please enter a valid email address.');
        return;
      }
      if (FAKE_LOCAL_PARTS.has(localPart)) {
        setFormStatus('error', 'Please enter your real email address (placeholder addresses like test@ are not allowed).');
        return;
      }
      if (DISPOSABLE_DOMAINS.has(domain)) {
        setFormStatus('error', 'Temporary or disposable email addresses are not allowed. Please use a real email.');
        return;
      }
      if (words < 5) {
        setFormStatus('error', `Please write at least 5 words about your project or role (currently ${words}).`);
        return;
      }

      submitBtn.disabled = true;
      setFormStatus('sending', 'Sending your message...');
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, message, website, elapsedMs: Date.now() - formLoadedAt })
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok) {
          setFormStatus('success', 'Message sent successfully! I will reply to you shortly.');
          form.reset();
          updateWordHint();
        } else {
          setFormStatus('error', data.error || 'Could not send right now — please email vmekhle@gmail.com directly.');
        }
      } catch (err) {
        setFormStatus('error', 'Live email runs on Vercel. Direct email: vmekhle@gmail.com');
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  // ================= 1) SUBTLE HERO AMBIENT STARDUST =================
  (function init3D() {
    const heroSec = document.getElementById('home');
    const canvas = document.getElementById('bg-3d');
    if (typeof THREE === 'undefined' || !canvas || !heroSec) return;
    try {
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      const sizeCanvas = () => {
        const w = heroSec.clientWidth || window.innerWidth;
        const h = heroSec.clientHeight || window.innerHeight;
        renderer.setSize(w, h, false);
        return { w, h };
      };
      const initDims = sizeCanvas();
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, initDims.w / initDims.h, 0.1, 100);
      camera.position.set(0, 0, 11.5);

      const count = 90;
      const positions = new Float32Array(count * 3);
      const speeds = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 24;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.5;
        speeds[i] = 0.0014 + Math.random() * 0.0024;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      scene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xF3BF4C, size: 0.055, transparent: true, opacity: 0.42 })));

      window.addEventListener('resize', () => {
        const d = sizeCanvas();
        camera.aspect = d.w / d.h;
        camera.updateProjectionMatrix();
      });

      let heroVisible = true;
      let heroRafId = null;
      if ('IntersectionObserver' in window) {
        const heroObs = new IntersectionObserver(entries => {
          heroVisible = entries[0] && entries[0].isIntersecting;
          if (heroVisible && !heroRafId && !document.hidden) animate();
        }, { threshold: 0.01 });
        heroObs.observe(heroSec);
      }
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && heroVisible && !heroRafId) animate();
      });

      function animate() {
        if (!heroVisible || document.hidden) {
          heroRafId = null;
          return;
        }
        heroRafId = requestAnimationFrame(animate);
        const posAttr = pGeo.getAttribute('position');
        for (let i = 0; i < count; i++) {
          let ny = posAttr.getY(i) + speeds[i];
          if (ny > 7) ny = -7;
          posAttr.setY(i, ny);
        }
        posAttr.needsUpdate = true;
        renderer.render(scene, camera);
      }
      animate();
    } catch (e) {}
  })();

  // ================= 2) DESIGNFLUX MOLTEN COMET RIBBON + CLICK SHOCKWAVE CURSOR =================
  (function initDesignfluxCursor() {
    if (window.matchMedia && (window.matchMedia('(hover: none)').matches || window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    const canvas = document.getElementById('cursor-fx');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    const TRAIL_LEN = 22;
    const points = [];
    const rings = [];
    const streaks = [];
    let targetX = -200, targetY = -200;
    let curX = -200, curY = -200;
    let active = false;
    let hovering = false;

    const hoverSel = 'a, button, input, textarea, .orbit-card, .web-row, .cap-trigger';
    document.addEventListener('mouseover', e => {
      if (e.target && e.target.closest(hoverSel)) hovering = true;
    });
    document.addEventListener('mouseout', e => {
      if (e.target && e.target.closest(hoverSel)) hovering = false;
    });

    window.addEventListener('pointermove', e => {
      if (e.clientX <= 6 || e.clientY <= 6 || e.clientX >= window.innerWidth - 6 || e.clientY >= window.innerHeight - 6) {
        active = false;
        return;
      }
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        curX = targetX; curY = targetY;
        points.length = 0;
        for (let i = 0; i < TRAIL_LEN; i++) points.push({ x: curX, y: curY });
        active = true;
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => { active = false; });
    window.addEventListener('blur', () => { active = false; });

    // Click Shockwave: Double concentric gold rings + radial streak sparks (matching Designflux!)
    window.addEventListener('pointerdown', e => {
      const cx = e.clientX, cy = e.clientY;
      rings.push({ x: cx, y: cy, r: 8, maxR: 54, lw: 2.2, alpha: 0.95, speed: 3.1, color: '#F3BF4C' });
      rings.push({ x: cx, y: cy, r: 14, maxR: 72, lw: 1.1, alpha: 0.62, speed: 3.6, color: '#FFDC84' });
      for (let i = 0; i < 22; i++) {
        const ang = (i / 22) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
        const spd = 2.6 + Math.random() * 4.4;
        streaks.push({
          x: cx + Math.cos(ang) * 10,
          y: cy + Math.sin(ang) * 10,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          len: 5 + Math.random() * 8,
          alpha: 0.95,
          decay: 0.028 + Math.random() * 0.02
        });
      }
    }, { passive: true });

    function drawTaperedRibbon(pts, maxWidth, fillStyle, glowBlur, glowColor) {
      if (pts.length < 3) return;
      const left = [];
      const right = [];
      for (let i = 0; i < pts.length; i++) {
        const prev = pts[Math.max(0, i - 1)];
        const next = pts[Math.min(pts.length - 1, i + 1)];
        let dx = next.x - prev.x;
        let dy = next.y - prev.y;
        const len = Math.hypot(dx, dy) || 1;
        dx /= len; dy /= len;
        const nx = -dy, ny = dx;
        const t = 1 - i / (pts.length - 1); // 1 at head, 0 at tail
        const w = Math.pow(t, 1.55) * maxWidth;
        left.push({ x: pts[i].x + nx * w, y: pts[i].y + ny * w });
        right.push({ x: pts[i].x - nx * w, y: pts[i].y - ny * w });
      }

      ctx.save();
      if (glowBlur > 0) {
        ctx.shadowBlur = glowBlur;
        ctx.shadowColor = glowColor;
      }
      ctx.beginPath();
      ctx.moveTo(left[0].x, left[0].y);
      for (let i = 1; i < left.length - 1; i++) {
        const mx = (left[i].x + left[i + 1].x) * 0.5;
        const my = (left[i].y + left[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(left[i].x, left[i].y, mx, my);
      }
      const tail = pts[pts.length - 1];
      ctx.lineTo(tail.x, tail.y);
      for (let i = right.length - 2; i >= 1; i--) {
        const mx = (right[i].x + right[i - 1].x) * 0.5;
        const my = (right[i].y + right[i - 1].y) * 0.5;
        ctx.quadraticCurveTo(right[i].x, right[i].y, mx, my);
      }
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();
      ctx.restore();
    }

    function draw() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.globalCompositeOperation = 'lighter';

      if (active) {
        curX += (targetX - curX) * 0.34;
        curY += (targetY - curY) * 0.34;
        points.unshift({ x: curX, y: curY });
        if (points.length > TRAIL_LEN) points.pop();

        // Check movement speed so ribbon smoothly retracts when cursor stops
        const head = points[0];
        const tail = points[points.length - 1];
        const dist = Math.hypot(head.x - tail.x, head.y - tail.y);

        if (dist > 1.5) {
          // Outer fiery amber-gold comet envelope
          const outerGrad = ctx.createLinearGradient(head.x, head.y, tail.x, tail.y);
          outerGrad.addColorStop(0, 'rgba(243, 191, 76, 0.72)');
          outerGrad.addColorStop(0.45, 'rgba(214, 128, 42, 0.42)');
          outerGrad.addColorStop(1, 'rgba(107, 88, 124, 0)');
          drawTaperedRibbon(points, 10.5, outerGrad, 16, 'rgba(243, 191, 76, 0.65)');

          // Inner molten white-gold core streak
          const innerGrad = ctx.createLinearGradient(head.x, head.y, tail.x, tail.y);
          innerGrad.addColorStop(0, 'rgba(255, 250, 230, 0.96)');
          innerGrad.addColorStop(0.35, 'rgba(255, 218, 126, 0.68)');
          innerGrad.addColorStop(1, 'rgba(243, 191, 76, 0)');
          drawTaperedRibbon(points.slice(0, 15), 4.6, innerGrad, 8, 'rgba(255, 232, 168, 0.8)');
        }

        // Warm atmospheric halo around the sun-core orb
        const haloR = hovering ? 34 : 24;
        const halo = ctx.createRadialGradient(curX, curY, 1, curX, curY, haloR);
        halo.addColorStop(0, 'rgba(255, 248, 224, 0.92)');
        halo.addColorStop(0.26, 'rgba(243, 191, 76, 0.55)');
        halo.addColorStop(0.62, 'rgba(214, 118, 38, 0.16)');
        halo.addColorStop(1, 'rgba(214, 118, 38, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(curX, curY, haloR, 0, Math.PI * 2);
        ctx.fill();

        // Crisp glowing white-hot molten sun core
        const coreR = hovering ? 7.5 : 5.5;
        ctx.fillStyle = '#FFFDF5';
        ctx.beginPath();
        ctx.arc(curX, curY, coreR, 0, Math.PI * 2);
        ctx.fill();

        // Subtle fine gold ring when hovering interactive targets
        if (hovering) {
          ctx.strokeStyle = 'rgba(243, 191, 76, 0.72)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(curX, curY, 19, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Render click shockwave rings
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        r.r += (r.maxR - r.r) * 0.14 + 0.6;
        r.alpha *= 0.91;
        if (r.alpha < 0.02 || r.r >= r.maxR) { rings.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = r.alpha;
        ctx.strokeStyle = r.color;
        ctx.lineWidth = r.lw;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Render click radial streak sparks
      for (let i = streaks.length - 1; i >= 0; i--) {
        const s = streaks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.93;
        s.vy *= 0.93;
        s.alpha -= s.decay;
        if (s.alpha <= 0) { streaks.splice(i, 1); continue; }
        const ang = Math.atan2(s.vy, s.vx);
        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.strokeStyle = '#FFE6A3';
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - Math.cos(ang) * s.len, s.y - Math.sin(ang) * s.len);
        ctx.stroke();
        ctx.restore();
      }

      ctx.globalCompositeOperation = 'source-over';
      requestAnimationFrame(draw);
    }
    draw();
  })();

  // ================= 3) NATIVE SMOOTH ANCHOR SCROLL + GSAP ENTRANCES =================
  (function initSmoothMotion() {
    // Native compositor scrolling avoids main-thread wheel lag/hanging; smooth-scroll only on #anchor clicks
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const href = a.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 82);
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });

    if (typeof gsap !== 'undefined') {
      try {
        if (typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);
        gsap.from('.hero-kicker, .hero-title, .hero-degree, .hero-lead, .hero-actions', {
          y: 16, duration: 0.62, stagger: 0.06, ease: 'power3.out', clearProps: 'transform'
        });
        if (typeof ScrollTrigger !== 'undefined') {
          gsap.utils.toArray('.sec').forEach(sec => {
            gsap.from(sec.querySelectorAll('.sec-title, .manifesto-statement, .exp-row, .web-row'), {
              y: 22, opacity: 0, duration: 0.65, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity',
              scrollTrigger: { trigger: sec, start: 'top 82%', once: true }
            });
          });
        }
      } catch (e) {}
    }
  })();

  // ================= 5) LIVE PUBLIC GITHUB ENGINEERING PROOF =================
  (function initGitHubProof() {
    const reposEl = document.getElementById('gh-repos');
    const follEl = document.getElementById('gh-followers');
    const latestEl = document.getElementById('gh-latest');
    const badgeEl = document.getElementById('gh-sync-badge');
    const gridEl = document.getElementById('gh-repo-grid');
    if (!gridEl) return;

    function renderFallback() {
      if (reposEl && reposEl.textContent === '—') reposEl.textContent = '25+ Builds';
      if (follEl && follEl.textContent === '—') follEl.textContent = '3+ Years';
      if (badgeEl) badgeEl.textContent = 'Verified Handle';
      gridEl.innerHTML = [
        { name: 'Student_Register_Crud', lang: 'Java', desc: 'Public Java & relational CRUD repository hosted on GitHub.', url: 'https://github.com/VirendraMekhle/Student_Register_Crud' },
        { name: 'Production ERP & GST Suites', lang: 'PHP · MySQL', desc: 'Private commercial billing, accounting, and cold-storage platforms running live.', url: 'https://github.com/VirendraMekhle' },
        { name: 'Android, AI & Trading APIs', lang: 'Kotlin · Java · Node.js', desc: 'Offline-first Android apps, Upstox/Kite trading feeds, whatsapp-web.js, and AI CRM automation.', url: 'https://github.com/VirendraMekhle' }
      ].map(r => `
        <a class="gh-repo-card" href="${r.url}" target="_blank" rel="noopener noreferrer">
          <div class="gh-repo-top">
            <span class="gh-repo-name">${r.name}</span>
            <span class="mono">${r.lang}</span>
          </div>
          <p class="gh-repo-desc">${r.desc}</p>
        </a>
      `).join('');
    }

    renderFallback();
    (async () => {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch('https://api.github.com/users/VirendraMekhle'),
          fetch('https://api.github.com/users/VirendraMekhle/repos?sort=updated&per_page=10')
        ]);
        const user = uRes && uRes.ok ? await uRes.json() : null;
        const repos = rRes && rRes.ok ? await rRes.json() : null;
        if (user && typeof user.public_repos === 'number') {
          if (reposEl) reposEl.textContent = String(user.public_repos);
          if (follEl && user.followers >= 5) {
            follEl.textContent = String(user.followers);
            const flbl = document.getElementById('gh-followers-lbl');
            if (flbl) flbl.textContent = 'GitHub Followers';
          }
          if (badgeEl) badgeEl.textContent = 'Live GitHub API';
        }
        const filteredRepos = Array.isArray(repos)
          ? repos.filter(r => String(r.name || '').toLowerCase() !== 'flask_app' && String(r.language || '').toLowerCase() !== 'python')
          : [];
        if (filteredRepos.length > 0) {
          if (latestEl) latestEl.innerHTML = String(filteredRepos[0].name || '').replace(/([_-])/g, '$1<wbr>');
          const describeRepo = r => {
            if (r.description && r.description.trim()) return r.description.trim();
            const clean = String(r.name || 'Project').replace(/[_-]+/g, ' ');
            const lang = r.language ? `${r.language} ` : '';
            return `${lang}implementation for ${clean} — view source code and commit history on GitHub.`;
          };
          gridEl.innerHTML = filteredRepos.slice(0, 3).map(r => `
            <a class="gh-repo-card" href="${r.html_url}" target="_blank" rel="noopener noreferrer">
              <div class="gh-repo-top">
                <span class="gh-repo-name">${r.name}</span>
                <span class="mono">${r.language || 'Code'}</span>
              </div>
              <p class="gh-repo-desc">${describeRepo(r)}</p>
            </a>
          `).join('');
        }
      } catch (e) {}
    })();
  })();

  // ================= 6) SKILL-TO-PROJECT INTERACTIVE JUMP =================
  document.querySelectorAll('button.skill-proj-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.proj);
      if (!Number.isNaN(idx)) selectProject(idx);
      const target = document.getElementById('projects');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ================= 7) HERO 3D ARCH MOUSE TILT =================
  (function initHeroTilt() {
    const heroVisual = document.getElementById('hero-visual');
    const archFrame = document.getElementById('arch-frame');
    if (heroVisual && archFrame && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      heroVisual.addEventListener('pointermove', e => {
        const rect = heroVisual.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        archFrame.style.transform = `rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 8).toFixed(2)}deg) translateY(-2px)`;
      });
      heroVisual.addEventListener('pointerleave', () => {
        archFrame.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    }
  })();

  // Init interactive modules
  buildDeck();
  selectProject(0);

  // ================= CLIENT THUMBNAIL FALLBACK =================
  (function initClientThumbs() {
    document.querySelectorAll('.client-thumb').forEach(img => {
      const markLoaded = () => {
        if (img.naturalWidth >= 200 && img.naturalHeight >= 120) {
          img.classList.add('is-loaded');
        }
      };
      if (img.complete && img.naturalWidth >= 200) {
        markLoaded();
      }
      img.addEventListener('load', markLoaded);
      img.addEventListener('error', () => {
        if (!img.dataset.triedFallback && img.dataset.fallback) {
          img.dataset.triedFallback = '1';
          img.src = img.dataset.fallback;
        } else {
          img.classList.remove('is-loaded');
          img.classList.add('is-fallback');
        }
      });
    });
  })();


  // ================= LAG-FREE CARD SCROLL ANIMATIONS =================
  (function initScrollReveals() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const selectors = [
      '.gh-proof',
      '.gh-repo-card',
      '.case-block',
      '.cap-row',
      '.exp-card',
      '.client-card',
      '.spec-cell',
      '.c-step',
      '.contact-card'
    ];
    const variants = ['sr-up', 'sr-scale', 'sr-left', 'sr-right', 'sr-up', 'sr-scale'];
    const targets = [];

    document.querySelectorAll('section').forEach(sec => {
      const items = sec.querySelectorAll(selectors.join(','));
      items.forEach((el, idx) => {
        const variant = variants[(idx + (sec.id ? sec.id.length : 0)) % variants.length];
        el.classList.add('sr-anim', variant);
        el.style.setProperty('--sr-delay', Math.min(idx * 55, 240) + 'ms');
        targets.push(el);
      });
    });

    if (!('IntersectionObserver' in window)) {
      targets.forEach(el => el.classList.add('sr-in'));
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('sr-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    targets.forEach(el => io.observe(el));
  })();


  // ================= MOBILE CLIENT AUTO-SLIDER =================
  (function initClientAutoSlider() {
    const track = document.getElementById('client-slider');
    const dotsWrap = document.getElementById('client-dots');
    if (!track || !dotsWrap) return;
    const cards = Array.from(track.querySelectorAll('.client-card'));
    if (!cards.length) return;

    // Build pagination dots
    const dots = cards.map((card, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'client-dot' + (i === 0 ? ' active' : '');
      btn.setAttribute('aria-label', 'View client site ' + (i + 1));
      btn.addEventListener('click', () => {
        track.scrollTo({ left: card.offsetLeft - 20, behavior: 'smooth' });
        activeIdx = i;
        updateDots();
      });
      dotsWrap.appendChild(btn);
      return btn;
    });

    let activeIdx = 0;
    let paused = false;
    let timer = null;

    const prevBtn = document.getElementById('client-prev');
    const nextBtn = document.getElementById('client-next');
    const goToClient = (idx) => {
      activeIdx = (idx + cards.length) % cards.length;
      track.scrollTo({ left: cards[activeIdx].offsetLeft - 20, behavior: 'smooth' });
      updateDots();
    };
    if (prevBtn) prevBtn.addEventListener('click', () => goToClient(activeIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToClient(activeIdx + 1));

    const updateDots = () => {
      dots.forEach((d, i) => d.classList.toggle('active', i === activeIdx));
    };

    // Sync dots when user swipes manually
    let scrollRaf = null;
    track.addEventListener('scroll', () => {
      if (window.innerWidth > 768) return;
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      scrollRaf = requestAnimationFrame(() => {
        const center = track.scrollLeft + track.clientWidth / 2;
        let closest = 0;
        let minDist = Infinity;
        cards.forEach((c, i) => {
          const cCenter = c.offsetLeft + c.offsetWidth / 2;
          const dist = Math.abs(center - cCenter);
          if (dist < minDist) { minDist = dist; closest = i; }
        });
        if (closest !== activeIdx) {
          activeIdx = closest;
          updateDots();
        }
      });
    }, { passive: true });

    const stepNext = () => {
      if (paused || window.innerWidth > 768 || document.hidden) return;
      activeIdx = (activeIdx + 1) % cards.length;
      const target = cards[activeIdx];
      track.scrollTo({ left: target.offsetLeft - 20, behavior: 'smooth' });
      updateDots();
    };

    track.addEventListener('touchstart', () => { paused = true; }, { passive: true });
    track.addEventListener('touchend', () => { setTimeout(() => { paused = false; }, 2400); }, { passive: true });
    track.addEventListener('mouseenter', () => { paused = true; });
    track.addEventListener('mouseleave', () => { paused = false; });

    timer = setInterval(stepNext, 3400);
    window.addEventListener('beforeunload', () => clearInterval(timer));
  })();


  // ================= CAPABILITIES TABS & LIVE CONTACT CLOCK =================
  (function initCapabilitiesTabs() {
    const wrap = document.getElementById('cap-tabs');
    if (wrap) {
      const tabs = wrap.querySelectorAll('.cap-tab');
      const panels = wrap.querySelectorAll('.cap-panel');
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const idx = tab.dataset.cap;
          tabs.forEach(t => {
            const on = t === tab;
            t.classList.toggle('active', on);
            t.setAttribute('aria-selected', on ? 'true' : 'false');
          });
          panels.forEach(p => {
            p.classList.toggle('active', p.dataset.panel === idx);
          });
        });
      });
    }

    const clockEl = document.getElementById('contact-clock');
    if (clockEl) {
      const updateClock = () => {
        try {
          clockEl.textContent = new Date().toLocaleTimeString('en-US', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          }).toLowerCase();
        } catch (e) {
          clockEl.textContent = 'IST';
        }
      };
      updateClock();
      setInterval(updateClock, 30000);
    }
  })();

})();

// ================= CLIENT-SIDE PROTECTION GUARD =================
(function initContentProtection() {
  const isEditable = (el) =>
    el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);

  // Disable right-click context menu
  document.addEventListener('contextmenu', (e) => {
    if (!isEditable(e.target)) e.preventDefault();
  });

  // Block copy, cut, selection, and dragging outside form inputs
  ['copy', 'cut', 'dragstart'].forEach((evt) => {
    document.addEventListener(evt, (e) => {
      if (!isEditable(e.target)) {
        if (evt === 'copy' && e.clipboardData) {
          e.clipboardData.setData('text/plain', '');
        }
        e.preventDefault();
      }
    });
  });

  document.addEventListener('selectstart', (e) => {
    if (!isEditable(e.target)) e.preventDefault();
  });

  // Block common inspect, view-source, save, and print shortcuts
  document.addEventListener('keydown', (e) => {
    const key = (e.key || '').toLowerCase();
    const ctrlOrMeta = e.ctrlKey || e.metaKey;
    const blockDevTools =
      e.key === 'F12' ||
      (ctrlOrMeta && e.shiftKey && ['i', 'j', 'c', 'k'].includes(key)) ||
      (ctrlOrMeta && ['u', 's', 'p'].includes(key)) ||
      (ctrlOrMeta && key === 'a' && !isEditable(e.target));

    if (blockDevTools) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  }, true);
})();