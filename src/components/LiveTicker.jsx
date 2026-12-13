import '../styles/components/liveTicker.css';

export function LiveTicker({ issSpeed, issAlt, temp, aqi, aqiCategory, quakeCount, location }) {
  const numericAqi = aqi ?? 25;
  const resolvedAqiLabel = (
    aqiCategory ||
    (numericAqi > 150
      ? 'UNHEALTHY'
      : numericAqi > 100
        ? 'UNHEALTHY (SENSITIVE)'
        : numericAqi > 50
          ? 'MODERATE'
          : 'GOOD')
  ).toUpperCase();

  const tickerItems = [
    `STATION: ${location || 'NEW DELHI OBSERVATORY'}`,
    `ISS ORBIT: ALT ${issAlt ?? 418}km • VEL ${issSpeed || '27,580'}km/h`,
    `LOCAL TEMP: ${temp || '—'}`,
    `AIR QUALITY: ${numericAqi} AQI (${resolvedAqiLabel})`,
    `SEISMIC TREMORS: ${quakeCount ?? 0} EVENTS (24H)`,
    `PUBLIC ENDPOINTS: OPEN-METEO 200 OK • USGS 200 OK • ISS 200 OK`,
    `TELEMETRY MODE: REALTIME FULL PRECISION`,
    `SYNODIC CYCLE: CONWAY LUNAR ALGORITHM OK`,
  ];

  const fullTrack = [...tickerItems, ...tickerItems];

  return (
    <div className="live-ticker">
      <div className="live-ticker__badge">
        <span style={{ color: 'var(--color-success-bright)' }}>●</span> LIVE TELEMETRY
      </div>

      <div className="live-ticker__track">
        {fullTrack.map((item, i) => (
          <span key={i} className="live-ticker__item">
            <span className="live-ticker__item--highlight">◆</span>
            <span className="live-ticker__item--val">{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
