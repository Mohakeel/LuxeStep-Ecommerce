// Cart Controller
const db = require('../config/db');

// Get user's cart
const getCart = (req, res) => {
  try {
    const userId = req.user.id;

    // Get or create cart
    db.get('SELECT * FROM carts WHERE user_id = ?', [userId], (err, cart) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Error fetching cart.'
        });
      }

      if (!cart) {
        // Create new cart
        db.run('INSERT INTO carts (user_id) VALUES (?)', [userId], function(err) {
          if (err) {
            return res.status(500).json({
              success: false,
              message: 'Error creating cart.'
            });
          }

          return res.status(200).json({
            success: true,
            cart: {
              id: this.lastID,
              items: [],
              total: 0
            }
          });
        });
      } else {
        // Get cart items
        const query = `
          SELECT 
            ci.*,
            p.name as product_name,
            p.slug as product_slug,
            p.price as original_price,
            p.discount_price,
            p.stock_quantity,
            b.name as brand_name,
            (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as image
          FROM cart_items ci
          JOIN products p ON ci.product_id = p.id
          LEFT JOIN brands b ON p.brand_id = b.id
          WHERE ci.cart_id = ?
        `;

        db.all(query, [cart.id], (err, items) => {
          if (err) {
            return res.status(500).json({
              success: false,
              message: 'Error fetching cart items.'
            });
          }

          // Calculate total
          const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

          res.status(200).json({
            success: true,
            cart: {
              id: cart.id,
              items,
              total,
              itemCount: items.length
            }
          });
        });
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error occurred.',
      error: error.message
    });
  }
};

// Add item to cart
const addToCart = (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, quantity = 1, size, color } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: 'Product ID is required.'
      });
    }

    // Check if product exists and get price
    db.get('SELECT * FROM products WHERE id = ? AND is_active = 1', [productId], (err, product) => {
      if (err || !product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found.'
        });
      }

      // Check stock
      if (product.stock_quantity < quantity) {
        return res.status(400).json({
          success: false,
          message: 'Insufficient stock available.'
        });
      }

      const price = product.discount_price || product.price;

      // Get or create cart
      db.get('SELECT * FROM carts WHERE user_id = ?', [userId], (err, cart) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Error accessing cart.'
          });
        }

        const addItemToCart = (cartId) => {
          // Check if item already exists in cart
          db.get(
            'SELECT * FROM cart_items WHERE cart_id = ? AND product_id = ? AND size = ? AND color = ?',
            [cartId, productId, size || '', color || ''],
            (err, existingItem) => {
              if (err) {
                return res.status(500).json({
                  success: false,
                  message: 'Error checking cart items.'
                });
              }

              if (existingItem) {
                // Update quantity
                const newQuantity = existingItem.quantity + quantity;

                db.run(
                  'UPDATE cart_items SET quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
                  [newQuantity, existingItem.id],
                  (err) => {
                    if (err) {
                      return res.status(500).json({
                        success: false,
                        message: 'Error updating cart item.'
                      });
                    }

                    res.status(200).json({
                      success: true,
                      message: 'Cart updated successfully!'
                    });
                  }
                );
              } else {
                // Add new item
                db.run(
                  'INSERT INTO cart_items (cart_id, product_id, quantity, size, color, price) VALUES (?, ?, ?, ?, ?, ?)',
                  [cartId, productId, quantity, size, color, price],
                  (err) => {
                    if (err) {
                      return res.status(500).json({
                        success: false,
                        message: 'Error adding item to cart.'
                      });
                    }

                    res.status(200).json({
                      success: true,
                      message: 'Item added to cart successfully!'
                    });
                  }
                );
              }
            }
          );
        };

        if (!cart) {
          // Create new cart
          db.run('INSERT INTO carts (user_id) VALUES (?)', [userId], function(err) {
            if (err) {
              return res.status(500).json({
                success: false,
                message: 'Error creating cart.'
              });
            }
            addItemToCart(this.lastID);
          });
        } else {
          addItemToCart(cart.id);
        }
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

// Update cart item quantity
const updateCartItem = (req, res) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: 'Valid quantity is required.'
      });
    }

    // Verify item belongs to user
    const query = `
      SELECT ci.*, c.user_id, p.stock_quantity
      FROM cart_items ci
      JOIN carts c ON ci.cart_id = c.id
      JOIN products p ON ci.product_id = p.id
      WHERE ci.id = ?
    `;

    db.get(query, [itemId], (err, item) => {
      if (err || !item) {
        return res.status(404).json({
          success: false,
          message: 'Cart item not found.'
        });
      }

      if (item.user_id !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: 'Unauthorized access.'
        });
      }

      // Check stock
      if (item.stock_quantity < quantity) {
        return res.status(400).json({
          success: false,
          message: 'Insufficient stock available.'
        });
      }

      // Update quantity
      db.run(
        'UPDATE cart_items SET quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [quantity, itemId],
        (err) => {
          if (err) {
            return res.status(500).json({
              success: false,
              message: 'Error updating cart item.'
            });
          }

          res.status(200).json({
            success: true,
            message: 'Cart item updated successfully!'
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

// Remove item from cart
const removeFromCart = (req, res) => {
  try {
    const { itemId } = req.params;

    // Verify item belongs to user
    const query = `
      SELECT ci.*, c.user_id
      FROM cart_items ci
      JOIN carts c ON ci.cart_id = c.id
      WHERE ci.id = ?
    `;

    db.get(query, [itemId], (err, item) => {
      if (err || !item) {
        return res.status(404).json({
          success: false,
          message: 'Cart item not found.'
        });
      }

      if (item.user_id !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: 'Unauthorized access.'
        });
      }

      // Delete item
      db.run('DELETE FROM cart_items WHERE id = ?', [itemId], (err) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Error removing item from cart.'
          });
        }

        res.status(200).json({
          success: true,
          message: 'Item removed from cart successfully!'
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

// Clear cart
const clearCart = (req, res) => {
  try {
    const userId = req.user.id;

    db.get('SELECT * FROM carts WHERE user_id = ?', [userId], (err, cart) => {
      if (err || !cart) {
        return res.status(404).json({
          success: false,
          message: 'Cart not found.'
        });
      }

      db.run('DELETE FROM cart_items WHERE cart_id = ?', [cart.id], (err) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Error clearing cart.'
          });
        }

        res.status(200).json({
          success: true,
          message: 'Cart cleared successfully!'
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

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
};
