const express = require('express');
const router = express.Router();
const { getStats } = require('../controllers/analyticsController');

router.get('/', getStats);

module.exports = router;
