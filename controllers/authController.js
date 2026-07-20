/**
 * @fileoverview Authentication controller.
 * Handles user registration, login, and current user retrieval.
 * Uses bcryptjs for password comparison and jsonwebtoken for token generation.
 *
 * @api POST /api/auth/register - Register new user
 * @api POST /api/auth/login - Login existing user
 * @api GET /api/auth/me - Get current user (requires auth)
 */

const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Generates a JWT token for a user.
 * @param {string} id - User's MongoDB ObjectId.
 * @returns {string} Signed JWT token (expires in 30 days).
 */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

/**
 * Registers a new user.
 * @param {Object} req.body - { name, email, password }
 * @returns {Object} User object with JWT token (201).
 * @returns {400} If fields missing or user already exists.
 */
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please provide name, email, and password' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({ name, email, password });
    const token = generateToken(user._id);

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Logs in an existing user.
 * @param {Object} req.body - { email, password }
 * @returns {Object} User object with JWT token.
 * @returns {400} If fields missing.
 * @returns {401} If credentials are invalid.
 */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = generateToken(user._id);

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Returns the currently authenticated user's info.
 * @param {Object} req.user - Attached by auth middleware.
 * @returns {Object} { _id, name, email }
 */
exports.getMe = async (req, res) => {
  res.json({
    _id: req.user._id,
    name: req.user.name,
    email: req.user.email,
  });
};
