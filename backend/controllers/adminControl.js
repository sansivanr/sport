const BookingModel = require('../models/Booking');
const UserModel = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken'); // Adjust the path as necessary

// Controller to get all bookings
const getAllBookings = async (req, res) => {
    try {
        const bookings = await BookingModel.find().populate('user'); // Assuming you have a User reference
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching bookings', error });
    }
};

// Add this route in your router

const cancelBooking = async (req, res) => {
    const { bookingId } = req.params;
    try {
        const booking = await BookingModel.findById(bookingId);
        if (!booking) return res.status(400).json({ message: 'Booking not found' });

        const userId = booking.user; // Assuming `user` field on Booking references the user
        await BookingModel.findByIdAndDelete(bookingId);

        // Clear the booking reference in the User document
        await UserModel.findByIdAndUpdate(userId, { booking: null });

        res.json({ message: 'Booking canceled successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error canceling booking', error });
    }
};
// Add this route in your router



const updateBooking = async (req, res) => {
    const { bookingId } = req.params; // Booking ID to be updated
    const { newTime } = req.body; // Assuming you want to update timing with a new time

    try {
        const updatedBooking = await BookingModel.findByIdAndUpdate(
            bookingId,
            { slot: newTime }, // Update the necessary fields
            { new: true }
        );

        if (!updatedBooking) return res.status(400).json({ message: 'Booking not found' });

        res.json({ message: 'Booking updated successfully', booking: updatedBooking });
    } catch (error) {
        res.status(500).json({ message: 'Error updating booking', error });
    }
};

// Add this route in your router



module.exports = {
    getAllBookings,
    cancelBooking,
    updateBooking
};
