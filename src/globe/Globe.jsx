import { memo, useRef, useEffect, useMemo } from 'react';
import { initGlobeEngine } from './globeEngine.js';
import '../styles/components/globe.css';

// Memoized so Home's 1-second clock tick and unrelated polling updates don't re-render the WebGL host
export const Globe = memo(function Globe({
  activeLayer = 'overview',
  weatherData,
  aqiData,
  quakeData,
  issData,
  citySnapshots,
  onMarkerSelect,
  onGlobeSurfaceSelect,
}) {
  const containerRef = useRef(null);
  const engineRef = useRef(null);

  // Isolate the telemetry slice actually used by the active 3D layer so 5s ISS ticks don't rebuild weather/aqi/overview markers
  const activeLayerData = useMemo(() => {
    if (activeLayer === 'seismic') return { quakeData };
    if (activeLayer === 'satellites') return { issData };
    if (activeLayer === 'aqi' || activeLayer === 'weather') return { citySnapshots };
    return null;
  }, [activeLayer, quakeData, issData, citySnapshots]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    engineRef.current = initGlobeEngine(
      container,
      activeLayer,
      { weatherData, aqiData, quakeData, issData, citySnapshots },
      onMarkerSelect,
      onGlobeSurfaceSelect
    );

    return () => {
      engineRef.current?.dispose();
    };
  }, []); // Mount once

  useEffect(() => {
    if (engineRef.current?.updateLayer) {
      engineRef.current.updateLayer(activeLayer, activeLayerData || {});
    }
  }, [activeLayer, activeLayerData]);

  return (
    <div className="globe-wrapper">
      <div
        ref={containerRef}
        className="globe-container"
        aria-label="3D Interactive Earth Globe"
        role="img"
      />
    </div>
  );
});
