import React from 'react';
import './LoadingDots.css';

function LoadingDots() {
  return (
    <div className="loading-row">
      <div className="loading-avatar">✦</div>
      <div className="loading-bubble">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
      </div>
    </div>
  );
}

export default LoadingDots;
