import React from 'react';

export default function ErrorCard({ message }) {
  return (
    <div className="glass-card error-card">
      <span className="error-icon">⚠️</span>
      <p className="error-msg">{message}</p>
    </div>
  );
}
