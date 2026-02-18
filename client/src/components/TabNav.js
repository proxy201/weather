import React from 'react';

const tabs = [
  { id: 'current', label: 'Current', icon: '🌤' },
  { id: 'historical', label: 'Historical', icon: '🗓' },
  { id: 'marine', label: 'Marine', icon: '🌊' }
];

export default function TabNav({ activeTab, onTabChange }) {
  return (
    <nav className="tab-nav">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => onTabChange(tab.id)}
        >
          <span className="tab-icon">{tab.icon}</span>
          <span className="tab-label">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}
