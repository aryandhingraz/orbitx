# OrbitX | Earth Observatory Dashboard

[![Deploy OrbitX](https://github.com/aryandhingraz/orbitx/actions/workflows/deploy.yml/badge.svg)](https://github.com/aryandhingraz/orbitx/actions/workflows/deploy.yml)
[![Netlify Status](https://api.netlify.com/api/v1/badges/ced87440-3403-43a5-8ddc-00e3f3b20556/deploy-status)](https://app.netlify.com/projects/orbitx-observatory/deploys)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Netlify-0f766e?style=flat-square&logo=netlify)](https://orbitx-observatory.netlify.app/)
[![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react)](https://react.dev/)
[![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-2.0-764abc?style=flat-square&logo=redux)](https://redux-toolkit.js.org/)
[![Vitest](https://img.shields.io/badge/Vitest-Testing%20Library-6e9f18?style=flat-square&logo=vitest)](https://vitest.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?style=flat-square&logo=threedotjs)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)

**OrbitX** is a browser-based Earth observatory that brings environmental, seismic, orbital, and space-weather data into one interactive dashboard. Its 10 stations combine a Three.js globe, city-level weather and air-quality charts, four-city comparisons, ISS tracking, NOAA space-weather telemetry, NASA natural-event feeds, and a locally stored observation journal.

**Live application:** [orbitx-observatory.netlify.app](https://orbitx-observatory.netlify.app/) · **Source code:** [github.com/aryandhingraz/orbitx](https://github.com/aryandhingraz/orbitx)

---

## Visual Overview

| Home Observatory Desk (3D Globe & Orbit Rings) | 3D Aurora & Space Weather Visualizer |
| :---: | :---: |
| ![OrbitX Home Observatory Desk](docs/screenshots/orbitx-home.png) | ![OrbitX 3D Aurora Station](docs/screenshots/orbitx-aurora.png) |

---

## Core Features

- **Interactive 3D Earth & Aurora Lighting Engines (`Three.js`)**: Pure DOM WebGL manipulation isolated from React (`src/globe/globeEngine.js` & `src/components/AuroraGlobe3D.jsx`) featuring procedural textures, raycaster clicks, dynamic 3D auroral ovals, and explicit GPU resource disposal on unmount.
- **10 Lazy-Loaded Observatory Stations**: Route-level code splitting via `React.lazy()` and `<Suspense>` with a branded `PageLoadingFallback` and root `ErrorBoundary` recovery surface.
- **9 Keyless Public Telemetry Feeds**: Unified loading, empty, stale, and exponential-backoff error retry states (`fetchWithRetry.js`) powered by NOAA SWPC, NASA EONET V3, Open-Meteo (Weather, AQI, Geocoding), USGS Earthquakes, WhereTheISS, Sunrise-Sunset, and Open ER Exchange Rates.
- **State Architecture (Context API + Redux Toolkit)**: Shell preferences and shared feeds (`SettingsContext`, `TelemetryContext`) prevent duplicate network fetches, paired with Redux slices (`compareCitiesSlice`, `uiSlice`) for cross-station persistence and global toast alerts.
- **Automated Verification & Quality**: Colocated Vitest + React Testing Library test suites covering unit utilities, backoff retries, form validation, protected access gates, ErrorBoundary fallback, 404 routing, and multi-view data consistency.
- **Browser-First Persistence**: Preferences, comparison selections, and journal entries are stored locally in the browser; there is no account service or application backend.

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

Route chunks load on demand. Context shares shell preferences and telemetry, while Redux Toolkit owns comparison and notification state. The Three.js engine manages the globe's WebGL lifecycle; Canvas 2D renders the data charts.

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
| **Satellites** | `/satellites/*` | Nested routes (`map`, `schedule`, `info`) with 5-second ISS telemetry & equirectangular map |
| **Alerts** | `/alerts` | Aggregated anomaly feed synced to NavRail badge count across seismic, AQI, orbital & climate events |
| **Aurora & Space** | `/aurora` | 3D Northern/Southern Lights globe with Kp storm simulator, 24h K-index bar scrubber, & IMF Bz |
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
