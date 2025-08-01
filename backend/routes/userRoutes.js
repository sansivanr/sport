const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');

// User routes
router.post('/register', UserController.registerUser);
router.post('/login', UserController.loginUser);
router.get('/bookings', UserController.getUserBooking);
router.post('/book', UserController.bookSlot);
router.delete('/bookings/cancel', UserController.cancelBooking);

module.exports = router;
