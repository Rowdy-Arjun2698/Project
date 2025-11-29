// backend/models/BloodBank.js
const mongoose = require('mongoose');

const bloodBankSchema = new mongoose.Schema({
  firebaseUid: { type: String, required: true },
  organizationName: { type: String, required: true },
  registrationNumber: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  googleLocation: { type: String },
  latitude: { type: Number },
  longitude: { type: Number }
}, { timestamps: true });

module.exports = mongoose.model("BloodBank", bloodBankSchema);
