const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');

// Connect to DB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

// Global error handler (basic, can expand)
app.use((err, req, res, next) => {
  res.status(500).json({ message: 'Server error', error: err.message });
});

module.exports = app;