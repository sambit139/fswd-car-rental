const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Car = require('../models/Car');
const { verifyToken, requireAdmin } = require('../middleware/auth');

// CREATE BOOKING
router.post('/', verifyToken, async (req, res) => {
  const { carId, startDate, endDate, totalAmount, totalPrice, pickupLocation } = req.body;
  try {
    // 1. Validate required fields
    if (!carId || !startDate || !endDate) {
      return res.status(400).json({ message: 'carId, startDate and endDate are required' });
    }

    // 2. Check if car exists
    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    // 3. 👇 ADD THIS: Check for overlapping bookings (CRITICAL!)
    const existing = await Booking.findOne({
      car: carId,
      status: { $ne: 'Cancelled' },
      startDate: { $lte: endDate },
      endDate: { $gte: startDate }
    });

    if (existing) {
      return res.status(409).json({ message: 'Car not available for selected dates' });
    }

    // 4. Validate total amount
    const resolvedTotal = Number(totalAmount ?? totalPrice);
    if (!Number.isFinite(resolvedTotal) || resolvedTotal < 0) {
      return res.status(400).json({ message: 'Valid total amount is required' });
    }

    // 5. Create booking
    const booking = await Booking.create({
      user: req.user.id,
      car: carId,
      startDate,
      endDate,
      pickupLocation: pickupLocation || '',
      totalAmount: resolvedTotal
    });

    const populatedBooking = await Booking.findById(booking._id).populate('car');
    return res.status(201).json(populatedBooking);
  } catch (error) {
    console.log('Booking error:', error);
    return res.status(500).json({ message: 'Booking failed' });
  }
});

// GET MY BOOKINGS
router.get('/my', verifyToken, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).populate('car').sort({ createdAt: -1 });
    return res.json(bookings);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch bookings' });
  }
});

// Backward-compatible old path
router.get('/mybookings', verifyToken, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).populate('car').sort({ createdAt: -1 });
    return res.json(bookings);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch bookings' });
  }
});

// GET ALL BOOKINGS (ADMIN)
router.get('/', verifyToken, requireAdmin, async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('car')
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    return res.json(bookings);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch all bookings' });
  }
});

// CANCEL BOOKING
router.put('/:id/cancel', verifyToken, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    const isOwner = String(booking.user) === String(req.user.id);
    const isAdmin = req.user.isAdmin || req.user.role === 'admin';
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Not allowed to cancel this booking' });
    }

    booking.status = 'Cancelled';
    await booking.save();
    const updatedBooking = await Booking.findById(req.params.id).populate('car');
    return res.json(updatedBooking);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to cancel booking' });
  }
});

module.exports = router;
