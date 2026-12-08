const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Doctor = require('../models/Doctor');

dotenv.config();

const sampleDoctors = [
  {
    name: 'Dr. Aarav Mehta',
    specialization: 'Cardiology',
    consultationFee: 500,
    isAvailable: true,
  },
  {
    name: 'Dr. Priya Patel',
    specialization: 'Dermatology',
    consultationFee: 400,
    isAvailable: true,
  },
  {
    name: 'Dr. Rohan Shah',
    specialization: 'Orthopedics',
    consultationFee: 600,
    isAvailable: true,
  },
  {
    name: 'Dr. Neha Desai',
    specialization: 'Pediatrics',
    consultationFee: 350,
    isAvailable: false,
  },
];

const seedDoctors = async () => {
  try {
    await connectDB();

    const existingCount = await Doctor.countDocuments();
    if (existingCount === 0) {
      await Doctor.insertMany(sampleDoctors);
      console.log('Seeded 4 doctors (including 1 unavailable doctor).');
    } else {
      console.log(`Doctors collection already has ${existingCount} document(s). Skipping insert.`);
    }
  } catch (error) {
    console.error('Error seeding doctors:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedDoctors();
