const express = require('express');
const router = express.Router();
const weatherController = require('../controllers/weatherController');

router.get('/current', weatherController.getCurrent);
router.get('/historical', weatherController.getHistorical);
router.get('/marine', weatherController.getMarine);

module.exports = router;
