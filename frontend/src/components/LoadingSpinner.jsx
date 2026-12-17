import React from 'react';
import { LoaderCircle } from 'lucide-react';

const LoadingSpinner = ({ compact = false }) => {
  return (
    <div
      className={`xorbit-loading-state ${compact ? 'xorbit-loading-state-compact' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="xorbit-loading-orbit">
        <LoaderCircle aria-hidden="true" />
      </div>
      <p>Loading workspace</p>
      <span>Preparing your coding space</span>
    </div>
  );
};

export default LoadingSpinner;