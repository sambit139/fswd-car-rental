const express = require('express');
const router = express.Router();
const Car = require('../models/Car');
const { verifyToken, requireAdmin } = require('../middleware/auth');

// 👇 GET ALL CARS (This is what your browser needs!)
router.get('/', async (req, res) => {
  try {
    const cars = await Car.find();
    res.json(cars);
  } catch (error) {
    console.log('Error fetching cars:', error);
    res.status(500).json({ error: 'Failed to fetch cars' });
  }
});

// 👇 GET SINGLE CAR BY ID
router.get('/:id', async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ error: 'Car not found' });
    }
    res.json(car);
  } catch (error) {
    console.log('Error fetching car:', error);
    res.status(500).json({ error: 'Failed to fetch car' });
  }
});

// 👇 ADD NEW CAR (POST)
router.post('/', verifyToken, requireAdmin, async (req, res) => {
  try {
    const car = await Car.create(req.body);
    res.status(201).json(car);
  } catch (error) {
    console.log('Error adding car:', error);
    res.status(500).json({ error: 'Failed to add car', details: error.message });
  }
});

// 👇 UPDATE CAR (PUT)
router.put('/:id', verifyToken, requireAdmin, async (req, res) => {
  try {
    const car = await Car.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!car) {
      return res.status(404).json({ error: 'Car not found' });
    }
    return res.json(car);
  } catch (error) {
    console.log('Error updating car:', error);
    return res.status(500).json({ error: 'Failed to update car', details: error.message });
  }
});

// 👇 DELETE CAR (DELETE)
router.delete('/:id', verifyToken, requireAdmin, async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) {
      return res.status(404).json({ error: 'Car not found' });
    }
    return res.json({ message: 'Car deleted successfully' });
  } catch (error) {
    console.log('Error deleting car:', error);
    return res.status(500).json({ error: 'Failed to delete car', details: error.message });
  }
});

// 👇 SEED DATABASE WITH SAMPLE CARS (run once)
router.post('/seed/init', async (req, res) => {
  try {
    await Car.deleteMany({}); // Clear existing cars
    
    const sampleCars = [
      { name: 'BMW 5 Series',    type: 'Luxury',    pricePerDay: 6500, fuelType: 'Petrol',   seats: 5, rating: 4.8, available: true,  image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=640&q=80', description: 'Luxury sedan with premium features' },
      { name: 'Toyota Fortuner', type: 'SUV',       pricePerDay: 4200, fuelType: 'Diesel',   seats: 7, rating: 4.6, available: true,  image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=640&q=80', description: 'Spacious family SUV' },
      { name: 'Hyundai Creta',   type: 'SUV',       pricePerDay: 2800, fuelType: 'Petrol',   seats: 5, rating: 4.5, available: true,  image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=640&q=80', description: 'Compact SUV perfect for city driving' },
      { name: 'Tesla Model 3',   type: 'Electric',  pricePerDay: 5500, fuelType: 'Electric', seats: 5, rating: 4.9, available: true,  image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=640&q=80', description: 'Electric performance car' },
      { name: 'Honda City',      type: 'Sedan',     pricePerDay: 1800, fuelType: 'Petrol',   seats: 5, rating: 4.3, available: true,  image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=640&q=80', description: 'Reliable sedan for daily commute' },
      { name: 'Maruti Swift',    type: 'Hatchback', pricePerDay: 1200, fuelType: 'Petrol',   seats: 5, rating: 4.2, available: false, image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=640&q=80', description: 'Budget-friendly hatchback' },
      { name: 'Kia Seltos',      type: 'SUV',       pricePerDay: 3200, fuelType: 'Diesel',   seats: 5, rating: 4.4, available: true,  image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=640&q=80', description: 'Modern SUV with great style' },
      { name: 'Audi A6',         type: 'Luxury',    pricePerDay: 8000, fuelType: 'Petrol',   seats: 5, rating: 4.7, available: true,  image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=640&q=80', description: 'Premium luxury sedan' },
      { name: 'Tata Nexon EV',   type: 'Electric',  pricePerDay: 2500, fuelType: 'Electric', seats: 5, rating: 4.4, available: true,  image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=640&q=80', description: 'Eco-friendly electric SUV' },
    ];
    
    const inserted = await Car.insertMany(sampleCars);
    res.status(201).json({ message: 'Database seeded successfully', count: inserted.length });
  } catch (error) {
    console.log('Error seeding database:', error);
    res.status(500).json({ error: 'Failed to seed database', details: error.message });
  }
});

module.exports = router;
