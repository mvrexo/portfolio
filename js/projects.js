/* ============================================================
   projects.js — project data, filtering and case-study modals
   Mariah Halim — Portfolio
   ------------------------------------------------------------
   Content is sourced from Mariah Halim's resume and academic
   project records. No repository or live-demo URLs are included
   because none are published/verifiable at the time of build.
   ============================================================ */

const PROJECTS = [
  {
    id: 'stock',
    title: 'Deep Learning for Malaysian Stock Price Prediction: LSTM vs Transformer',
    shortTitle: 'Malaysian Stock Price Prediction',
    category: 'Machine Learning & Data Analytics',
    tags: ['machine-learning', 'data-analytics'],
    year: '2026',
    tech: ['Python', 'TensorFlow', 'Keras', 'Pandas', 'NumPy'],
    mediaTag: 'Model evaluation',
    shots: [
      {
        src: 'assets/images/projects/stock-model-evaluation.webp',
        alt: 'Four evaluation charts for Maybank, IHH Healthcare and PETRONAS Gas showing MAE, RMSE, MAPE and R-squared',
        caption: 'Evaluation output for the three Bursa Malaysia stocks: MAE, RMSE, MAPE and R². The IHH Healthcare R² of 0.97 is the figure cited in the summary; the weaker Maybank R² is reported as-is rather than hidden.'
      }
    ],
    status: 'Completed — academic project (2026)',
    metrics: [
      { value: '11+ yrs', label: 'Daily market data analysed' },
      { value: '13', label: 'Engineered features & indicators' },
      { value: '0.97', label: 'R² — IHH Healthcare (LSTM)' },
      { value: '8 / 9', label: 'Market regimes where LSTM led' }
    ],
    overview:
      'A comparative deep-learning study of LSTM and Transformer architectures applied to three Bursa Malaysia listed companies. The work covers dataset assembly, feature engineering, model training and an evaluation protocol designed to test the models on unseen, later-period data rather than on the data they learned from.',
    problem:
      'Deep sequence models are frequently presented as accurate price forecasters, yet published claims often rely on random train/test splits that leak future information into training. The project set out to benchmark two architectures under a realistic, chronological evaluation protocol and to report where the models genuinely fail.',
    objectives: [
      'Benchmark LSTM and Transformer architectures on identical Malaysian market data.',
      'Engineer a compact set of market features and technical indicators suited to daily data.',
      'Evaluate models with a chronological 70/10/20 split and a truly unseen 2025–2026 backtest.',
      'Report model limitations honestly, including directional accuracy.'
    ],
    responsibilities: [
      'Assembled and cleaned more than 11 years of daily price data (2015–2026) for Maybank, IHH Healthcare and PETRONAS Gas.',
      'Engineered 13 market features and indicators to support time-series modelling.',
      'Built and tuned both LSTM and Transformer pipelines in TensorFlow/Keras.',
      'Designed the evaluation protocol: chronological split, scaling fitted on training data only, and backtesting on unseen 2025–2026 periods.',
      'Ran nine market-regime tests to compare the two architectures beyond a single headline score.'
    ],
    features: [
      'Two competing sequence architectures trained on the same feature set.',
      'Per-company models with a shared evaluation protocol.',
      'Regime-based comparison across nine market conditions.',
      'Diagnostic reporting on prediction direction, not only on error magnitude.'
    ],
    results: [
      'LSTM achieved an R² of 0.97 for IHH Healthcare price modelling.',
      'LSTM outperformed the Transformer in eight of nine market-regime tests.',
      'The evaluation exposed a directional accuracy of approximately 39–42%.'
    ],
    limitations: [
      'R² of 0.97 measures how closely the model tracks the price series; it is not a measure of profit, forecast reliability or directional accuracy.',
      'Directional accuracy of 39–42% means the models did not reliably predict whether the next price move would be up or down.',
      'The study recommends reformulating the task as a classification problem and adopting walk-forward validation before any practical use.',
      'This is academic research on historical data — it is not investment advice and was never used for trading.'
    ],
  },
  {
    id: 'bi-dashboard',
    title: 'BI Dashboard for Home-Based Kuih and Dessert',
    shortTitle: 'BI Dashboard for Kuih Business',
    category: 'Final Year Project',
    tags: ['business-intelligence', 'data-analytics'],
    year: '2026 — ongoing',
    tech: ['Python', 'Streamlit', 'Pandas', 'Matplotlib'],
    mediaTag: 'Dashboard screenshot',
    shots: [
      {
        src: 'assets/images/projects/bizmar-dashboard.webp',
        alt: 'BizMar dashboard showing total orders, total revenue, total profits and outstanding balance with Today, Yesterday, 7D and custom date filters',
        caption: 'The dashboard, branded BizMar, running against sample data (3 orders, RM167.00 revenue) — not real customer records. Orders, products, analytics and settings sit in the left navigation.'
      }
    ],
    status: 'In development — Final Year Project',
    metrics: [
      { value: '6', label: 'Core functional modules' },
      { value: '1', label: 'Centralised operations view' },
      { value: 'Live', label: 'Deadline alerting' }
    ],
    overview:
      'An interactive Business Intelligence dashboard for a home-based kuih and dessert business. It brings orders, profitability, customers and production into one workspace so a small operator can see what needs to be baked, what it earns, and which customers to keep.',
    problem:
      'Home-based food businesses usually run on chat threads, notebooks and memory. Orders are scattered, production deadlines are tracked mentally, and there is no reliable view of which products actually make money. The result is missed deadlines and pricing decisions made without data.',
    objectives: [
      'Centralise order capture, tracking and completion in one place.',
      'Expose profitability per product so pricing can be evidence-based.',
      'Surface customer purchasing patterns to support repeat-sale decisions.',
      'Warn operators about upcoming production deadlines before they are missed.'
    ],
    responsibilities: [
      'Requirements gathering with a home-based food business operator.',
      'Data model and dashboard architecture for orders, products and customers.',
      'Full development of the Streamlit application and its analytical views.',
      'Design of the profitability and customer-analytics logic.'
    ],
    features: [
      'Order management and status tracking.',
      'Profitability analysis by product and period.',
      'Customer analytics on purchasing behaviour.',
      'Production monitoring with deadline alerts.',
      'Interactive business reporting for non-technical users.'
    ],
    results: [
      'The application is in active development as a Final Year Project; results and adoption data are not yet available and are not claimed here.'
    ],
    limitations: [
      'Not yet deployed to production users.',
      'No real customer records or financial figures from the business are published in this portfolio.',
      'Further validation with the operator is required before the dashboard replaces existing manual records.'
    ],
  },
  {
    id: 'nb-rental',
    title: 'Digital Marketing Analytics Dashboard for NB Car Rental',
    shortTitle: 'Analytics Dashboard — NB Car Rental',
    category: 'Capstone Project',
    tags: ['business-intelligence', 'data-analytics'],
    year: '2025',
    tech: ['Google Looker Studio', 'Google Sheets'],
    mediaTag: 'Dashboard screenshot',
    shots: [
      {
        src: 'assets/images/projects/rental-dashboard.webp',
        alt: 'NB Car Rental Analytics dashboard in Google Looker Studio showing clicks, leads, bookings and revenue with filters',
        caption: 'The NB Car Rental Analytics dashboard in Google Looker Studio, shown with an April–May 2026 date filter (459 bookings, RM41,260 for that window). The full study covers 613 bookings and RM46,060. Customer-level records are excluded.'
      }
    ],
    status: 'Completed — academic capstone project',
    metrics: [
      { value: '613', label: 'Booking records analysed' },
      { value: 'RM46,060', label: 'Recorded revenue analysed' },
      { value: 'Team lead', label: 'Led the project team' }
    ],
    overview:
      'A capstone project with a real car-rental business that had booking data but no reporting layer. The team built an interactive Looker Studio dashboard consolidating customer engagement, booking trends, revenue and marketing performance into a single reporting platform.',
    problem:
      'The business recorded bookings but had no way to see which vehicles, channels and customer groups drove revenue. Decisions on marketing spend and fleet focus were made without a consolidated view of performance.',
    objectives: [
      'Consolidate booking, revenue and marketing data into one reporting platform.',
      'Identify booking patterns and the vehicles customers prefer.',
      'Give the owner a self-service dashboard that requires no spreadsheet skill.'
    ],
    responsibilities: [
      'Led the project team and coordinated task allocation and delivery.',
      'Cleaned and prepared 613 booking records for analysis.',
      'Designed the dashboard structure and visual reporting in Looker Studio.',
      'Translated findings into marketing and operational recommendations.'
    ],
    features: [
      'Booking trend analysis over time.',
      'Revenue performance reporting.',
      'Vehicle preference analysis — the Proton X70 emerged as a popular choice.',
      'Customer engagement and marketing performance views.',
      'Interactive filters for self-service exploration.'
    ],
    results: [
      'Analysed 613 booking records covering RM46,060 in recorded revenue.',
      'Identified booking patterns, revenue performance and popular vehicle preferences.',
      'Replaced an unconsolidated manual process with a single interactive reporting view.'
    ],
    limitations: [
      'Findings describe one small rental business and its historical records; they are not generalisable market statistics.',
      'The dataset was modest in size, which limits statistical depth.',
      'All confidential customer information is excluded from this portfolio — no raw business records are published.'
    ],
  },
  {
    id: 'study-buddy',
    title: 'Study Buddy — Mobile Learning Application',
    shortTitle: 'Study Buddy Mobile App',
    category: 'Mobile Application Development',
    tags: ['mobile'],
    year: '2025',
    tech: ['Flutter', 'Dart', 'GitHub'],
    mediaTag: 'App screenshot',
    shots: [
      {
        src: 'assets/images/projects/studybuddy-login.webp',
        alt: 'Study Buddy login screen with email and password fields on the app\'s illustrated background',
        caption: 'Study Buddy login screen from the Flutter build. Further module screens can be added to this gallery.'
      }
    ],
    status: 'Completed — group academic project (June 2025)',
    metrics: [
      { value: '9', label: 'Learning modules' },
      { value: '4', label: 'Team members' },
      { value: '3', label: 'Modules I owned end-to-end' }
    ],
    overview:
      'A nine-module Flutter learning application for children aged 7–12, developed by a four-member team. The app combines lessons, flashcards, quizzes, mind maps, mini games and accessibility options, with a parent view onto the same content.',
    problem:
      'Primary-school learners need varied, low-friction practice material, and parents need visibility of progress. Most study apps bundle content without the planning, progress and feedback loops that keep a child on track.',
    objectives: [
      'Deliver a complete nine-module learning experience in one mobile app.',
      'Give children structured planning and visible progress.',
      'Give parents a mirrored view of the same learning content.',
      'Maintain quality through unit and integration testing.'
    ],
    responsibilities: [
      'Built the Lesson Planner — calendar-based task scheduling with completion tracking and reminders.',
      'Built the Progress Tracker — daily and weekly goal tracking with progress indicators.',
      'Built the Feedback module — five-star rating with input validation.',
      'Wrote unit and integration test cases for all three owned modules.',
      'Produced the activity diagrams and UI design documentation.'
    ],
    features: [
      'Lesson planner with calendar scheduling and reminders.',
      'Daily and weekly progress tracking.',
      'Flashcards, quizzes, mind maps and mini games across the modules.',
      'Five-star feedback with input validation.',
      'Accessibility options and a parent access view.'
    ],
    results: [
      'Delivered three modules and their test coverage within a four-member team.',
      'Produced the project activity diagrams and UI design documentation.'
    ],
    limitations: [
      'Academic project — not published to the Google Play Store or Apple App Store.',
      'The repository is private at the time of build, so no public source link is provided.',
      'Usability was validated within the course setting, not with a large group of children.'
    ],
  },
  {
    id: 'securetabung',
    title: 'SecureTabung — Smart Anti-Theft System for Mosque Funds',
    shortTitle: 'SecureTabung IoT Prototype',
    category: 'Internet of Things',
    tags: ['iot'],
    year: '2025',
    tech: ['Arduino IDE', 'NodeMCU ESP8266', 'Blynk IoT'],
    mediaTag: 'Project photos',
    shots: [
      {
        src: 'assets/images/projects/securetabung-prototype.webp',
        alt: 'SecureTabung prototype on a breadboard with NodeMCU ESP8266, ultrasonic sensors and jumper wiring',
        caption: 'The working prototype: NodeMCU ESP8266, dual ultrasonic and vibration sensors, buzzer and LED alert wiring.'
      },
      {
        src: 'assets/images/projects/securetabung-exhibition.webp',
        alt: 'Project team standing with the working prototype at the INNOVATECH Exhibition',
        caption: 'Team showcase at the INNOVATECH Exhibition, 26 June 2025, with the model and live monitoring laptop.'
      }
    ],
    status: 'Completed — collaborative academic prototype',
    metrics: [
      { value: '2', label: 'Sensor types integrated' },
      { value: 'Wi-Fi', label: 'Real-time remote monitoring' },
      { value: 'IoT', label: 'Prototype — not field-deployed' }
    ],
    overview:
      'A collaborative IoT prototype that detects suspicious activity around mosque donation boxes and alerts the committee in real time. Built with a NodeMCU ESP8266, vibration and ultrasonic sensors, local audio/visual alerts and remote monitoring through the Blynk mobile application.',
    problem:
      'Mosque donation boxes are typically unsupervised, and losses are discovered only after the fact. Committees needed an early-warning signal that works without a permanent security installation.',
    objectives: [
      'Detect tampering and nearby movement around a donation box.',
      'Raise an immediate local alert when suspicious activity is detected.',
      'Provide remote, real-time visibility over Wi-Fi to the mosque committee.'
    ],
    responsibilities: [
      'Collaborated in a team on sensor integration and prototype assembly.',
      'Wired and tested vibration and ultrasonic sensor readings.',
      'Implemented the alert logic for buzzer and LED warnings.',
      'Connected the device to the Blynk mobile dashboard for remote monitoring.'
    ],
    features: [
      'Sensor-based detection of tampering and nearby movement.',
      'Automated audio (buzzer) and visual (LED) alerts.',
      'Real-time remote monitoring through the Blynk app.',
      'Wi-Fi-enabled operation over the ESP8266 module.'
    ],
    results: [
      'Produced a working prototype that detected sensor events and delivered both local and remote alerts.'
    ],
    limitations: [
      'Prototype stage — not deployed in a live mosque environment.',
      'Sensor thresholds would need field calibration to avoid false alarms.',
      'No security or privacy impact assessment was carried out.'
    ],
  }
];

/* ------------------------------------------------------------
   Rendering
   ------------------------------------------------------------ */

const grid = document.getElementById('project-grid');
const filterBar = document.getElementById('project-filters');
const emptyState = document.getElementById('projects-empty');
const countEl = document.getElementById('projects-count');

const CATEGORY_LABEL = {
  'data-analytics': 'Data Analytics',
  'machine-learning': 'Machine Learning',
  'business-intelligence': 'Business Intelligence',
  mobile: 'Mobile Development',
  iot: 'IoT'
};

const icon = (name, cls = 'ico') =>
  `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;

function cardTemplate(p) {
  const tags = p.tags.map(t => `<span class="badge badge-soft">${CATEGORY_LABEL[t]}</span>`).join('');
  return `
    <article class="project-card reveal" data-tags="${p.tags.join(' ')}" data-id="${p.id}">
      <button class="project-media" type="button" aria-label="Open case study: ${p.title}">
        <img src="${p.shots[0].src}" alt="${p.shots[0].alt}" loading="lazy" width="800" height="500">
        <span class="media-tag">${p.mediaTag}</span>
        <span class="media-open">${icon('arrow-up-right', 'ico')} View case study</span>
      </button>
      <div class="project-body">
        <div class="project-meta">
          <span class="project-cat">${p.category}</span>
          <span class="project-year">${p.year}</span>
        </div>
        <h3 class="project-title">${p.shortTitle}</h3>
        <p class="project-desc">${p.overview.split('. ')[0]}.</p>
        <div class="project-tags">${tags}</div>
        <ul class="tech-inline" aria-label="Technologies used">
          ${p.tech.map(t => `<li>${t}</li>`).join('')}
        </ul>
        <button class="project-link" type="button">
          View Project ${icon('arrow-right', 'ico')}
        </button>
      </div>
    </article>`;
}

function renderProjects(filter = 'all') {
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.tags.includes(filter));
  grid.innerHTML = list.map(cardTemplate).join('');
  if (emptyState) emptyState.hidden = list.length !== 0;
  if (countEl) {
    countEl.textContent = `${list.length} of ${PROJECTS.length} projects`;
  }
  grid.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('a')) return;
      openProject(card.dataset.id, e.target.closest('button'));
    });
  });
  observeReveals(grid);
}

/* ------------------------------------------------------------
   Filtering
   ------------------------------------------------------------ */

if (filterBar) {
  filterBar.addEventListener('click', e => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    filterBar.querySelectorAll('[data-filter]').forEach(b => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    renderProjects(btn.dataset.filter);
  });
}

/* ------------------------------------------------------------
   Case-study modal
   ------------------------------------------------------------ */

const modal = document.getElementById('case-modal');
const modalPanel = modal ? modal.querySelector('.modal-panel') : null;
const modalBody = document.getElementById('case-modal-body');
let lastFocused = null;

function listBlock(title, items, cls = '') {
  if (!items || !items.length) return '';
  return `
    <div class="case-block ${cls}">
      <h4>${title}</h4>
      <ul class="case-list">${items.map(i => `<li>${i}</li>`).join('')}</ul>
    </div>`;
}

function openProject(id, trigger) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p || !modal) return;
  lastFocused = trigger || document.activeElement;

  const links = [
    p.repo ? `<a class="btn btn-ghost btn-sm" href="${p.repo}" target="_blank" rel="noopener"><svg class="ico sprite-brand" aria-hidden="true"><use href="#b-github"></use></svg> Repository</a>` : '',
    p.demo ? `<a class="btn btn-ghost btn-sm" href="${p.demo}" target="_blank" rel="noopener">${icon('external-link', 'ico')} Live demo</a>` : ''
  ].join('');

  modalBody.innerHTML = `
    <div class="case-head">
      <p class="eyebrow">${p.category}</p>
      <h3 id="case-modal-title">${p.title}</h3>
      <p class="case-status">
        <span class="status-dot" aria-hidden="true"></span>${p.status}
      </p>
    </div>

    <div class="case-metrics">
      ${p.metrics.map(m => `<div class="case-metric"><strong>${m.value}</strong><span>${m.label}</span></div>`).join('')}
    </div>

    <div class="case-shots ${p.shots.length > 1 ? 'is-multi' : 'is-single'}">
      ${p.shots.map(sh => `
        <figure class="case-figure">
          <img src="${sh.src}" alt="${sh.alt}" loading="lazy" width="800" height="500">
          <figcaption>${sh.caption}</figcaption>
        </figure>`).join('')}
    </div>

    <div class="case-grid">
      <div class="case-block">
        <h4>Project overview</h4>
        <p>${p.overview}</p>
      </div>
      <div class="case-block">
        <h4>Problem statement</h4>
        <p>${p.problem}</p>
      </div>
      ${listBlock('Project objectives', p.objectives)}
      ${listBlock('My responsibilities', p.responsibilities)}
      ${listBlock('Key features', p.features)}
      ${listBlock('Results', p.results, 'is-positive')}
      ${listBlock('Limitations &amp; honest notes', p.limitations, 'is-warn')}
      <div class="case-block">
        <h4>Technologies used</h4>
        <ul class="tech-inline">${p.tech.map(t => `<li>${t}</li>`).join('')}</ul>
      </div>
      <div class="case-block">
        <h4>Project status</h4>
        <p>${p.status}</p>
      </div>
    </div>

    <div class="case-foot">
      ${links || `<p class="case-note">${icon('file-text', 'ico')} Source code and live demo are not published for this project, so no links are shown.</p>`}
      <button class="btn btn-ghost btn-sm" type="button" data-close-modal>Close case study</button>
    </div>`;

  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  const title = modalBody.querySelector('#case-modal-title');
  title?.setAttribute('tabindex', '-1');
  requestAnimationFrame(() => {
    modal.classList.add('is-open');
    modalPanel?.querySelector('[data-close-modal]')?.focus();
  });
}

function closeProject() {
  if (!modal || modal.hidden) return;
  modal.classList.remove('is-open');
  document.body.classList.remove('no-scroll');
  modal.setAttribute('aria-hidden', 'true');
  window.setTimeout(() => {
    modal.hidden = true;
    modalBody.innerHTML = '';
    if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
  }, 180);
}

if (modal) {
  modal.addEventListener('click', e => {
    if (e.target.closest('[data-close-modal]') || e.target.classList.contains('modal-backdrop')) {
      closeProject();
    }
  });

  document.addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeProject();
      return;
    }
    if (e.key !== 'Tab') return;
    const focusables = modal.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

/* ------------------------------------------------------------
   Boot
   ------------------------------------------------------------ */

document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  // Deep link: #project-stock opens that case study
  const hash = window.location.hash;
  if (hash.startsWith('#project-')) {
    const id = hash.replace('#project-', '');
    if (PROJECTS.some(p => p.id === id)) window.setTimeout(() => openProject(id), 400);
  }
});

window.MariahProjects = { PROJECTS, openProject, closeProject };

// Support in-page links and external deep links like #project-stock
window.addEventListener('hashchange', () => {
  const hash = window.location.hash;
  if (hash.startsWith('#project-')) {
    const id = hash.replace('#project-', '');
    if (PROJECTS.some(p => p.id === id)) openProject(id);
  }
});
