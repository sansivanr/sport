
require('dotenv').config();
const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');


const app = express();
app.use(express.json());

app.use(cors({
    origin: 'http://localhost:5173', // Replace with your frontend URL
    methods: ['GET', 'POST', 'DELETE', 'PUT'], // Add other HTTP methods if needed
    credentials: true, // If your frontend needs to send cookies or authorization headers
}));

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/san', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(()=>console.log("Connected"));


// Use routes
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);


const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
