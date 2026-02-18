import React from 'react';

export default function MarineWeather({ data }) {
  const { location, marine } = data;

  if (!marine || !marine.length) {
    return (
      <div className="glass-card">
        <p style={{ color: 'var(--text-muted)' }}>No marine data available for this location. Try a coastal location.</p>
      </div>
    );
  }

  const today = marine[0];
  const hourly = today.hourly || [];
  const tides = today.tides?.[0]?.tide_data || [];

  const firstHour = hourly[0] || {};

  const marineStats = [
    { icon: '🌊', label: 'Wave Height', value: firstHour.sigHeight, unit: ' m' },
    { icon: '🔄', label: 'Swell Height', value: firstHour.swellHeight, unit: ' m' },
    { icon: '🌀', label: 'Swell Period', value: firstHour.swellPeriod, unit: ' s' },
    { icon: '🧭', label: 'Swell Dir', value: firstHour.swellDir, unit: '°' },
    { icon: '💨', label: 'Wind Speed', value: firstHour.windspeedKmph, unit: ' km/h' },
    { icon: '🌡', label: 'Water Temp', value: firstHour.waterTemp_C, unit: '°C' },
  ].filter(s => s.value !== undefined && s.value !== '');

  return (
    <div className="glass-card" style={{ animation: 'fadeUp 0.5s ease' }}>
      <div className="marine-hero">
        <div className="marine-icon-wrap">🌊</div>
        <div>
          <div className="marine-title">{location.name}</div>
          <div className="marine-subtitle">{location.region}, {location.country} · Marine & Tide Data</div>
        </div>
      </div>

      <div className="marine-stats">
        {marineStats.map((s, i) => (
          <div key={i} className="wave-stat">
            <span className="stat-icon">{s.icon}</span>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">
              {s.value}<span className="stat-unit">{s.unit}</span>
            </div>
          </div>
        ))}
      </div>

      {tides.length > 0 && (
        <div className="tide-section">
          <hr className="section-divider" />
          <div className="section-title">Tide Schedule</div>
          <div className="tide-grid">
            {tides.map((t, i) => (
              <div key={i} className="tide-card">
                <div className="tide-type">{t.tide_type === 'HIGH' ? '📈 High Tide' : '📉 Low Tide'}</div>
                <div className="tide-time">{t.tide_time}</div>
                <div className="tide-height">{t.tide_height_mt} m</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {hourly.length > 1 && (
        <div className="tide-section">
          <hr className="section-divider" />
          <div className="section-title">Hourly Marine Forecast</div>
          <div className="hourly-grid">
            {hourly.slice(0, 8).map((h, i) => (
              <div key={i} className="hour-card" style={{ borderColor: 'rgba(34,211,238,0.1)' }}>
                <div className="hour-time">{h.time === '0' ? '12:00 AM' : `${h.time.slice(0, -2) || '0'}:00`}</div>
                <div className="hour-temp" style={{ color: 'var(--accent-cyan)', fontSize: '1.1rem' }}>
                  {h.sigHeight}m
                </div>
                <div className="hour-desc">💨 {h.windspeedKmph} km/h</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
