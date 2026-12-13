import '../styles/components/about.css';

const PBE3_CRITERIA = [
  {
    criterion: '1. UI Design, Responsive Styling & Core JS',
    scope: 'HTML5 • CSS3 • ES6+',
    details:
      'Nike-token design system (tokens.css, base.css, layout.css) authored in pure hand-written CSS3 with zero external CSS frameworks, mobile-first responsive layouts verified down to 320px width, semantic HTML5 landmarks, and modular ES6+ async/await patterns across all hooks and utilities.',
    impl: 'tokens.css • layout.css • 25 component stylesheets • 12 custom hooks',
  },
  {
    criterion: '2. React Architecture, Components, Routing & State Management',
    scope: 'Router v6 • Context API • Redux Toolkit',
    details:
      'Functional React 18 components and custom hooks throughout, nested Satellites routes (<Outlet />), dynamic /explore/:citySlug routing, protected /journal passcode gate, custom 404 recovery page, SettingsContext and TelemetryContext for shared shell state without duplicate fetches, Redux Toolkit slices (compareCitiesSlice, uiSlice) for global state, and reusable ValidatedField input validation.',
    impl: 'router.jsx • ProtectedRoute.jsx • ValidatedField.jsx • TelemetryContext.jsx • store/',
  },
  {
    criterion: '3. REST API Integration & Asynchronous Workflows',
    scope: '9 Public APIs • Retry & Resilience',
    details:
      'Integrates 9 keyless public APIs with consistent loading skeletons, empty/stale/error handling, 350ms debounced city geocoding, IntersectionObserver infinite scroll pagination, and shared fetchWithRetry exponential backoff across every telemetry hook including multi-city comparison.',
    impl: 'fetchWithRetry.js • useMultiCityTelemetry.js • EarthWatch.jsx • useGeocodingSearch.js',
  },
  {
    criterion: '4. Testing, Code Quality, GitHub Practices & Deployment',
    scope: 'Vitest • Code Splitting • Netlify SPA',
    details:
      'Colocated Vitest + React Testing Library test suite covering fetch retries, unit conversions, form validation, access control, ErrorBoundary recovery, 404 routing, and Compare Gauge/Table consistency. Optimized with route-level React.lazy() + Suspense splitting, vendor manualChunks, targeted memoization (Globe, RadarChart, EarthWatch), and Netlify SPA fallback configuration (public/_redirects, netlify.toml) alongside GitHub Pages deployment.',
    impl: 'src/**/*.test.js(x) • ErrorBoundary.jsx • vite.config.js • PageLoadingFallback.jsx • public/_redirects • netlify.toml',
  },
  {
    criterion: '5. Individual Technical Viva & Contribution',
    scope: 'Live Oral Assessment',
    details:
      'Assessed live in person per team member during the PBE-III evaluation session rather than demonstrated by static UI content within the application.',
    impl: 'Evaluated live per team member at PBE-III presentation & viva-voce',
  },
];

const SYLLABUS_MODULES = [
  {
    lectures: 'Lectures 1–18',
    phase: 'Foundations & ES6+ Core',
    title: 'Semantic HTML5, Responsive CSS3 Grid & Modern JavaScript',
    topics: [
      'Semantic HTML5 landmarks, WCAG AA focus handling, and accessible ARIA attributes.',
      'Hand-written CSS3 Box Model, Flexbox, CSS Grid, custom properties, and 320px–4K responsive media queries.',
      'ES6+ modules, destructuring, Promises, async/await, and browser localStorage/sessionStorage persistence.',
    ],
    orbitxImpl: 'index.html, tokens.css, layout.css, jsonBackup.js, and pure formatting utilities.',
  },
  {
    lectures: 'Lectures 19–48 (PBE-I)',
    phase: 'React Core, Hooks & Routing',
    title: 'Component Architecture, Custom Hooks & React Router v6',
    topics: [
      'React 18 component composition, controlled inputs, and lifecycle hooks (useState, useEffect, useRef).',
      'Encapsulating telemetry side effects inside custom hooks (weather, AQI, seismic, ISS, space weather).',
      'Multi-page SPA routing: dynamic params (/explore/:citySlug), nested routes (/satellites/* <Outlet />), protected routes (/journal), and custom 404 recovery.',
    ],
    orbitxImpl:
      'router.jsx, Satellites.jsx, Explore.jsx, ProtectedRoute.jsx, NotFound.jsx, and 12 hooks.',
  },
  {
    lectures: 'Lectures 49–72 (PBE-II)',
    phase: 'State, Validation & REST Workflows',
    title: 'Context API, Redux Toolkit, Form Validation & Resilient APIs',
    topics: [
      'Clean state separation: Context API (SettingsContext, TelemetryContext) vs global Redux Toolkit slices.',
      'Reusable ValidatedField with touched tracking, custom validator functions, and inline alerts.',
      'Resilient REST workflows using fetchWithRetry exponential backoff, debouncing, and infinite scroll.',
    ],
    orbitxImpl:
      'compareCitiesSlice.js, uiSlice.js, ValidatedField.jsx, fetchWithRetry.js, and EarthWatch.jsx.',
  },
  {
    lectures: 'Lectures 73–90 (PBE-III)',
    phase: 'Testing, Performance & Deployment',
    title: 'Vitest Testing, Route Code Splitting, Memoization & SPA Hosting',
    topics: [
      'Unit, component, validation, access-control, routing, and regression tests via Vitest + React Testing Library.',
      'Route-level React.lazy() + Suspense fallback alongside Vite vendor chunk splitting.',
      'Targeted memoization (useMemo, useCallback, React.memo) and Netlify SPA redirect configuration.',
    ],
    orbitxImpl:
      '8 colocated test suites, router.jsx Suspense, ErrorBoundary, Globe/RadarChart/EarthWatch memoization, public/_redirects, netlify.toml.',
  },
];

const OBSERVATORY_TABS = [
  {
    name: 'Home (Observatory Desk)',
    route: '/',
    badge: '3D WEBGL COMMAND',
    desc: 'Central planetary overview featuring an interactive 3D WebGL Earth globe with geographic raycasting. Select continents or pins to view live climate conditions, switch overlay layers (Weather, AQI, Seismic, Satellites), track world clocks, and view astronomical solar/lunar countdown dials.',
    tech: 'Vanilla Three.js • Memoized Globe Host • Raycaster Clicks • Local Storage Onboarding',
  },
  {
    name: 'Explore (Planetary Analytics)',
    route: '/explore/:citySlug',
    badge: 'CANVAS 2D ANALYTICS',
    desc: 'Deep-dive planetary station rendering dynamic HTML5 Canvas 2D trend charts for 7-day temperature curves, 24-hour Air Quality Index, barometric pressure, and humidity. Supports debounced geocoding search, URL deep-linking via dynamic parameters, and one-click pinning to the Compare matrix.',
    tech: 'Dynamic Route Params (useParams) • Canvas 2D Charts • Debounced Geocoding • Redux Pin Action',
  },
  {
    name: 'Compare (City Comparator)',
    route: '/compare',
    badge: '4-CITY COMPARATOR',
    desc: 'Multi-city comparative matrix examining up to 4 global cities simultaneously. Features a normalized 5-axis Canvas 2D radar chart (temperature, AQI, wind, pressure, humidity) alongside synchronized Gauge View and Table View derived from shared retry-protected telemetry.',
    tech: 'Redux Toolkit (compareCitiesSlice) • fetchWithRetry Telemetry • Memoized RadarChart',
  },
  {
    name: 'Satellites (ISS Orbit Tracker)',
    route: '/satellites/*',
    badge: 'NESTED ROUTE STATION',
    desc: 'Dedicated low-Earth-orbit station tracking the International Space Station (NORAD 25544) in real time every 5 seconds. Employs React Router nested routing with <Outlet /> to transition between the equirectangular 2D orbital map, upcoming overhead pass schedules, and station specifications.',
    tech: 'React Router Nested Routes (<Outlet />) • 5-Second Interval Polling • Ground Track Canvas 2D',
  },
  {
    name: 'Alerts (Command Center)',
    route: '/alerts',
    badge: 'REAL-TIME MONITOR',
    desc: 'Consolidated operational monitoring feed aggregating real-time environmental anomalies from live streams: high-magnitude seismic events (USGS ≥ 3.5), elevated air quality risks (AQI > 50), extreme temperature warnings, and visible overhead satellite passes.',
    tech: 'Centralized TelemetryContext • Severity Classification • Category Filtering • Global Counter Pill',
  },
  {
    name: 'Aurora & Space Weather',
    route: '/aurora',
    badge: '3D LIGHTING ENGINE',
    desc: 'Interactive 3D WebGL Aurora Borealis & Australis visualizer. Features Rayleigh atmospheric corona glow, undulating ionospheric curtain ribbons, fluted vertical ray pillars, dynamic 3D multi-point lighting, real-time NOAA SWPC planetary Kp-index, and DSCOVR satellite IMF Bz telemetry.',
    tech: 'Vanilla Three.js Atmosphere • Dual Auroral Ovals • Precomputed Trig Vertices • Evaluation Stress-Test',
  },
  {
    name: 'Earth Watch (Geophysical Events)',
    route: '/earth-watch',
    badge: 'INFINITE SCROLL FEED',
    desc: 'Planetary natural disaster and seismic intelligence center powered by NASA EONET and USGS. Features an infinite scroll feed with IntersectionObserver sentinel pagination, category filtering (Wildfires, Storms, Volcanoes), an interactive tectonic plate boundary map, and safety guidelines.',
    tech: 'NASA EONET V3 • USGS Seismic Feed • Memoized Filter • IntersectionObserver Pagination',
  },
  {
    name: 'Journal (Personal Ledger)',
    route: '/journal',
    badge: 'PROTECTED PRIVACY GATE',
    desc: 'Personal environmental log protected by a client-side 4-digit passcode gate. Features reusable validated form fields, observation categorization, JSON backup and restore, camera snapshot image generation, and live toast notifications.',
    tech: 'ProtectedRoute Component • ValidatedField (Shake Animation) • JSON Backup • HTML Canvas Export',
  },
  {
    name: 'Settings (System Controls)',
    route: '/settings',
    badge: 'CONFIGURATION SUITE',
    desc: 'Application configuration panel allowing operators to customize measurement units (°C/°F), toggle telemetry polling rates, configure the Privacy Lock passcode, enable Web Audio acoustic synthesizer feedback, and perform factory resets.',
    tech: 'SettingsContext Provider • Passcode Validation • Web Audio Synthesizer • LocalStorage Sync',
  },
  {
    name: 'About (System Documentation)',
    route: '/about',
    badge: 'PBE-III SPECIFICATION',
    desc: 'Architectural documentation mapping cumulative PBE-III evaluation criteria, curriculum progression (Lectures 1–90), observatory station guides, live public endpoints, and deployment references.',
    tech: 'PBE-III Criteria Mapping • Public Endpoint Index • Hand-Crafted CSS3',
  },
];

const API_ATTRIBUTIONS = [
  {
    name: 'NOAA SWPC Space Weather API',
    endpoint: 'services.swpc.noaa.gov',
    desc: 'Planetary K-index geomagnetic activity, 3-hour Kp history, real RTSW solar wind plasma speed & DSCOVR IMF Bz magnetometer telemetry.',
  },
  {
    name: 'NASA EONET V3 Events API',
    endpoint: 'eonet.gsfc.nasa.gov',
    desc: 'Real-time open natural disaster events feed (wildfires, severe storms, volcanoes, floods) with infinite scroll sentinel pagination.',
  },
  {
    name: 'Open-Meteo Weather Forecast API',
    endpoint: 'api.open-meteo.com',
    desc: 'Current weather conditions, 7-day temperature curves, 24h pressure & humidity trends with exponential backoff retry logic.',
  },
  {
    name: 'Open-Meteo Air Quality API',
    endpoint: 'air-quality-api.open-meteo.com',
    desc: '24-hour US & European AQI, PM2.5, PM10 pollutant counts with categorical status color mapping.',
  },
  {
    name: 'Open-Meteo Geocoding API',
    endpoint: 'geocoding-api.open-meteo.com',
    desc: 'Global city coordinate search, debounced autocomplete, & dynamic route slug parameter resolution.',
  },
  {
    name: 'USGS Earthquakes Feed',
    endpoint: 'earthquake.usgs.gov',
    desc: 'Real-time 24-hour seismic event GeoJSON summary feed with tectonic plate boundary overlay and magnitude scatter plot.',
  },
  {
    name: 'WhereTheISS Satellite API',
    endpoint: 'api.wheretheiss.at',
    desc: '5-second live low-Earth-orbit telemetry for International Space Station (NORAD 25544) with 2D equirectangular tracking map.',
  },
  {
    name: 'Sunrise-Sunset.org Solar API',
    endpoint: 'api.sunrise-sunset.org',
    desc: 'Calculated astronomical sunrise/sunset timestamps, day length, solar ratio dial, & lunar phase illumination cycle.',
  },
  {
    name: 'Open ER Exchange Rates API',
    endpoint: 'open.er-api.com',
    desc: 'Real-time global currency exchange rates (USD base) for macroeconomic cross-correlation and financial shift alerts.',
  },
];

export function About() {
  return (
    <div className="page-container">
      <header className="page-header">
        <h1 className="page-title">
          About OrbitX Observatory
          <span className="page-title__tag">PBE-III SPECIFICATION</span>
        </h1>
        <p className="page-subtitle">
          Real-time planetary monitoring platform, cumulative syllabus alignment (Lectures 1–90),
          testing & optimization architecture, and public API attributions
        </p>
      </header>

      <article className="about-article">
        {/* Executive Platform Summary */}
        <div className="about-highlight-box">
          <p
            style={{
              color: 'var(--color-accent-teal)',
              fontWeight: 700,
              marginBottom: '6px',
              letterSpacing: '0.04em',
            }}
          >
            🛰️ PLATFORM OVERVIEW & ENGINEERING PHILOSOPHY
          </p>
          <p>
            <strong>OrbitX Observatory</strong> is a real-time planetary monitoring application that
            consolidates live streams across atmospheric physics, geophysics, satellite orbital
            tracking, solar plasma, and space weather into a unified instrument panel. Built with{' '}
            <strong>zero external UI component libraries or CSS frameworks</strong>, OrbitX
            demonstrates React 18 composition, vanilla Three.js WebGL rendering, HTML5 Canvas 2D
            data visualization, and custom CSS3 token engineering.
          </p>
          <p style={{ marginTop: '8px' }}>
            Runtime dependencies are strictly constrained to React 18, React Router v6, Three.js,
            and Redux Toolkit (
            <code style={{ color: 'var(--color-accent-teal)' }}>@reduxjs/toolkit</code> &{' '}
            <code style={{ color: 'var(--color-accent-teal)' }}>react-redux</code>). Testing relies
            exclusively on development-only packages (<strong>Vitest</strong>,{' '}
            <strong>React Testing Library</strong>, and <strong>jest-dom</strong>), keeping the
            production bundle lean via route-level{' '}
            <code style={{ color: 'var(--color-accent-teal)' }}>React.lazy()</code> +{' '}
            <code style={{ color: 'var(--color-accent-teal)' }}>Suspense</code> code splitting.
          </p>
        </div>

        {/* 4 Architectural Pillars */}
        <section>
          <h2 className="about-section-title">Core Engineering Pillars</h2>
          <div className="about-pillars-grid">
            <div className="about-pillar-card">
              <span className="about-pillar-card__title">🪐 Pure Vanilla WebGL 3D</span>
              <p className="about-pillar-card__text">
                Direct DOM Three.js manipulation with procedural Canvas texture generation, cached
                pin vector projections, dynamic atmospheric lighting, and explicit GPU resource
                disposal (<code style={{ color: 'var(--color-accent-teal)' }}>dispose()</code>) on
                unmount.
              </p>
            </div>

            <div className="about-pillar-card">
              <span className="about-pillar-card__title">⚛️ React 18 & Route Splitting</span>
              <p className="about-pillar-card__text">
                Lazy-loaded route chunks inside{' '}
                <code style={{ color: 'var(--color-accent-teal)' }}>Suspense</code>, targeted
                memoization on expensive render paths, Context API shell sharing, and Redux Toolkit
                global slices.
              </p>
            </div>

            <div className="about-pillar-card">
              <span className="about-pillar-card__title">🧪 Automated Test Verification</span>
              <p className="about-pillar-card__text">
                Colocated Vitest + React Testing Library suites validating fetch retry backoffs,
                unit math, input validation states, protected privacy gates, 404 fallback routing,
                and Compare data consistency.
              </p>
            </div>

            <div className="about-pillar-card">
              <span className="about-pillar-card__title">📡 Resilient REST & SPA Hosting</span>
              <p className="about-pillar-card__text">
                Consumes 9 keyless public APIs via shared{' '}
                <code style={{ color: 'var(--color-accent-teal)' }}>fetchWithRetry.js</code>, ships
                complete Netlify SPA fallback rules (
                <code style={{ color: 'var(--color-accent-teal)' }}>_redirects</code> &{' '}
                <code style={{ color: 'var(--color-accent-teal)' }}>netlify.toml</code>), and
                auto-deploys via GitHub Actions.
              </p>
            </div>
          </div>
        </section>

        {/* PBE-III Rubric Component 2 Coverage */}
        <section style={{ marginTop: 'var(--space-md)' }}>
          <h2 className="about-section-title">PBE-III Component 2 Criteria Coverage</h2>
          <p style={{ color: 'var(--color-mute)', marginBottom: 'var(--space-md)' }}>
            Direct mapping of the five final evaluation (PBE-III) Component 2 criteria to the live
            OrbitX architecture:
          </p>

          <div className="about-syllabus-grid">
            {PBE3_CRITERIA.map((item) => (
              <div key={item.criterion} className="about-syllabus-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '6px',
                    flexWrap: 'wrap',
                  }}
                >
                  <span className="about-lecture-badge">{item.scope}</span>
                </div>
                <h3 className="about-syllabus-card__title">{item.criterion}</h3>
                <p
                  style={{
                    fontSize: 'var(--text-caption-sm)',
                    color: 'var(--color-mute)',
                    lineHeight: 1.5,
                  }}
                >
                  {item.details}
                </p>
                <div className="about-station-card__tech">
                  <strong>References:</strong> {item.impl}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cumulative Curriculum Progression (Lectures 1–90) */}
        <section style={{ marginTop: 'var(--space-md)' }}>
          <h2 className="about-section-title">Cumulative Syllabus Progression (Lectures 1–90)</h2>
          <p style={{ color: 'var(--color-mute)', marginBottom: 'var(--space-md)' }}>
            Overview of how each curriculum block across PBE-I, PBE-II, and PBE-III integrates into
            OrbitX:
          </p>

          <div className="about-syllabus-grid">
            {SYLLABUS_MODULES.map((mod) => (
              <div key={mod.lectures} className="about-syllabus-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '6px',
                    flexWrap: 'wrap',
                  }}
                >
                  <span className="about-lecture-badge">{mod.lectures}</span>
                  <span className="badge-promo">{mod.phase}</span>
                </div>
                <h3 className="about-syllabus-card__title">{mod.title}</h3>
                <ul className="about-syllabus-card__list">
                  {mod.topics.map((t, idx) => (
                    <li key={idx}>{t}</li>
                  ))}
                </ul>
                <div className="about-station-card__tech">
                  <strong>OrbitX Implementation:</strong> {mod.orbitxImpl}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Observatory Stations & Tabs Directory */}
        <section style={{ marginTop: 'var(--space-md)' }}>
          <h2 className="about-section-title">What You Can Do Here — 10 Observatory Stations</h2>
          <p style={{ color: 'var(--color-mute)', marginBottom: 'var(--space-md)' }}>
            Operational overview of each routed station, route pattern, and supporting frontend
            architecture:
          </p>

          <div className="about-stations-grid">
            {OBSERVATORY_TABS.map((tab) => (
              <div key={tab.name} className="about-station-card">
                <div className="about-station-card__header">
                  <h3 className="about-station-card__title">{tab.name}</h3>
                  <span className="about-station-card__route">{tab.route}</span>
                </div>
                <span
                  className="badge-promo"
                  style={{
                    alignSelf: 'flex-start',
                    color: 'var(--color-accent-teal)',
                    borderColor: 'var(--color-accent-teal)',
                  }}
                >
                  {tab.badge}
                </span>
                <p className="about-station-card__desc">{tab.desc}</p>
                <div className="about-station-card__tech">
                  <strong>Stack:</strong> {tab.tech}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Telemetry Data Sources & API Attribution */}
        <section style={{ marginTop: 'var(--space-md)' }}>
          <h2 className="about-section-title">
            Telemetry Data Sources & API Attribution (9 Keyless Public Endpoints)
          </h2>
          <p style={{ color: 'var(--color-mute)', marginBottom: 'var(--space-md)' }}>
            OrbitX operates exclusively on keyless, public-domain scientific endpoints without
            proprietary tokens or paywalls:
          </p>

          <div className="about-api-grid">
            {API_ATTRIBUTIONS.map((api) => (
              <div key={api.name} className="about-api-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: '6px',
                    flexWrap: 'wrap',
                  }}
                >
                  <span style={{ fontWeight: 700, color: 'var(--color-ink)' }}>{api.name}</span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      color: 'var(--color-accent-teal)',
                    }}
                  >
                    {api.endpoint}
                  </span>
                </div>
                <p
                  style={{
                    marginTop: '6px',
                    color: 'var(--color-mute)',
                    fontSize: 'var(--text-caption-sm)',
                  }}
                >
                  {api.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4-Column Credit Footer */}
        <footer className="about-footer">
          <div className="about-footer__columns">
            <div>
              <h3 className="about-footer__col-title">Telemetry Feeds</h3>
              <ul className="about-footer__col-list">
                <li>NOAA Space Weather Prediction Center</li>
                <li>NASA Earth Observatory (EONET)</li>
                <li>USGS Earthquake Hazards Program</li>
                <li>Open-Meteo Weather & AQI</li>
                <li>WhereTheISS Satellite API</li>
              </ul>
            </div>
            <div>
              <h3 className="about-footer__col-title">Architecture</h3>
              <ul className="about-footer__col-list">
                <li>Vanilla Three.js WebGL Engine</li>
                <li>React 18 Lazy Routes & Suspense</li>
                <li>Redux Toolkit & Context API</li>
                <li>Vitest & React Testing Library</li>
                <li>HTML5 Canvas 2D & Web Audio</li>
              </ul>
            </div>
            <div>
              <h3 className="about-footer__col-title">Syllabus Coverage</h3>
              <ul className="about-footer__col-list">
                <li>Lectures 1–18: HTML5, CSS3, ES6+</li>
                <li>Lectures 19–48: React & Routing (PBE-I)</li>
                <li>Lectures 49–72: State, Forms & APIs (PBE-II)</li>
                <li>Lectures 73–90: Testing & Deploy (PBE-III)</li>
              </ul>
            </div>
            <div>
              <h3 className="about-footer__col-title">Deployment & Standards</h3>
              <ul className="about-footer__col-list">
                <li>
                  <a
                    href="https://aryandhingraz.github.io/orbitx/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--color-accent-teal)', textDecoration: 'underline' }}
                  >
                    Live Demo (GitHub Pages) ↗
                  </a>
                </li>
                <li>Netlify SPA Fallback (_redirects / netlify.toml)</li>
                <li>Zero External UI/CSS Frameworks</li>
                <li>Mobile-First 320px to 4K Responsive</li>
              </ul>
            </div>
          </div>

          <div className="about-footer__fineprint">
            <span>ORBITX OBSERVATORY • FINAL PROJECT EVALUATION (PBE-III) SPECIFICATION</span>
            <span>LECTURES 1–90 CUMULATIVE • TESTS & PRODUCTION BUILD VERIFIED</span>
          </div>
        </footer>
      </article>
    </div>
  );
}
