const express = require('express');
const router = express.Router();
const { createBooking, getUserBookings, getAllBookings } = require('../controllers/bookingController');

router.post('/', createBooking);
router.get('/user/:userId', getUserBookings);
router.get('/', getAllBookings); // Admin only in real app

module.exports = router;
