// Admin Routes
const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllOrders,
  updateOrderStatus,
  getAllUsers,
  createBrand,
  createCategory
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { isAdmin } = require('../middleware/adminMiddleware');
const { uploadMultiple, uploadSingle } = require('../middleware/uploadMiddleware');

// All admin routes require authentication and admin privileges
router.use(protect, isAdmin);

// Dashboard
// @route   GET /api/admin/dashboard
// @desc    Get dashboard statistics
// @access  Private/Admin
router.get('/dashboard', getDashboardStats);

// Products
// @route   GET /api/admin/products
// @desc    Get all products
// @access  Private/Admin
router.get('/products', getAllProducts);

// @route   POST /api/admin/products
// @desc    Create new product
// @access  Private/Admin
router.post('/products', uploadMultiple, createProduct);

// @route   PUT /api/admin/products/:id
// @desc    Update product
// @access  Private/Admin
router.put('/products/:id', updateProduct);

// @route   DELETE /api/admin/products/:id
// @desc    Delete product
// @access  Private/Admin
router.delete('/products/:id', deleteProduct);

// Orders
// @route   GET /api/admin/orders
// @desc    Get all orders
// @access  Private/Admin
router.get('/orders', getAllOrders);

// @route   PUT /api/admin/orders/:id
// @desc    Update order status
// @access  Private/Admin
router.put('/orders/:id', updateOrderStatus);

// Users
// @route   GET /api/admin/users
// @desc    Get all users
// @access  Private/Admin
router.get('/users', getAllUsers);

// Brands
// @route   POST /api/admin/brands
// @desc    Create new brand
// @access  Private/Admin
router.post('/brands', uploadSingle, createBrand);

// Categories
// @route   POST /api/admin/categories
// @desc    Create new category
// @access  Private/Admin
router.post('/categories', uploadSingle, createCategory);

module.exports = router;
