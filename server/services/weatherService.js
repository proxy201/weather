const axios = require('axios');

const BASE_URL = 'http://api.weatherstack.com';

const getApiKey = () => {
  const key = process.env.WEATHERSTACK_API_KEY;
  if (!key) throw new Error('WEATHERSTACK_API_KEY is not set in .env');
  return key;
};

const weatherService = {
  async getCurrent(location) {
    const { data } = await axios.get(`${BASE_URL}/current`, {
      params: { access_key: getApiKey(), query: location, units: 'm' }
    });
    if (data.error) throw new Error(data.error.info);
    return data;
  },

  async getHistorical(location, date) {
    // date format: YYYY-MM-DD
    const { data } = await axios.get(`${BASE_URL}/historical`, {
      params: {
        access_key: getApiKey(),
        query: location,
        historical_date: date,
        hourly: 1,
        interval: 3,
        units: 'm'
      }
    });
    if (data.error) throw new Error(data.error.info);
    return data;
  },

  async getMarine(location) {
    const { data } = await axios.get(`${BASE_URL}/marine`, {
      params: { access_key: getApiKey(), query: location, units: 'm', tide: 'yes' }
    });
    if (data.error) throw new Error(data.error.info);
    return data;
  }
};

module.exports = weatherService;
