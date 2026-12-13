import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute.jsx';
import { PageLoadingFallback } from './components/PageLoadingFallback.jsx';

// Route-level code splitting so only the active station bundle loads on first paint (Lectures 73-84)
const Home = lazy(() => import('./pages/Home.jsx').then((m) => ({ default: m.Home })));
const Explore = lazy(() => import('./pages/Explore.jsx').then((m) => ({ default: m.Explore })));
const Compare = lazy(() => import('./pages/Compare.jsx').then((m) => ({ default: m.Compare })));
const Satellites = lazy(() =>
  import('./pages/Satellites.jsx').then((m) => ({ default: m.Satellites }))
);
const SatelliteMapTab = lazy(() =>
  import('./pages/Satellites.jsx').then((m) => ({ default: m.SatelliteMapTab }))
);
const SatelliteScheduleTab = lazy(() =>
  import('./pages/Satellites.jsx').then((m) => ({ default: m.SatelliteScheduleTab }))
);
const SatelliteInfoTab = lazy(() =>
  import('./pages/Satellites.jsx').then((m) => ({ default: m.SatelliteInfoTab }))
);
const Alerts = lazy(() => import('./pages/Alerts.jsx').then((m) => ({ default: m.Alerts })));
const SpaceWeather = lazy(() =>
  import('./pages/SpaceWeather.jsx').then((m) => ({ default: m.SpaceWeather }))
);
const EarthWatch = lazy(() =>
  import('./pages/EarthWatch.jsx').then((m) => ({ default: m.EarthWatch }))
);
const Journal = lazy(() => import('./pages/Journal.jsx').then((m) => ({ default: m.Journal })));
const Settings = lazy(() => import('./pages/Settings.jsx').then((m) => ({ default: m.Settings })));
const About = lazy(() => import('./pages/About.jsx').then((m) => ({ default: m.About })));
const NotFound = lazy(() => import('./pages/NotFound.jsx').then((m) => ({ default: m.NotFound })));

const ROUTE_TITLES = [
  { prefix: '/explore', title: 'OrbitX — Environmental Analytics' },
  { prefix: '/compare', title: 'OrbitX — City Comparator' },
  { prefix: '/satellites', title: 'OrbitX — Satellite Tracking Station' },
  { prefix: '/alerts', title: 'OrbitX — Command Center Alerts' },
  { prefix: '/aurora', title: 'OrbitX — 3D Aurora & Space Weather' },
  { prefix: '/space-weather', title: 'OrbitX — Solar & Space Weather' },
  { prefix: '/earth-watch', title: 'OrbitX — Earth Watch & Natural Events' },
  { prefix: '/journal', title: 'OrbitX — Personal Telemetry Journal' },
  { prefix: '/settings', title: 'OrbitX — Instrument Controls' },
  { prefix: '/about', title: 'OrbitX — About & PBE-III Specification' },
];

export function AppRouter() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname === '/') {
      document.title = 'OrbitX — Live Earth Instrument Panel';
      return;
    }
    const matched = ROUTE_TITLES.find((r) => pathname.startsWith(r.prefix));
    document.title = matched ? matched.title : 'OrbitX — 404 Coordinate Unresolved';
  }, [pathname]);

  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Dynamic Route with URL parameter (§2.1 Lectures 37-42) */}
        <Route path="/explore" element={<Explore />} />
        <Route path="/explore/:citySlug" element={<Explore />} />

        <Route path="/compare" element={<Compare />} />

        {/* Nested Routes with <Outlet> layout (§2.2 Lectures 37-42) */}
        <Route path="/satellites" element={<Satellites />}>
          <Route index element={<Navigate to="/satellites/map" replace />} />
          <Route path="map" element={<SatelliteMapTab />} />
          <Route path="schedule" element={<SatelliteScheduleTab />} />
          <Route path="info" element={<SatelliteInfoTab />} />
        </Route>

        <Route path="/alerts" element={<Alerts />} />
        <Route path="/space-weather" element={<SpaceWeather defaultTab="3d-aurora" />} />
        <Route path="/aurora" element={<SpaceWeather defaultTab="3d-aurora" />} />
        <Route path="/earth-watch" element={<EarthWatch />} />

        {/* Protected Route for Journal (§2.3 Lectures 37-42) */}
        <Route
          path="/journal"
          element={
            <ProtectedRoute>
              <Journal />
            </ProtectedRoute>
          }
        />

        <Route path="/settings" element={<Settings />} />
        <Route path="/about" element={<About />} />

        {/* Designed 404 Catch-all Route (§2.4 Lectures 37-42) */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
