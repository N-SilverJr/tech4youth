require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../src/models/User');
const connectDB = require('../src/config/db');

connectDB();

const seedUsers = async () => {
  try {
    await User.deleteMany({});

    const users = [
      { email: 'student@example.com', password: 'password123', role: 'student' },
      { email: 'admin@example.com', password: 'password123', role: 'admin' },
      { email: 'mentor@example.com', password: 'password123', role: 'mentor' },
    ];

    await User.insertMany(users);
    console.log('Sample users seeded');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedUsers();