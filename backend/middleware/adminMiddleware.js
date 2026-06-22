// Admin Authorization Middleware
const db = require('../config/db');

// Check if user is admin
const isAdmin = (req, res, next) => {
  // User must be authenticated first
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Please login to access this resource.'
    });
  }

  // Check if user is admin
  db.get(
    'SELECT * FROM admins WHERE user_id = ?',
    [req.user.id],
    (err, admin) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Error checking admin status.'
        });
      }

      if (!admin) {
        return res.status(403).json({
          success: false,
          message: 'Access denied. Admin privileges required.'
        });
      }

      // Attach admin info to request
      req.admin = admin;
      next();
    }
  );
};

module.exports = {
  isAdmin
};
