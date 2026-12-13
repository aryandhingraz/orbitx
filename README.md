<div align="center">
  <img src="./static/favicon.svg" width="72" height="72" alt="OrbitX orbital mark">
  <h1>OrbitX</h1>
  <p><strong>Your planet, in the loop.</strong></p>
  <p>An interactive Earth observatory for weather, air quality, seismic activity, orbital tracking, and space weather.</p>
  <p>
    <a href="https://orbitx-observatory.netlify.app/"><strong>Open Live Observatory</strong></a>
    &nbsp;·&nbsp;
    <a href="https://github.com/aryandhingraz/orbitx">Browse the Source</a>
  </p>
  <p>
    <a href="https://github.com/aryandhingraz/orbitx/actions/workflows/deploy.yml"><img src="https://github.com/aryandhingraz/orbitx/actions/workflows/deploy.yml/badge.svg" alt="GitHub Pages deployment"></a>
    <a href="https://app.netlify.com/projects/orbitx-observatory/deploys"><img src="https://api.netlify.com/api/v1/badges/ced87440-3403-43a5-8ddc-00e3f3b20556/deploy-status" alt="Netlify deployment status"></a>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react" alt="React 18"></a>
    <a href="https://threejs.org/"><img src="https://img.shields.io/badge/Three.js-WebGL-000000?style=flat-square&logo=threedotjs" alt="Three.js WebGL"></a>
    <a href="https://vitest.dev/"><img src="https://img.shields.io/badge/Vitest-Testing%20Library-6e9f18?style=flat-square&logo=vitest" alt="Vitest"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square" alt="MIT License"></a>
  </p>
</div>

OrbitX turns public planetary data into a hands-on observatory. Explore a custom 3D Earth, compare city conditions, follow recent earthquakes and ISS telemetry, inspect NOAA space-weather readings, and keep a private observation journal in your browser. It is built as a client-side React application with no OrbitX account or application server.

| **10** | **9** | **3D + 2D** | **Continuous** |
|:---:|:---:|:---:|:---:|
| Observatory stations | Public data integrations | Interactive visualizations | Deploys from `main` |

**Project links:** [Live application](https://orbitx-observatory.netlify.app/) · [GitHub repository](https://github.com/aryandhingraz/orbitx) · [GitHub Pages mirror](https://aryandhingraz.github.io/orbitx/)

**Explore:** [Screenshots](#observatory-in-action) · [Features](#core-features) · [How it works](#how-orbitx-works) · [Architecture](#architecture) · [Data sources](#data-sources) · [Setup](#local-setup--commands) · [Deployment](#deployment)

---

## Observatory in Action

| **Planetary overview** · Explore map layers, city markers, and orbit telemetry | **Aurora station** · Inspect the 3D aurora scene and space-weather instruments |
|:---:|:---:|
| ![OrbitX home screen showing the interactive Earth observatory](docs/screenshots/orbitx-home.png) | ![OrbitX space-weather screen showing its 3D aurora visualization](docs/screenshots/orbitx-aurora.png) |

*Screenshots captured from the running OrbitX application.*

---

## Core Features

- **Interactive 3D Earth & Aurora Lighting Engines (`Three.js`)**: Pure DOM WebGL manipulation isolated from React (`src/globe/globeEngine.js` & `src/components/AuroraGlobe3D.jsx`) featuring procedural textures, raycaster clicks, dynamic 3D auroral ovals, and explicit GPU resource disposal on unmount.
- **10 Lazy-Loaded Observatory Stations**: Route-level code splitting via `React.lazy()` and `<Suspense>` with a branded `PageLoadingFallback` and root `ErrorBoundary` recovery surface.
- **Public Telemetry Integrations**: NOAA SWPC, NASA EONET, Open-Meteo (weather, air quality, and geocoding), USGS Earthquakes, WhereTheISS, Sunrise-Sunset, and Open ER Exchange Rates. Requests expose loading, stale, and error states; retry behavior is centralized in `fetchWithRetry.js`.
- **State Architecture (Context API + Redux Toolkit)**: React Context provides settings and selected shell telemetry; Redux Toolkit manages comparison selections and toast notifications. Data hooks are kept close to the stations that use them.
- **Automated Verification & Quality**: Colocated Vitest + React Testing Library test suites covering unit utilities, backoff retries, form validation, protected access gates, ErrorBoundary fallback, 404 routing, and multi-view data consistency.
- **Browser-First Persistence**: Preferences, comparison selections, and journal entries are stored locally in the browser; there is no account service or application backend.

### What the project demonstrates

- **Graphics engineering:** a custom Three.js globe and aurora scene, plus Canvas 2D charts and a map.
- **Frontend architecture:** lazy route modules, nested satellite views, dynamic city URLs, React Context, and Redux Toolkit.
- **Resilient data workflows:** independent API hooks, retry and cancellation handling, refresh policies, unit conversion, and visible stale/error states.
- **Useful product details:** keyboard navigation, adjustable themes and units, optional location access, and browser-based journal backup and restore.

---

## How OrbitX Works

OrbitX is a client-rendered single-page application. The browser downloads the app shell once, then React Router loads each station when it is first opened. Data requests go from the browser to the listed public providers; OrbitX does not proxy them through its own server.

1. **Boot the app shell.** `src/main.jsx` mounts React. `src/App.jsx` composes settings, Redux, routing, navigation, telemetry, offline state, notifications, and the error boundary. Route components are split with `React.lazy` and load through a branded `Suspense` fallback.
2. **Resolve a place.** OrbitX requests browser geolocation when available. Users can instead select a preset city or search through Open-Meteo geocoding. If location is unavailable or declined, the configured default is used.
3. **Fetch and shape provider data.** Focused hooks such as `useWeather`, `useAirQuality`, `useQuakes`, and `useISS` call public endpoints from the browser. They normalize responses for the UI, convert units where needed, and expose loading, error, stale, and last-updated metadata. `fetchWithRetry` retries transient failures twice (three attempts total); abort-aware requests are cancelled during cleanup where supported.
4. **Render an interactive station.** The Home globe and aurora scene use Three.js/WebGL. Most trend charts and the ISS map use Canvas 2D, while React renders controls, labels, and surrounding panels. Map selection can open a city analysis; station links and nested satellite tabs update the URL.
5. **Keep personal choices on the device.** Settings, comparison cities, first-visit state, and journal entries use browser `localStorage`. The journal supports JSON import/export and PNG snapshot downloads. There is no OrbitX account, cloud sync, or application backend.

### Example refresh intervals

The selected refresh mode changes supported feeds. These are the implementation's polling intervals; provider-side update frequency can differ.

| Feed | Live | Balanced | Battery saver |
|---|---:|---:|---:|
| Weather | 5 min | 10 min | 30 min |
| Air quality | 10 min | 15 min | 30 min |
| NOAA space weather | 5 min | 10 min | 30 min |
| Global city snapshots | 10 min | 15 min | 30 min |
| Earthquakes | 5 min | — | — |
| ISS position | 5 sec | — | — |
| NASA natural events | 10 min | — | — |
| Sunrise/sunset | 1 hour | — | — |
| Exchange rates | 30 min | — | — |

World clocks update locally once per second and do not call a server.

### Reading Live and Estimated Values

Provider availability varies. A displayed value may be live, stale, or a local fallback; status and freshness indicators vary by panel, so consult the original provider when precision matters. Some parts are intentionally illustrative: the ISS schedule is generated from a nominal orbital period rather than an orbital pass-prediction service, and the Hubble, Tiangong, and Starlink catalog entries are static references. Alerts use simple thresholds and are not official emergency notifications. OrbitX does not predict earthquakes or replace authoritative space-weather, safety, or orbital sources.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **UI & Routing** | React 18, React Router v6 (dynamic, nested `<Outlet />`, protected & 404 routes) |
| **State Management** | Redux Toolkit (`@reduxjs/toolkit`, `react-redux`), React Context API |
| **3D & Charts** | Three.js (Vanilla WebGL), HTML5 Canvas 2D, SVG telemetry gauges |
| **Styling** | Hand-written CSS3 design tokens (`src/styles/tokens.css`), zero external CSS frameworks |
| **Testing** | Vitest, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom` |
| **Build & Hosting** | Vite 5 (`manualChunks` + route lazy chunks), Netlify SPA redirects, GitHub Actions |

---

## Architecture

```mermaid
flowchart LR
  Browser[Browser] --> Shell[React application shell]
  Shell --> Router[React Router]
  Router --> Stations[Lazy-loaded stations]
  Stations --> Hooks[Data hooks]
  Hooks --> Retry[Retry, polling, and response mapping]
  Retry --> Providers[Public data providers]
  Providers --> Retry
  Retry --> Visuals[Three.js, Canvas 2D, and React UI]
  Shell --> State[Context and Redux Toolkit]
  State --> Local[Browser localStorage]
  GitHub[Push to main] --> Netlify[Netlify production deploy]
  GitHub --> Actions[GitHub Actions build]
  Actions --> Pages[GitHub Pages mirror]
  Netlify --> Browser
  Pages --> Browser
```

Route chunks load on demand. Context exposes preferences and shell telemetry, while Redux Toolkit owns comparison selections and notifications. Individual pages can request a feed at their own cadence. The Three.js engine owns WebGL setup and cleanup; Canvas 2D draws the data charts.

---

## Data Sources

OrbitX requests public endpoints directly from the browser; no API keys or application server are required. Data availability and update cadence depend on each provider.

| Provider | Data used by OrbitX |
|---|---|
| [NOAA Space Weather Prediction Center](https://services.swpc.noaa.gov/) | Planetary K-index, solar wind, and magnetic-field readings |
| [NASA EONET](https://eonet.gsfc.nasa.gov/) | Natural-event feed and event categories |
| [Open-Meteo Weather](https://api.open-meteo.com/) | Current conditions and forecast trends |
| [Open-Meteo Air Quality](https://air-quality-api.open-meteo.com/) | AQI and particulate readings |
| [Open-Meteo Geocoding](https://geocoding-api.open-meteo.com/) | City search and coordinate lookup |
| [USGS Earthquake Hazards Program](https://earthquake.usgs.gov/earthquakes/feed/) | Recent earthquake feed |
| [WhereTheISS.at](https://wheretheiss.at/) | International Space Station position and orbital telemetry |
| [Sunrise-Sunset.org](https://sunrise-sunset.org/api) | Sunrise, sunset, and day-length values |
| [Open ER API](https://open.er-api.com/) | Public exchange-rate reference data |

---

## Privacy Notes

OrbitX has no user accounts or server-side storage. Preferences, compared cities, and journal entries are stored in the current browser's `localStorage` and do not sync across devices. The journal passcode is a client-side screen lock for convenience, not authentication or encryption. Avoid storing sensitive information in the journal.

---

## Observatory Stations

| Station | Route | Capabilities |
|---|---|---|
| **Home** | `/` | Interactive 3D Earth with overview, weather, AQI, seismic, and satellite layers; select a city marker or globe location to explore it. Orbit rings surface additional telemetry. |
| **Explore** | `/explore/:citySlug` | Search or choose a city; inspect seven-day temperature and 24-hour AQI, pressure, humidity, seismic, and lunar views; pin a city for comparison. |
| **Compare** | `/compare` | Compare up to four cities with a five-metric radar view and matching gauge/table presentations. |
| **Satellites** | `/satellites/*` | Nested map, schedule, and info views. ISS position comes from a public feed; the pass schedule and non-ISS catalog entries are illustrative/static. |
| **Alerts** | `/alerts` | Filter threshold-based AQI, seismic, orbital, and weather signals. These are informational heuristics, not emergency alerts. |
| **Aurora & Space** | `/aurora` · `/space-weather` | NOAA K-index and solar-wind data alongside a Three.js aurora scene and space-weather history views. |
| **Earth Watch** | `/earth-watch` | NASA natural-event feed, recent USGS earthquakes, tectonic visualization, category filters, and event precautions. |
| **Journal** | `/journal` | Add tagged notes with a telemetry snapshot; keep entries locally and export/import JSON or download a PNG snapshot. |
| **Settings** | `/settings` | Set units, refresh cadence, theme, optional audio, and the journal's convenience passcode gate. |
| **About** | `/about` | Architecture documentation, PBE-III evaluation rubric mapping, station guide, & API attributions |

---

## Local Setup & Commands

```bash
# 1. Install the locked dependency set
npm ci

# 2. Start local development server (http://localhost:5173)
npm run dev

# 3. Run unit, component, validation & regression tests
npm run test

# 4. Build production bundle into dist/
npm run build

# 5. Preview the production bundle locally (http://localhost:4173)
npm run preview
```

---

## Repository Structure

```text
.github/workflows/      # GitHub Pages deployment workflow
docs/screenshots/       # Product screenshots used in this README
static/                 # Static files copied to the production site
├── _redirects          # Netlify SPA fallback rule (/* /index.html 200)
├── favicon.svg         # Brand orbital SVG icon
└── robots.txt          # Crawler configuration
src/
├── components/         # UI components, Canvas 2D charts, ErrorBoundary, ValidatedField & tests
├── context/            # SettingsContext & TelemetryContext
├── globe/              # Isolated Vanilla Three.js engine & memoized Globe host
├── hooks/              # Custom API polling & browser telemetry hooks
├── pages/              # 10 lazy-loaded routed stations & test suites
├── store/              # Redux Toolkit store, compareCitiesSlice & uiSlice
├── styles/             # Hand-crafted CSS3 tokens, layout & component stylesheets
└── utils/              # Formatting, unit conversion, retries, journal exports, and tests
```

---

## Deployment

### Netlify (Primary)
The production site is [orbitx-observatory.netlify.app](https://orbitx-observatory.netlify.app/). Netlify is connected to this repository and automatically builds and publishes updates from `main` using `npm run build` and `dist`. The Vite `static/` directory copies the `_redirects` rule into the published site so direct navigation and refreshes on nested routes work.

### GitHub Pages (Secondary)
An automated GitHub Actions workflow ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) also publishes a secondary copy at [aryandhingraz.github.io/orbitx](https://aryandhingraz.github.io/orbitx/) on every push to `main`. Netlify is the recommended link for nested routes.

---

## License & Author

Licensed under the [MIT License](LICENSE).  
**Aryan Dhingra** — GitHub: [@aryandhingraz](https://github.com/aryandhingraz)
