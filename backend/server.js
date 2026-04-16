const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

//  1. IMPORT THE ROUTES (Make sure filenames match exactly)
const authRoutes = require('./routes/authRoutes');
const carRoutes = require('./routes/carRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();

//  2. MIDDLEWARE
app.use(cors());
app.use(express.json()); // Allows us to parse JSON data

//  3. DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log(' MongoDB Connected'))
  .catch(err => console.log(' DB Error:', err));

//  4. USE THE ROUTES
app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/bookings', bookingRoutes);

//  5. START SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
