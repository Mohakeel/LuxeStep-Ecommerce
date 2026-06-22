// Authentication Controller
const bcrypt = require('bcryptjs');
const db = require('../config/db');
const { generateToken } = require('../utils/jwt');
const { isValidEmail, sanitizeInput, generateToken: generateRandomToken } = require('../utils/helpers');

// Register new user
const register = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and password.'
      });
    }

    // Validate email format
    if (!isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.'
      });
    }

    // Check password length
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.'
      });
    }

    // Check if user already exists
    db.get('SELECT * FROM users WHERE email = ?', [email], async (err, existingUser) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Database error occurred.'
        });
      }

      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'User with this email already exists.'
        });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Insert new user
      db.run(
        'INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)',
        [sanitizeInput(name), email.toLowerCase(), hashedPassword, phone || null],
        function(err) {
          if (err) {
            return res.status(500).json({
              success: false,
              message: 'Error creating user account.'
            });
          }

          // Generate JWT token
          const token = generateToken(this.lastID);

          // Get created user
          db.get('SELECT id, name, email, phone FROM users WHERE id = ?', [this.lastID], (err, user) => {
            if (err) {
              return res.status(500).json({
                success: false,
                message: 'User created but error retrieving data.'
              });
            }

            res.status(201).json({
              success: true,
              message: 'Account created successfully!',
              token,
              user
            });
          });
        }
      );
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error occurred.',
      error: error.message
    });
  }
};

// Login user
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password.'
      });
    }

    // Find user by email
    db.get('SELECT * FROM users WHERE email = ?', [email.toLowerCase()], async (err, user) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Database error occurred.'
        });
      }

      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password.'
        });
      }

      // Check if user registered with Google
      if (!user.password && user.google_id) {
        return res.status(400).json({
          success: false,
          message: 'This account uses Google login. Please sign in with Google.'
        });
      }

      // Verify password
      const isPasswordValid = await bcrypt.compare(password, user.password);

      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password.'
        });
      }

      // Generate JWT token
      const token = generateToken(user.id);

      // Check if user is admin
      db.get('SELECT * FROM admins WHERE user_id = ?', [user.id], (err, admin) => {
        // Return user data without password
        const { password: _, ...userWithoutPassword } = user;
        
        // Add admin status
        userWithoutPassword.isAdmin = !!admin;
        userWithoutPassword.adminRole = admin ? admin.role : null;

        res.status(200).json({
          success: true,
          message: 'Login successful!',
          token,
          user: userWithoutPassword
        });
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error occurred.',
      error: error.message
    });
  }
};

// Get current user profile
const getProfile = (req, res) => {
  try {
    db.get(
      'SELECT id, name, email, phone, address, city, postal_code, country, profile_image, created_at FROM users WHERE id = ?',
      [req.user.id],
      (err, user) => {
        if (err || !user) {
          return res.status(404).json({
            success: false,
            message: 'User not found.'
          });
        }

        // Check if user is admin
        db.get('SELECT * FROM admins WHERE user_id = ?', [user.id], (err, admin) => {
          // Add admin status
          user.isAdmin = !!admin;
          user.adminRole = admin ? admin.role : null;

          res.status(200).json({
            success: true,
            user
          });
        });
      }
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error occurred.',
      error: error.message
    });
  }
};

// Update user profile
const updateProfile = async (req, res) => {
  try {
    const { name, phone, address, city, postal_code, country } = req.body;

    db.run(
      `UPDATE users SET 
        name = COALESCE(?, name),
        phone = COALESCE(?, phone),
        address = COALESCE(?, address),
        city = COALESCE(?, city),
        postal_code = COALESCE(?, postal_code),
        country = COALESCE(?, country),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?`,
      [name, phone, address, city, postal_code, country, req.user.id],
      function(err) {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Error updating profile.'
          });
        }

        // Get updated user
        db.get(
          'SELECT id, name, email, phone, address, city, postal_code, country, profile_image FROM users WHERE id = ?',
          [req.user.id],
          (err, user) => {
            if (err) {
              return res.status(500).json({
                success: false,
                message: 'Profile updated but error retrieving data.'
              });
            }

            res.status(200).json({
              success: true,
              message: 'Profile updated successfully!',
              user
            });
          }
        );
      }
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error occurred.',
      error: error.message
    });
  }
};

// Change password
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Please provide current and new password.'
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters long.'
      });
    }

    // Get user with password
    db.get('SELECT * FROM users WHERE id = ?', [req.user.id], async (err, user) => {
      if (err || !user) {
        return res.status(404).json({
          success: false,
          message: 'User not found.'
        });
      }

      // Verify current password
      const isPasswordValid = await bcrypt.compare(currentPassword, user.password);

      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          message: 'Current password is incorrect.'
        });
      }

      // Hash new password
      const hashedPassword = await bcrypt.hash(newPassword, 10);

      // Update password
      db.run(
        'UPDATE users SET password = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [hashedPassword, req.user.id],
        (err) => {
          if (err) {
            return res.status(500).json({
              success: false,
              message: 'Error updating password.'
            });
          }

          res.status(200).json({
            success: true,
            message: 'Password changed successfully!'
          });
        }
      );
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error occurred.',
      error: error.message
    });
  }
};

// Google OAuth callback
const googleCallback = (req, res) => {
  try {
    // Generate JWT token for the authenticated user
    const token = generateToken(req.user.id);

    // Redirect to frontend with token
    res.redirect(`${process.env.FRONTEND_URL}/auth/google/success?token=${token}`);
  } catch (error) {
    res.redirect(`${process.env.FRONTEND_URL}/login?error=authentication_failed`);
  }
};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
  changePassword,
  googleCallback
};
