// backend/routes/auth.js
const express = require('express');
const router = express.Router();
const path = require("path");

const User = require('../models/User');
const Clinic = require('../models/Clinic');
const BloodBank = require('../models/BloodBank');

router.post('/save-data', async (req, res) => {
  try {
    const { role, uid, formData } = req.body;

    if (!role || !uid || !formData) {
      return res.status(400).json({ success: false, message: "Missing role/uid/formData" });
    }

    if (role === 'user') {
      // map frontend fields to model
      const doc = {
        firebaseUid: uid,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        bloodGroup: formData.bloodGroup,
        latitude: formData.latitude,
        longitude: formData.longitude
      };
      await User.create(doc);
      return res.json({ success: true, message: "User saved" });
    }

    if (role === 'clinic') {
      const doc = {
        firebaseUid: uid,
        clinicName: formData.clinicName,
        doctorName: formData.doctorName,
        email: formData.email,
        specialization: formData.specialization,
        address: formData.address,
        googleLocation: formData.googleLocation,
        latitude: formData.latitude,
        longitude: formData.longitude
      };
      await Clinic.create(doc);
      return res.json({ success: true, message: "Clinic saved" });
    }

    if (role === 'bloodbank') {
      const doc = {
        firebaseUid: uid,
        organizationName: formData.organizationName,
        registrationNumber: formData.registrationNumber,
        email: formData.email,
        phone: formData.phone,
        googleLocation: formData.googleLocation,
        latitude: formData.latitude,
        longitude: formData.longitude
      };
      await BloodBank.create(doc);
      return res.json({ success: true, message: "Blood bank saved" });
    }

    return res.status(400).json({ success: false, message: "Invalid role" });

  } catch (err) {
    console.error("Error saving data:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
});

router.get('/login', async (req, res) => {
  try {
    const uid = req.query.uid;

    if (!uid) return res.status(400).send("UID is required");

    let user = await User.findOne({ firebaseUid: uid });
    if (user)
      return res.sendFile(path.join(__dirname, "../../frontend/user.html"));

    let clinic = await Clinic.findOne({ firebaseUid: uid });
    if (clinic)
      return res.sendFile(path.join(__dirname, "../../frontend/clinic_dashboard.html"));

    let bloodbank = await BloodBank.findOne({ firebaseUid: uid });
    if (bloodbank)
      return res.sendFile(path.join(__dirname, "../../frontend/blood_bank.html"));

    res.status(404).send("User not found");

  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});



module.exports = router;
