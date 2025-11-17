const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public routes
router.post('/register', authController.register);
router.post('/login', authController.login);

// Example protected route (for testing auth)
router.get('/me', protect, (req, res) => {
  res.json({ user: req.user });
});

// Example admin-only route (for future use)
router.get('/admin', protect, authorize('admin'), (req, res) => {
  res.json({ message: 'Admin access granted' });
});

module.exports = router;