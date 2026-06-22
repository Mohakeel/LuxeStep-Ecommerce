// Product Routes
const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductBySlug,
  getProductById,
  getProductReviews,
  getFeaturedProducts,
  getRelatedProducts,
  getBrands,
  getCategories
} = require('../controllers/productController');

// @route   GET /api/products
// @desc    Get all products with filters
// @access  Public
router.get('/', getProducts);

// @route   GET /api/products/featured
// @desc    Get featured products
// @access  Public
router.get('/featured', getFeaturedProducts);

// @route   GET /api/products/brands
// @desc    Get all brands
// @access  Public
router.get('/brands', getBrands);

// @route   GET /api/products/categories
// @desc    Get all categories
// @access  Public
router.get('/categories', getCategories);

// @route   GET /api/products/id/:id
// @desc    Get single product by ID
// @access  Public
router.get('/id/:id', getProductById);

// @route   GET /api/products/:id/reviews
// @desc    Get product reviews by ID
// @access  Public
router.get('/:id/reviews', getProductReviews);

// @route   GET /api/products/:slug
// @desc    Get single product by slug
// @access  Public
router.get('/:slug', getProductBySlug);

// @route   GET /api/products/:slug/related
// @desc    Get related products
// @access  Public
router.get('/:slug/related', getRelatedProducts);

module.exports = router;
