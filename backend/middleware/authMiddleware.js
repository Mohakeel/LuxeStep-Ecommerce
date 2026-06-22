// Authentication Middleware
const { verifyToken } = require('../utils/jwt');
const db = require('../config/db');

// Protect routes - verify JWT token
const protect = async (req, res, next) => {
  let token;

  // Check for token in Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Check if token exists
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route. Please login.'
    });
  }

  try {
    // Verify token
    const decoded = verifyToken(token);

    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token. Please login again.'
      });
    }

    // Get user from database
    db.get(
      'SELECT id, name, email, phone, address, city, postal_code, country, profile_image FROM users WHERE id = ?',
      [decoded.id],
      (err, user) => {
        if (err || !user) {
          return res.status(401).json({
            success: false,
            message: 'User not found. Please login again.'
          });
        }

        // Attach user to request object
        req.user = user;
        next();
      }
    );
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route.'
    });
  }
};

// Optional authentication - doesn't fail if no token
const optionalAuth = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next();
  }

  try {
    const decoded = verifyToken(token);
    
    if (decoded) {
      db.get(
        'SELECT id, name, email FROM users WHERE id = ?',
        [decoded.id],
        (err, user) => {
          if (!err && user) {
            req.user = user;
          }
          next();
        }
      );
    } else {
      next();
    }
  } catch (error) {
    next();
  }
};

module.exports = {
  protect,
  optionalAuth
};
