// Payment Routes
const express = require('express');
const router = express.Router();
const {
  initializePayHerePayment,
  payHereNotify,
  payHereReturn,
  payHereCancel,
  processCODPayment
} = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/payment/payhere/initialize
// @desc    Initialize PayHere payment
// @access  Private
router.post('/payhere/initialize', protect, initializePayHerePayment);

// @route   POST /api/payment/payhere/notify
// @desc    PayHere payment notification webhook
// @access  Public (called by PayHere)
router.post('/payhere/notify', payHereNotify);

// @route   GET /api/payment/payhere/return
// @desc    PayHere return URL
// @access  Public
router.get('/payhere/return', payHereReturn);

// @route   GET /api/payment/payhere/cancel
// @desc    PayHere cancel URL
// @access  Public
router.get('/payhere/cancel', payHereCancel);

// @route   POST /api/payment/cod
// @desc    Process Cash on Delivery payment
// @access  Private
router.post('/cod', protect, processCODPayment);

module.exports = router;
