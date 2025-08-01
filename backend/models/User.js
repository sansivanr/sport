const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    unique: true,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  booking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking', // Reference to Booking schema
    default: null   // Default is null if no booking exists
  }, 
  role: {
        type: String,
        enum: ['user', 'admin'], // Allowed values for role
        default: 'user'          // Default role is 'user'
    }
});

const User = mongoose.model('User', userSchema);
module.exports = User;
