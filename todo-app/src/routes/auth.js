const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');

// Register
router.post('/register', authController.registerUser);

// Login
router.post('/login', authController.loginUser);

// Get all users
router.get('/users', authController.getAllUsers);

// Create Admin (yêu cầu admin key)
router.post('/create-admin', authController.createAdmin);

module.exports = router;
