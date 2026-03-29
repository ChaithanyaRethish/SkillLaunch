const express = require('express');
const router = express.Router();
const { register, login, getProfile, updateProfile, changePassword, deleteAccount } = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/profile', authenticate, getProfile);
router.put('/profile', authenticate, updateProfile);
router.put('/password', authenticate, changePassword);
router.delete('/profile', authenticate, deleteAccount);

module.exports = router;