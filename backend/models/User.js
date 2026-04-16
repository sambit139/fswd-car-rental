const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  isAdmin: { type: Boolean, default: false }
}, { timestamps: true });  // 👈 Added timestamps here


userSchema.index({ isAdmin: 1 });

module.exports = mongoose.model('User', userSchema);
