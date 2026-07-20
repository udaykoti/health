/**
 * @fileoverview Authentication routes.
 *
 * @route POST /api/auth/register
 * @route POST /api/auth/login
 * @route GET  /api/auth/me         (requires auth)
 */

const express = require('express');
const router = express.Router();
const { register, login, getMe } = require('../controllers/authController');
const { auth } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/me', auth, getMe);

module.exports = router;
