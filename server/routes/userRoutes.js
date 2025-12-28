const express = require('express');
const router = express.Router();
const { getAllUsers } = require('../controllers/userController');

// Admin routes
router.get('/', getAllUsers);

module.exports = router;
