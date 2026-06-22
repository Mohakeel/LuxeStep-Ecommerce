// Order Controller
const db = require('../config/db');
const { generateOrderNumber } = require('../utils/helpers');

// Create new order
const createOrder = (req, res) => {
  try {
    const userId = req.user.id;
    const {
      shippingAddress,
      shippingCity,
      shippingPostalCode,
      shippingPhone,
      paymentMethod,
      notes
    } = req.body;

    // Validate required fields
    if (!shippingAddress || !shippingCity || !shippingPhone || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required shipping and payment information.'
      });
    }

    // Get user's cart
    db.get('SELECT * FROM carts WHERE user_id = ?', [userId], (err, cart) => {
      if (err || !cart) {
        return res.status(404).json({
          success: false,
          message: 'Cart not found.'
        });
      }

      // Get cart items with product details
      const query = `
        SELECT 
          ci.*,
          p.name as product_name,
          p.stock_quantity
        FROM cart_items ci
        JOIN products p ON ci.product_id = p.id
        WHERE ci.cart_id = ?
      `;

      db.all(query, [cart.id], (err, cartItems) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Error fetching cart items.'
          });
        }

        if (cartItems.length === 0) {
          return res.status(400).json({
            success: false,
            message: 'Cart is empty.'
          });
        }

        // Check stock availability
        for (const item of cartItems) {
          if (item.stock_quantity < item.quantity) {
            return res.status(400).json({
              success: false,
              message: `Insufficient stock for ${item.product_name}.`
            });
          }
        }

        // Calculate totals
        const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const shippingFee = totalAmount > 5000 ? 0 : 350; // Free shipping over Rs. 5000
        const finalAmount = totalAmount + shippingFee;

        // Generate order number
        const orderNumber = generateOrderNumber();

        // Create order
        db.run(
          `INSERT INTO orders (
            order_number, user_id, total_amount, shipping_fee, final_amount,
            payment_method, shipping_address, shipping_city, shipping_postal_code,
            shipping_phone, notes
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            orderNumber, userId, totalAmount, shippingFee, finalAmount,
            paymentMethod, shippingAddress, shippingCity, shippingPostalCode,
            shippingPhone, notes
          ],
          function(err) {
            if (err) {
              return res.status(500).json({
                success: false,
                message: 'Error creating order.'
              });
            }

            const orderId = this.lastID;

            // Insert order items
            const insertPromises = cartItems.map(item => {
              return new Promise((resolve, reject) => {
                db.run(
                  `INSERT INTO order_items (
                    order_id, product_id, product_name, quantity, size, color, price, subtotal
                  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                  [
                    orderId, item.product_id, item.product_name, item.quantity,
                    item.size, item.color, item.price, item.price * item.quantity
                  ],
                  (err) => {
                    if (err) reject(err);
                    else {
                      // Update product stock
                      db.run(
                        'UPDATE products SET stock_quantity = stock_quantity - ? WHERE id = ?',
                        [item.quantity, item.product_id],
                        (err) => {
                          if (err) reject(err);
                          else resolve();
                        }
                      );
                    }
                  }
                );
              });
            });

            Promise.all(insertPromises)
              .then(() => {
                // Clear cart
                db.run('DELETE FROM cart_items WHERE cart_id = ?', [cart.id], (err) => {
                  if (err) {
                    console.error('Error clearing cart:', err);
                  }

                  // Get created order
                  db.get(
                    'SELECT * FROM orders WHERE id = ?',
                    [orderId],
                    (err, order) => {
                      if (err) {
                        return res.status(500).json({
                          success: false,
                          message: 'Order created but error retrieving data.'
                        });
                      }

                      res.status(201).json({
                        success: true,
                        message: 'Order created successfully!',
                        order
                      });
                    }
                  );
                });
              })
              .catch((err) => {
                return res.status(500).json({
                  success: false,
                  message: 'Error processing order items.'
                });
              });
          }
        );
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

// Get user's orders
const getUserOrders = (req, res) => {
  try {
    const userId = req.user.id;

    db.all(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [userId],
      (err, orders) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Error fetching orders.'
          });
        }

        res.status(200).json({
          success: true,
          count: orders.length,
          orders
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

// Get single order details
const getOrderDetails = (req, res) => {
  try {
    const { orderId } = req.params;
    const userId = req.user.id;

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

        // Get order items
        db.all(
          'SELECT * FROM order_items WHERE order_id = ?',
          [orderId],
          (err, items) => {
            if (err) {
              return res.status(500).json({
                success: false,
                message: 'Error fetching order items.'
              });
            }

            res.status(200).json({
              success: true,
              order: {
                ...order,
                items
              }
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

// Cancel order
const cancelOrder = (req, res) => {
  try {
    const { orderId } = req.params;
    const userId = req.user.id;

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

        // Check if order can be cancelled
        if (order.order_status === 'delivered' || order.order_status === 'cancelled') {
          return res.status(400).json({
            success: false,
            message: 'This order cannot be cancelled.'
          });
        }

        // Update order status
        db.run(
          'UPDATE orders SET order_status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
          ['cancelled', orderId],
          (err) => {
            if (err) {
              return res.status(500).json({
                success: false,
                message: 'Error cancelling order.'
              });
            }

            // Restore product stock
            db.all(
              'SELECT * FROM order_items WHERE order_id = ?',
              [orderId],
              (err, items) => {
                if (!err && items) {
                  items.forEach(item => {
                    db.run(
                      'UPDATE products SET stock_quantity = stock_quantity + ? WHERE id = ?',
                      [item.quantity, item.product_id]
                    );
                  });
                }

                res.status(200).json({
                  success: true,
                  message: 'Order cancelled successfully!'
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
  createOrder,
  getUserOrders,
  getOrderDetails,
  cancelOrder
};
