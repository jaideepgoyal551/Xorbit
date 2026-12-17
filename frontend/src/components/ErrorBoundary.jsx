import React from 'react';
import { AlertTriangle, ArrowLeft, RefreshCw } from 'lucide-react';
import { motion as Motion } from 'framer-motion';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error: error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('React ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Motion.main
          className="app-error-boundary"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          <div className="app-error-card">
            <div className="app-error-icon"><AlertTriangle aria-hidden="true" /></div>
            <span className="app-error-eyebrow">WORKSPACE RECOVERY</span>
            <h1>This page couldn't load</h1>
            <p>{this.state.error?.message || 'Something interrupted this screen. Try refreshing, or return to your dashboard.'}</p>
            <div className="app-error-actions">
              <button type="button" onClick={() => window.location.reload()}>
                <RefreshCw aria-hidden="true" /> Refresh page
              </button>
              <a href="/dashboard"><ArrowLeft aria-hidden="true" /> Back to dashboard</a>
            </div>
            <details>
              <summary>Error details</summary>
              <pre>{this.state.error?.stack || this.state.error?.toString()}</pre>
            </details>
          </div>
        </Motion.main>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;