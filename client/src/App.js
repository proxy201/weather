import React, { useState } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import TabNav from './components/TabNav';
import CurrentWeather from './components/CurrentWeather';
import HistoricalWeather from './components/HistoricalWeather';
import MarineWeather from './components/MarineWeather';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorCard from './components/ErrorCard';
import axios from 'axios';

const API_BASE = '/api/weather';

export default function App() {
  const [activeTab, setActiveTab] = useState('current');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (loc, selectedDate) => {
    if (!loc.trim()) return;
    setLoading(true);
    setError(null);
    setData(null);
    try {
      let res;
      if (activeTab === 'current') {
        res = await axios.get(`${API_BASE}/current`, { params: { location: loc } });
      } else if (activeTab === 'historical') {
        if (!selectedDate) { setError('Please select a date.'); setLoading(false); return; }
        res = await axios.get(`${API_BASE}/historical`, { params: { location: loc, date: selectedDate } });
      } else if (activeTab === 'marine') {
        res = await axios.get(`${API_BASE}/marine`, { params: { location: loc } });
      }
      setData(res.data);
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (loc, selectedDate) => {
    setLocation(loc);
    setDate(selectedDate);
    fetchWeather(loc, selectedDate);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setData(null);
    setError(null);
  };

  return (
    <div className="app">
      {/* Animated background blobs */}
      <div className="bg-blob blob-1" />
      <div className="bg-blob blob-2" />
      <div className="bg-blob blob-3" />
      <div className="grain" />

      <div className="container">
        <header className="header">
          <div className="logo">
            <span className="logo-icon">◈</span>
            <span className="logo-text">WeatherVault</span>
          </div>
          <p className="tagline">Atmospheric Intelligence</p>
        </header>

        <TabNav activeTab={activeTab} onTabChange={handleTabChange} />

        <SearchBar
          activeTab={activeTab}
          onSearch={handleSearch}
          showDate={activeTab === 'historical'}
        />

        <div className="results-area">
          {loading && <LoadingSpinner />}
          {error && <ErrorCard message={error} />}
          {!loading && !error && data && (
            <>
              {activeTab === 'current' && <CurrentWeather data={data} />}
              {activeTab === 'historical' && <HistoricalWeather data={data} date={date} />}
              {activeTab === 'marine' && <MarineWeather data={data} />}
            </>
          )}
          {!loading && !error && !data && (
            <div className="empty-state glass-card">
              <div className="empty-icon">
                {activeTab === 'current' && '🌤'}
                {activeTab === 'historical' && '🗓'}
                {activeTab === 'marine' && '🌊'}
              </div>
              <p className="empty-text">
                {activeTab === 'current' && 'Enter a location to see current weather conditions'}
                {activeTab === 'historical' && 'Enter a location and date to explore past weather'}
                {activeTab === 'marine' && 'Enter a coastal location for marine & tide data'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
