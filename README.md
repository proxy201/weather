# ◈ WeatherVault

A full-stack glassmorphic weather app powered by the Weatherstack API.

## Features
- **Current Weather** — Temperature, humidity, wind, UV index, visibility, pressure, cloud cover
- **Historical Weather** — Past weather by date with hourly breakdown (from 2008 onward)
- **Marine Weather** — Wave height, swell data, water temperature, tide schedule
- Animated glassmorphic UI with floating background blobs

## Project Structure

```
weather-app/
├── client/          # React frontend
│   ├── public/
│   └── src/
│       └── components/
├── server/          # Express backend
│   ├── routes/
│   ├── controllers/
│   └── services/
├── .env             # API keys (you fill this in)
└── package.json     # Root scripts
```

## Setup

### 1. Add your API key
Edit `.env` in the root:
```
WEATHERSTACK_API_KEY=your_key_here
```
Get a free key at [weatherstack.com](https://weatherstack.com/)

> **Note:** Historical and Marine endpoints require a paid Weatherstack plan.

### 2. Install dependencies
```bash
npm install          # installs concurrently
npm run install-all  # installs server + client deps
```

### 3. Run in development
```bash
npm run dev
```
This starts the Express server on `http://localhost:5000` and React on `http://localhost:3000`.

### 4. Build for production
```bash
npm run build
```
Then serve the `client/build` folder via the Express server or a static host (Vercel, Netlify, etc.).

## API Endpoints

| Method | Endpoint | Params |
|--------|----------|--------|
| GET | `/api/weather/current` | `location` |
| GET | `/api/weather/historical` | `location`, `date` (YYYY-MM-DD) |
| GET | `/api/weather/marine` | `location` |
| GET | `/api/health` | — |
