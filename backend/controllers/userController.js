const UserModel = require('../models/User');
const BookingModel = require('../models/Booking');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// User registration
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new UserModel({ name, email, password: hashedPassword });
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Error registering user', error });
    }
};

// User login
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        // Find the user and populate the booking field with booking details if available
        const user = await UserModel.findOne({ email }).populate('booking');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Verify password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Generate a JWT token for user session management
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        // Construct the user response object including booking info if present
        const userResponse = {
            id: user._id,
            name: user.name,
            email: user.email,
            booking: user.booking ? {
                court: user.booking.court,
                date: user.booking.date,
                startTime: user.booking.startTime,
                endTime: user.booking.endTime
            } : null
        };

        if (user.role === 'admin') {
            // Redirect to admin dashboard or return a specific response
            return res.json({ message: 'admin', token, user: userResponse});
        } else {
            // Redirect to user dashboard or return a specific response
            return res.json({ message: 'Success', token, user: userResponse});
        }
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error });
    }
};

// Fetch user's booking information
const getUserBooking = async (req, res) => {
    const { email } = req.query;
    try {
        const user = await UserModel.findOne({ email }).populate('booking');
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json({ booking: user.booking });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching booking', error });
    }
};

// Book a slot
const bookSlot = async (req, res) => {
    const { complex, sport, date, slot, email } = req.body;
    try {
        const user = await UserModel.findOne({ email });
        if (user.booking) return res.status(400).json({ message: 'User already has a booking' });

        const newBooking = new BookingModel({ user: user._id, complex, sport, date, slot });
        await newBooking.save();

        user.booking = newBooking._id;
        await user.save();

        res.status(201).json({ message: 'Booking successful', booking: newBooking });
    } catch (error) {
        res.status(500).json({ message: 'Error booking slot', error });
    }
};

// Cancel a booking
const cancelBooking = async (req, res) => {
    const { email } = req.query;
    try {
        const user = await UserModel.findOne({ email }).populate('booking');
        if (!user || !user.booking) return res.status(400).json({ message: 'No booking to cancel' });

        await BookingModel.findByIdAndDelete(user.booking._id);
        user.booking = null;
        await user.save();

        res.json({ message: 'Booking canceled successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error canceling booking', error });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getUserBooking,
    bookSlot,
    cancelBooking
};
