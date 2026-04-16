const mongoose = require('mongoose');
const carSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  image: { type: String, default: '' },
  pricePerDay: { type: Number, required: true, min: 0 },
  description: { type: String, default: '' },
  type: { type: String, default: 'Sedan' },
  fuelType: { type: String, default: 'Petrol' },
  seats: { type: Number, default: 5, min: 1 },
  transmission: { type: String, default: 'Automatic' },
  mileage: { type: String, default: '' },
  year: { type: Number, default: new Date().getFullYear() },
  available: { type: Boolean, default: true },
  rating: { type: Number, default: 4.5, min: 0, max: 5 }
});
module.exports = mongoose.model('Car', carSchema);
