<div align="center">
  <img src="./public/favicon.svg" width="72" height="72" alt="OrbitX orbital mark">
  <h1>OrbitX</h1>
  <p><strong>Earth Observatory Dashboard</strong></p>
  <p>One interactive view across Earth's atmosphere, geology, orbit, and space weather.</p>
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

OrbitX is a browser-based Earth observatory that brings environmental, seismic, orbital, and space-weather data into one interactive dashboard. Its 10 stations combine a Three.js globe, city-level weather and air-quality charts, four-city comparisons, ISS tracking, NOAA space-weather telemetry, NASA natural-event feeds, and a locally stored observation journal.

| **10** | **9** | **3D + 2D** | **Continuous** |
|:---:|:---:|:---:|:---:|
| Observatory stations | Public data integrations | Interactive visualizations | Deploys from `main` |

**Project links:** [Live application](https://orbitx-observatory.netlify.app/) · [GitHub repository](https://github.com/aryandhingraz/orbitx) · [GitHub Pages mirror](https://aryandhingraz.github.io/orbitx/)

**Explore:** [Screenshots](#inside-the-observatory) · [Features](#core-features) · [How it works](#how-orbitx-works) · [Architecture](#architecture) · [Data sources](#data-sources) · [Setup](#local-setup--commands) · [Deployment](#deployment)

---

## Inside the Observatory

| **Home Observatory** · 3D globe, data layers, and orbit rings | **Aurora & Space Weather** · 3D visualization and solar telemetry |
| :---: | :---: |
| ![OrbitX Home Observatory Desk](docs/screenshots/orbitx-home.png) | ![OrbitX 3D Aurora Station](docs/screenshots/orbitx-aurora.png) |

---

## Core Features

- **Interactive 3D Earth & Aurora Lighting Engines (`Three.js`)**: Pure DOM WebGL manipulation isolated from React (`src/globe/globeEngine.js` & `src/components/AuroraGlobe3D.jsx`) featuring procedural textures, raycaster clicks, dynamic 3D auroral ovals, and explicit GPU resource disposal on unmount.
- **10 Lazy-Loaded Observatory Stations**: Route-level code splitting via `React.lazy()` and `<Suspense>` with a branded `PageLoadingFallback` and root `ErrorBoundary` recovery surface.
- **Public Telemetry Integrations**: NOAA SWPC, NASA EONET, Open-Meteo (weather, air quality, and geocoding), USGS Earthquakes, WhereTheISS, Sunrise-Sunset, and Open ER Exchange Rates. Requests expose loading, stale, and error states; retry behavior is centralized in `fetchWithRetry.js`.
- **State Architecture (Context API + Redux Toolkit)**: React Context provides settings and selected shell telemetry; Redux Toolkit manages comparison selections and toast notifications. Data hooks are kept close to the stations that use them.
- **Automated Verification & Quality**: Colocated Vitest + React Testing Library test suites covering unit utilities, backoff retries, form validation, protected access gates, ErrorBoundary fallback, 404 routing, and multi-view data consistency.
- **Browser-First Persistence**: Preferences, comparison selections, and journal entries are stored locally in the browser; there is no account service or application backend.

---

## How OrbitX Works

OrbitX is a client-rendered single-page application. The browser downloads the app shell once, then React Router loads each station when it is first opened. Data requests go from the browser to the listed public providers; OrbitX does not proxy them through its own server.

1. **The observatory boots.** `src/main.jsx` mounts the React app. `src/App.jsx` composes the settings provider, Redux store, router, navigation, live ticker, offline banner, toast stack, and error boundary. Browser preferences are read from `localStorage`; if location access is unavailable or declined, the app uses its configured default location.
2. **The station requests its data.** Station pages call focused hooks such as `useWeather`, `useAirQuality`, `useQuakes`, and `useISS`. Hooks request the providers directly, apply unit conversions, and poll at intervals determined by the feed and refresh setting. Requests that support cancellation are aborted when their consumer unmounts. `fetchWithRetry` retries transient failures and reports errors through the app's notification system.
3. **React renders the view.** Routes are split with `React.lazy` and `Suspense`. The Home globe and aurora scene use Three.js/WebGL; most charts and the ISS map draw with Canvas 2D, with React handling controls, labels, and accessible page structure. Selecting a city, map layer, chart view, or station updates the relevant route or component state.
4. **Chosen settings and records stay local.** Settings, comparison cities, and journal entries are written to browser `localStorage`. Journal records can be exported/imported as JSON, and an individual snapshot can be downloaded as a PNG. These records do not follow the user to another browser or device.

### Reading Live and Estimated Values

Provider availability varies. A displayed value may be live, stale, or a local fallback; status and freshness indicators vary by panel, so treat values as a visualization and consult the original provider when precision matters. Some parts of the experience are intentionally illustrative: the ISS schedule is generated from a nominal orbital period rather than a pass-prediction service, and the Hubble, Tiangong, and Starlink catalog entries are static references. Alert thresholds are informational heuristics, not official emergency notifications. OrbitX does not predict earthquakes or replace authoritative space-weather, safety, or orbital sources.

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
  Browser[Browser] --> App[React 18 application shell]
  App --> Routes[React Router lazy-loaded stations]
  Routes --> State[Context API and Redux Toolkit]
  Routes --> Renderers[Three.js globe and Canvas charts]
  State --> Hooks[Telemetry hooks and retry handling]
  Hooks --> Providers[Public data providers]
  App --> Storage[Browser localStorage]
  GitHub[GitHub main branch] --> Netlify[Netlify production build]
  GitHub --> Pages[GitHub Pages mirror]
  Netlify --> Browser
  Pages --> Browser
```

Route chunks load on demand. Context exposes shell preferences and selected telemetry, while Redux Toolkit owns comparison and notification state. Individual pages may request their own telemetry when they need a separate cadence or data set. The Three.js engine manages the globe's WebGL lifecycle; Canvas 2D renders the data charts.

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
| **Home** | `/` | 3D WebGL Earth with 5 data layers, interactive concentric orbit rings, world clocks, & live ticker |
| **Explore** | `/explore/:citySlug` | 7-day temp, 24h AQI, pressure & humidity Canvas charts, debounced geocoding, seismic/lunar charts |
| **Compare** | `/compare` | 4-city matrix with normalized 5-axis radar chart and synchronized Gauge/Table telemetry views |
| **Satellites** | `/satellites/*` | Nested routes (`map`, `schedule`, `info`), ISS position feed, equirectangular map, and clearly illustrative schedule/catalog data |
| **Alerts** | `/alerts` | Informational threshold-based feed across seismic, AQI, orbital & climate signals; not an emergency alert service |
| **Aurora & Space** | `/aurora` | 3D aurora visualization, NOAA space-weather readings, K-index history, and interactive display controls |
| **Earth Watch** | `/earth-watch` | NASA EONET disaster stream with `IntersectionObserver` infinite scroll, tectonic map, & precautions |
| **Journal** | `/journal` | Client-side passcode-protected field ledger (`ProtectedRoute`) with validation, JSON backup & PNG export |
| **Settings** | `/settings` | Measurement units (°C/°F), polling cadence, theme mode, Web Audio toggle, & privacy lock config |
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
docs/screenshots/       # README product screenshots
public/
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
└── utils/              # Formatting, unit conversion, retries, audio, and utility tests
netlify.toml            # Netlify build and SPA redirect rules
```

---

## Deployment

### Netlify (Primary)
The production site is [orbitx-observatory.netlify.app](https://orbitx-observatory.netlify.app/). Netlify is connected to this repository and automatically builds and publishes updates from `main` using `npm run build` and `dist`, as configured in [`netlify.toml`](netlify.toml). The SPA fallback supports direct navigation and refreshes on nested routes.

### GitHub Pages (Secondary)
An automated GitHub Actions workflow ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) also publishes a secondary copy at [aryandhingraz.github.io/orbitx](https://aryandhingraz.github.io/orbitx/) on every push to `main`. Netlify is the recommended link for nested routes.

---

## License & Author

Licensed under the [MIT License](LICENSE).  
**Aryan Dhingra** — GitHub: [@aryandhingraz](https://github.com/aryandhingraz)
