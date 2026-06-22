// Payment Controller - PayHere Integration
const crypto = require('crypto');
const db = require('../config/db');

// Generate PayHere payment hash
const generatePayHereHash = (merchantId, orderId, amount, currency) => {
  const merchantSecret = process.env.PAYHERE_MERCHANT_SECRET;
  const hashedSecret = crypto.createHash('md5').update(merchantSecret).digest('hex').toUpperCase();
  const amountFormatted = parseFloat(amount).toFixed(2);
  
  const hash = crypto
    .createHash('md5')
    .update(merchantId + orderId + amountFormatted + currency + hashedSecret)
    .digest('hex')
    .toUpperCase();
  
  return hash;
};

// Initialize PayHere payment
const initializePayHerePayment = (req, res) => {
  try {
    const { orderId } = req.body;
    const userId = req.user.id;

    // Get order details
    db.get(
      'SELECT * FROM orders WHERE id = ? AND user_id = ?',
      [orderId, userId],
      (err, order) => {
        if (err || !order) {
          return res.status(404).json({
            success: false,
            message: 'Order not found.'
          });
        }

        if (order.payment_status === 'completed') {
          return res.status(400).json({
            success: false,
            message: 'Payment already completed for this order.'
          });
        }

        // Get user details
        db.get(
          'SELECT * FROM users WHERE id = ?',
          [userId],
          (err, user) => {
            if (err || !user) {
              return res.status(404).json({
                success: false,
                message: 'User not found.'
              });
            }

            const merchantId = process.env.PAYHERE_MERCHANT_ID;
            const orderNumber = order.order_number;
            const amount = order.final_amount;
            const currency = 'LKR';

            // Generate hash
            const hash = generatePayHereHash(merchantId, orderNumber, amount, currency);

            // Prepare PayHere payment data
            const paymentData = {
              merchant_id: merchantId,
              return_url: process.env.PAYHERE_RETURN_URL,
              cancel_url: process.env.PAYHERE_CANCEL_URL,
              notify_url: process.env.PAYHERE_NOTIFY_URL,
              order_id: orderNumber,
              items: 'LuxeStep Order',
              currency: currency,
              amount: amount.toFixed(2),
              first_name: user.name.split(' ')[0],
              last_name: user.name.split(' ').slice(1).join(' ') || user.name.split(' ')[0],
              email: user.email,
              phone: order.shipping_phone,
              address: order.shipping_address,
              city: order.shipping_city,
              country: 'Sri Lanka',
              hash: hash
            };

            res.status(200).json({
              success: true,
              paymentData,
              sandboxMode: process.env.NODE_ENV !== 'production'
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

// PayHere payment notification (webhook)
const payHereNotify = (req, res) => {
  try {
    const {
      merchant_id,
      order_id,
      payhere_amount,
      payhere_currency,
      status_code,
      md5sig,
      payment_id
    } = req.body;

    // Verify hash
    const merchantSecret = process.env.PAYHERE_MERCHANT_SECRET;
    const hashedSecret = crypto.createHash('md5').update(merchantSecret).digest('hex').toUpperCase();
    
    const localHash = crypto
      .createHash('md5')
      .update(merchant_id + order_id + payhere_amount + payhere_currency + status_code + hashedSecret)
      .digest('hex')
      .toUpperCase();

    if (localHash !== md5sig) {
      return res.status(400).send('Invalid hash');
    }

    // Get order by order number
    db.get(
      'SELECT * FROM orders WHERE order_number = ?',
      [order_id],
      (err, order) => {
        if (err || !order) {
          return res.status(404).send('Order not found');
        }

        let paymentStatus = 'pending';
        let orderStatus = order.order_status;

        // Status code 2 means success
        if (status_code === '2') {
          paymentStatus = 'completed';
          orderStatus = 'processing';
        } else if (status_code === '-1' || status_code === '-2' || status_code === '-3') {
          paymentStatus = 'failed';
        }

        // Update order
        db.run(
          'UPDATE orders SET payment_status = ?, order_status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
          [paymentStatus, orderStatus, order.id],
          (err) => {
            if (err) {
              console.error('Error updating order:', err);
              return res.status(500).send('Error updating order');
            }

            // Create payment record
            db.run(
              'INSERT INTO payments (order_id, payment_method, transaction_id, amount, status, payment_data) VALUES (?, ?, ?, ?, ?, ?)',
              [order.id, 'payhere', payment_id, payhere_amount, paymentStatus, JSON.stringify(req.body)],
              (err) => {
                if (err) {
                  console.error('Error creating payment record:', err);
                }

                res.status(200).send('OK');
              }
            );
          }
        );
      }
    );
  } catch (error) {
    console.error('PayHere notify error:', error);
    res.status(500).send('Server error');
  }
};

// PayHere return URL handler
const payHereReturn = (req, res) => {
  const { order_id } = req.query;
  
  // Redirect to frontend order success page
  res.redirect(`${process.env.FRONTEND_URL}/order-success?order=${order_id}`);
};

// PayHere cancel URL handler
const payHereCancel = (req, res) => {
  const { order_id } = req.query;
  
  // Redirect to frontend order cancel page
  res.redirect(`${process.env.FRONTEND_URL}/checkout?cancelled=true&order=${order_id}`);
};

// Process Cash on Delivery payment
const processCODPayment = (req, res) => {
  try {
    const { orderId } = req.body;
    const userId = req.user.id;

    // Get order
    db.get(
      'SELECT * FROM orders WHERE id = ? AND user_id = ?',
      [orderId, userId],
      (err, order) => {
        if (err || !order) {
          return res.status(404).json({
            success: false,
            message: 'Order not found.'
          });
        }

        if (order.payment_method !== 'cod') {
          return res.status(400).json({
            success: false,
            message: 'This order is not set for Cash on Delivery.'
          });
        }

        // Update order status
        db.run(
          'UPDATE orders SET order_status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
          ['processing', orderId],
          (err) => {
            if (err) {
              return res.status(500).json({
                success: false,
                message: 'Error processing order.'
              });
            }

            // Create payment record
            db.run(
              'INSERT INTO payments (order_id, payment_method, amount, status) VALUES (?, ?, ?, ?)',
              [orderId, 'cod', order.final_amount, 'pending'],
              (err) => {
                if (err) {
                  console.error('Error creating payment record:', err);
                }

                res.status(200).json({
                  success: true,
                  message: 'Order confirmed! Payment will be collected on delivery.'
                });
              }
            );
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

module.exports = {
  initializePayHerePayment,
  payHereNotify,
  payHereReturn,
  payHereCancel,
  processCODPayment
};
