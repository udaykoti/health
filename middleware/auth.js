/**
 * @fileoverview JWT authentication middleware.
 * Validates Bearer token from Authorization header.
 * Attaches authenticated user object to req.user.
 * Use on any route that requires authentication.
 *
 * @example
 * const { auth } = require('../middleware/auth');
 * router.get('/protected', auth, handler);
 */

const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Express middleware that verifies JWT token and attaches user to request.
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 * @param {Function} next - Express next function.
 * @returns {401} If token is missing, invalid, or user not found.
 */
const auth = async (req, res, next) => {
  try {
    const header = req.header('Authorization');
    if (!header || !header.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    const token = header.replace('Bearer ', '');
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(401).json({ message: 'Token is not valid' });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

module.exports = { auth };
