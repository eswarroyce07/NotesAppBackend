const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  logoutUser,
  verifyUser
} = require('../controllers/userController');

// @route   POST /api/auth/register
// @desc    Register user
router.post('/register', registerUser);

// @route   POST /api/auth/login
// @desc    Login user
router.post('/login', loginUser);

// @route   POST /api/auth/logout
// @desc    Logout user
router.post('/logout', logoutUser);

// @route   POST /api/auth/verify
// @desc    Verify user session
router.post('/verify', verifyUser);

module.exports = router;