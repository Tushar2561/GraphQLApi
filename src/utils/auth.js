'use strict';

const jwt = require('jsonwebtoken');

// Use environment secret or fallback
const SECRET = process.env.JWT_SECRET || 'dev-secret';

/**
 * Generate a JWT token for a user
 * @param {Object} user - The user object
 * @returns {String} token
 */
function generateToken(user) {
  const payload = {
    _id: user._id || user.id,
    email: user.email,
    name: user.name,
    role: user.role || 'customer',
  };

  return jwt.sign(payload, SECRET, { expiresIn: '7d' });
}

/**
 * Verify JWT token and extract user payload
 * Handles tokens that include "Bearer " prefix.
 */
function verifyToken(token) {
  if (!token) return null;

  try {
    const cleanToken = token.startsWith('Bearer ')
      ? token.slice(7)
      : token;

    const decoded = jwt.verify(cleanToken, SECRET);
    return decoded;
  } catch (err) {
    console.error('JWT verification failed:', err.message);
    return null;
  }
}

module.exports = {
  generateToken,
  verifyToken,
};
