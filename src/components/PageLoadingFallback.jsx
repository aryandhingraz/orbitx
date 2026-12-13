export function PageLoadingFallback() {
  return (
    <div
      className="page-container"
      role="status"
      aria-live="polite"
      aria-label="Loading station telemetry"
    >
      <div
        className="data-widget-card"
        style={{
          minHeight: '280px',
          justifyContent: 'center',
          alignItems: 'flex-start',
          padding: 'var(--space-xl)',
          borderLeft: '4px solid var(--color-accent-teal)',
          gap: 'var(--space-md)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
          <span
            className="swatch-dot"
            style={{ backgroundColor: 'var(--color-accent-teal)' }}
          ></span>
          <span className="badge-promo" style={{ color: 'var(--color-accent-teal)' }}>
            ORBITX TELEMETRY LINK
          </span>
        </div>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-heading-lg)',
            fontWeight: 700,
            color: 'var(--color-ink)',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        >
          Loading Observatory Station…
        </div>
        <p style={{ fontSize: 'var(--text-caption-md)', color: 'var(--color-mute)' }}>
          Synchronizing route module and instrument layout
        </p>
      </div>
    </div>
  );
}
