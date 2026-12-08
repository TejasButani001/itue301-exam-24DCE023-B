const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Doctor = require('../models/Doctor');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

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

    let insertedCount = 0;
    for (const doc of sampleDoctors) {
      const exists = await Doctor.findOne({
        name: doc.name,
        specialization: doc.specialization,
      });
      if (!exists) {
        await Doctor.create(doc);
        insertedCount += 1;
      }
    }

    const totalCount = await Doctor.countDocuments();
    if (insertedCount > 0) {
      console.log(`Seeded ${insertedCount} doctor(s) (total: ${totalCount}).`);
    } else {
      console.log(`Doctors collection already seeded (${totalCount} document(s)). Skipping duplicates.`);
    }
  } catch (error) {
    console.error('Error seeding doctors:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedDoctors();
