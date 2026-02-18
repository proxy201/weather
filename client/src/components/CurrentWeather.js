import React from 'react';

function StatCard({ icon, label, value, unit, extra }) {
  return (
    <div className="stat-card">
      <span className="stat-icon">{icon}</span>
      <div className="stat-label">{label}</div>
      <div className="stat-value">
        {value}
        {unit && <span className="stat-unit">{unit}</span>}
      </div>
      {extra}
    </div>
  );
}

export default function CurrentWeather({ data }) {
  const { request, location, current } = data;

  const uvLevel = (uv) => {
    if (uv <= 2) return 'Low';
    if (uv <= 5) return 'Moderate';
    if (uv <= 7) return 'High';
    if (uv <= 10) return 'Very High';
    return 'Extreme';
  };

  const windDir = current.wind_dir || '—';
  const localTime = location?.localtime || '';

  return (
    <div className="glass-card current-weather" style={{ animation: 'fadeUp 0.5s ease' }}>
      <div className="weather-hero">
        <div>
          <div className="location-name">{location.name}</div>
          <div className="location-sub">
            {location.region && `${location.region}, `}{location.country}
          </div>
          <div className="location-sub" style={{ marginTop: '0.5rem' }}>
            🕐 {localTime} · {current.weather_descriptions?.[0] || ''}
          </div>
        </div>
        <div className="temp-display">
          {current.weather_icons?.[0] && (
            <img
              src={current.weather_icons[0]}
              alt="weather icon"
              className="weather-icon-img"
            />
          )}
          <div className="temp-value">
            {current.temperature}<span className="temp-unit">°C</span>
          </div>
          <div className="weather-desc">
            Feels like {current.feelslike}°C
          </div>
        </div>
      </div>

      <hr className="section-divider" />

      <div className="stats-grid">
        <StatCard icon="💧" label="Humidity" value={current.humidity} unit="%" />
        <StatCard icon="💨" label="Wind Speed" value={current.wind_speed} unit=" km/h" />
        <StatCard icon="🧭" label="Wind Dir" value={windDir} />
        <StatCard icon="👁" label="Visibility" value={current.visibility} unit=" km" />
        <StatCard icon="🌡" label="Pressure" value={current.pressure} unit=" mb" />
        <StatCard
          icon="☀️"
          label={`UV Index · ${uvLevel(current.uv_index)}`}
          value={current.uv_index}
          extra={
            <div className="uv-bar-wrap">
              <div className="uv-bar-bg">
                <div className="uv-bar-fill" style={{ width: `${Math.min((current.uv_index / 11) * 100, 100)}%` }} />
              </div>
            </div>
          }
        />
        <StatCard icon="☁️" label="Cloud Cover" value={current.cloudcover} unit="%" />
        <StatCard icon="🌧" label="Precip" value={current.precip} unit=" mm" />
      </div>
    </div>
  );
}
