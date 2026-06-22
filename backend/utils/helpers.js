// Helper Utility Functions
const crypto = require('crypto');

// Generate unique slug from text
const generateSlug = (text) => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-')
    .trim();
};

// Generate unique order number
const generateOrderNumber = () => {
  const timestamp = Date.now().toString();
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `LS${timestamp.slice(-8)}${random}`;
};

// Generate random token
const generateToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

// Calculate discount percentage
const calculateDiscountPercentage = (originalPrice, discountPrice) => {
  if (!discountPrice || discountPrice >= originalPrice) return 0;
  return Math.round(((originalPrice - discountPrice) / originalPrice) * 100);
};

// Format currency (LKR)
const formatCurrency = (amount) => {
  return `Rs. ${parseFloat(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}`;
};

// Validate email format
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Sanitize user input
const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  return input.trim().replace(/[<>]/g, '');
};

// Paginate results
const paginate = (page = 1, limit = 12) => {
  const offset = (page - 1) * limit;
  return { limit, offset };
};

module.exports = {
  generateSlug,
  generateOrderNumber,
  generateToken,
  calculateDiscountPercentage,
  formatCurrency,
  isValidEmail,
  sanitizeInput,
  paginate
};
