
const adminControl = require('../controllers/adminControl');
const express = require('express');
const router = express.Router();


router.get('/bookings', adminControl.getAllBookings);
router.delete('/bookings/cancel/:bookingId', adminControl.cancelBooking);
router.put('/bookings/update/:bookingId', adminControl.updateBooking);

module.exports = router;