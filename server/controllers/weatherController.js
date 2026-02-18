const weatherService = require('../services/weatherService');

const weatherController = {
  async getCurrent(req, res) {
    try {
      const { location } = req.query;
      if (!location) return res.status(400).json({ error: 'Location is required' });
      const data = await weatherService.getCurrent(location);
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getHistorical(req, res) {
    try {
      const { location, date } = req.query;
      if (!location) return res.status(400).json({ error: 'Location is required' });
      if (!date) return res.status(400).json({ error: 'Date is required (YYYY-MM-DD)' });
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dateRegex.test(date)) return res.status(400).json({ error: 'Date must be in YYYY-MM-DD format' });
      const data = await weatherService.getHistorical(location, date);
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getMarine(req, res) {
    try {
      const { location } = req.query;
      if (!location) return res.status(400).json({ error: 'Location is required' });
      const data = await weatherService.getMarine(location);
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};

module.exports = weatherController;
