import { Component } from 'react';

/**
 * Root Route ErrorBoundary (Lectures 79-84 Best Practices)
 * Catches unexpected runtime errors inside lazy routes or canvas/WebGL subsystems
 * and renders an on-brand recovery surface instead of a blank screen.
 */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('OrbitX station runtime error:', error, info?.componentStack);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  handleReturnHome = () => {
    this.setState({ hasError: false, error: null });
    if (typeof window !== 'undefined') {
      window.location.assign(import.meta.env.BASE_URL || '/');
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="page-container" role="alert" aria-live="assertive">
          <section
            className="data-widget-card"
            style={{
              maxWidth: '580px',
              margin: 'var(--space-xl) auto',
              borderLeft: '4px solid var(--color-sale)',
              gap: 'var(--space-md)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
              <span className="swatch-dot swatch-dot--alert"></span>
              <span
                className="badge-promo"
                style={{ color: 'var(--color-sale)', borderColor: 'var(--color-sale)' }}
              >
                STATION TELEMETRY INTERRUPTED
              </span>
            </div>

            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-heading-lg)',
                color: 'var(--color-ink)',
                textTransform: 'uppercase',
              }}
            >
              Something Went Wrong
            </h1>

            <p
              style={{
                fontSize: 'var(--text-caption-md)',
                color: 'var(--color-mute)',
                lineHeight: 1.6,
              }}
            >
              This observatory station encountered an unexpected display error. Your saved journal
              logs, settings, and compared cities remain intact.
            </p>

            {this.state.error?.message && (
              <div
                style={{
                  background: 'var(--color-canvas)',
                  border: '1px solid var(--color-hairline-soft)',
                  padding: 'var(--space-sm) var(--space-md)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-caption-sm)',
                  color: 'var(--color-mute)',
                }}
              >
                Diagnostic: {this.state.error.message}
              </div>
            )}

            <div
              style={{
                display: 'flex',
                gap: 'var(--space-sm)',
                flexWrap: 'wrap',
                marginTop: 'var(--space-xs)',
              }}
            >
              <button type="button" className="btn-primary" onClick={this.handleRetry}>
                Retry Station
              </button>
              <button type="button" className="btn-secondary" onClick={this.handleReturnHome}>
                Return to Home
              </button>
            </div>
          </section>
        </div>
      );
    }

    return this.props.children;
  }
}
