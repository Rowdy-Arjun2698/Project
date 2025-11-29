// backend/models/Clinic.js
const mongoose = require('mongoose');

const clinicSchema = new mongoose.Schema({
  firebaseUid: { type: String, required: true },
  clinicName: { type: String, required: true },
  doctorName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  specialization: { type: String, required: true },
  address: { type: String, required: true },
  googleLocation: { type: String },
  latitude: { type: Number },
  longitude: { type: Number }
}, { timestamps: true });

module.exports = mongoose.model("Clinic", clinicSchema);
