import React from 'react';

export default function LoadingSpinner() {
  return (
    <div className="spinner-wrap">
      <div className="spinner" />
      <p className="spinner-text">Fetching weather data...</p>
    </div>
  );
}
