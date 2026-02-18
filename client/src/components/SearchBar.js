import React, { useState } from 'react';

export default function SearchBar({ onSearch, showDate, activeTab }) {
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');

  const today = new Date().toISOString().split('T')[0];
  const minDate = '2008-01-01';

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(location, date);
  };

  const placeholder = {
    current: 'Enter city, coordinates, or IP...',
    historical: 'Enter city or location...',
    marine: 'Enter coastal city or coordinates...'
  }[activeTab] || 'Enter location...';

  return (
    <div className="search-wrapper">
      <form className="glass-card search-card" onSubmit={handleSubmit}>
        <div className="search-input-group">
          <span className="search-icon">📍</span>
          <input
            className="search-input"
            type="text"
            placeholder={placeholder}
            value={location}
            onChange={e => setLocation(e.target.value)}
            required
          />
        </div>
        {showDate && (
          <input
            className="date-input"
            type="date"
            value={date}
            min={minDate}
            max={today}
            onChange={e => setDate(e.target.value)}
            required
          />
        )}
        <button className="search-btn" type="submit">
          Search →
        </button>
      </form>
    </div>
  );
}
