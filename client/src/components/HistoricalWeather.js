import React from 'react';

function formatHour(h) {
  const hour = parseInt(h, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12}:00 ${ampm}`;
}

export default function HistoricalWeather({ data, date }) {
  const { location, historical } = data;

  if (!historical) return <div className="glass-card"><p style={{ color: 'var(--text-muted)' }}>No historical data available.</p></div>;

  const dateKey = Object.keys(historical)[0];
  const dayData = historical[dateKey];
  const hourly = dayData?.hourly || [];

  const avg = dayData?.avgtemp;
  const minTemp = dayData?.mintemp;
  const maxTemp = dayData?.maxtemp;
  const totalPrecip = dayData?.totalsnow ?? dayData?.totalprecip;

  return (
    <div className="glass-card" style={{ animation: 'fadeUp 0.5s ease' }}>
      <div className="hist-header">
        <div>
          <div className="location-name">{location.name}, {location.country}</div>
          <div className="location-sub">Historical Weather Data</div>
        </div>
        <div className="hist-date-badge">📅 {date}</div>
      </div>

      <div className="stats-grid" style={{ marginBottom: '1.5rem' }}>
        {avg !== undefined && (
          <div className="stat-card">
            <span className="stat-icon">🌡</span>
            <div className="stat-label">Avg Temp</div>
            <div className="stat-value">{avg}<span className="stat-unit">°C</span></div>
          </div>
        )}
        {minTemp !== undefined && (
          <div className="stat-card">
            <span className="stat-icon">❄️</span>
            <div className="stat-label">Min Temp</div>
            <div className="stat-value">{minTemp}<span className="stat-unit">°C</span></div>
          </div>
        )}
        {maxTemp !== undefined && (
          <div className="stat-card">
            <span className="stat-icon">🔥</span>
            <div className="stat-label">Max Temp</div>
            <div className="stat-value">{maxTemp}<span className="stat-unit">°C</span></div>
          </div>
        )}
        {totalPrecip !== undefined && (
          <div className="stat-card">
            <span className="stat-icon">🌧</span>
            <div className="stat-label">Precipitation</div>
            <div className="stat-value">{totalPrecip}<span className="stat-unit"> mm</span></div>
          </div>
        )}
      </div>

      {hourly.length > 0 && (
        <>
          <hr className="section-divider" />
          <div className="section-title">Hourly Breakdown</div>
          <div className="hourly-grid">
            {hourly.map((h, i) => (
              <div key={i} className="hour-card">
                <div className="hour-time">{formatHour(h.time)}</div>
                <div className="hour-temp">{h.temperature}°</div>
                <div className="hour-desc">{h.weather_descriptions?.[0] || ''}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                  💧 {h.humidity}% · 💨 {h.wind_speed}km/h
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
