const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');
const { authenticateToken } = require('../middleware/auth');

// POST /api/users/register
router.post('/register', UserController.register);

// POST /api/users/login
router.post('/login', UserController.login);

// GET /api/users/profile (protected)
router.get('/profile', authenticateToken, UserController.getProfile);

module.exports = router;