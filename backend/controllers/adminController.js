// Admin Controller
const db = require('../config/db');
const { generateSlug, calculateDiscountPercentage } = require('../utils/helpers');
const path = require('path');
const fs = require('fs');

// Get dashboard statistics
const getDashboardStats = (req, res) => {
  try {
    const stats = {};

    // Get total revenue
    db.get(
      "SELECT SUM(final_amount) as total_revenue FROM orders WHERE payment_status = 'completed'",
      [],
      (err, result) => {
        if (err) {
          return res.status(500).json({ success: false, message: 'Error fetching revenue' });
        }
        stats.totalRevenue = result.total_revenue || 0;

        // Get total orders
        db.get('SELECT COUNT(*) as total_orders FROM orders', [], (err, result) => {
          if (err) {
            return res.status(500).json({ success: false, message: 'Error fetching orders' });
          }
          stats.totalOrders = result.total_orders || 0;

          // Get total users
          db.get('SELECT COUNT(*) as total_users FROM users', [], (err, result) => {
            if (err) {
              return res.status(500).json({ success: false, message: 'Error fetching users' });
            }
            stats.totalUsers = result.total_users || 0;

            // Get total products
            db.get('SELECT COUNT(*) as total_products FROM products', [], (err, result) => {
              if (err) {
                return res.status(500).json({ success: false, message: 'Error fetching products' });
              }
              stats.totalProducts = result.total_products || 0;

              // Get pending orders
              db.get(
                "SELECT COUNT(*) as pending_orders FROM orders WHERE order_status = 'pending'",
                [],
                (err, result) => {
                  if (err) {
                    return res.status(500).json({ success: false, message: 'Error fetching pending orders' });
                  }
                  stats.pendingOrders = result.pending_orders || 0;

                  // Get low stock products
                  db.get(
                    'SELECT COUNT(*) as low_stock FROM products WHERE stock_quantity < 10',
                    [],
                    (err, result) => {
                      if (err) {
                        return res.status(500).json({ success: false, message: 'Error fetching low stock' });
                      }
                      stats.lowStockProducts = result.low_stock || 0;

                      res.status(200).json({
                        success: true,
                        stats
                      });
                    }
                  );
                }
              );
            });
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

// Get all products (admin)
const getAllProducts = (req, res) => {
  try {
    const query = `
      SELECT 
        p.*,
        b.name as brand_name,
        c.name as category_name,
        (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as primary_image
      FROM products p
      LEFT JOIN brands b ON p.brand_id = b.id
      LEFT JOIN categories c ON p.category_id = c.id
      ORDER BY p.created_at DESC
    `;

    db.all(query, [], (err, products) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Error fetching products.'
        });
      }

      res.status(200).json({
        success: true,
        count: products.length,
        products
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

// Create new product
const createProduct = (req, res) => {
  try {
    const {
      name,
      description,
      price,
      discount_price,
      brand_id,
      category_id,
      gender,
      stock_quantity,
      is_featured,
      is_trending,
      is_new_arrival,
      tags,
      sizes,
      colors
    } = req.body;

    // Validate required fields
    if (!name || !price || !brand_id || !category_id) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields.'
      });
    }

    const slug = generateSlug(name);
    const discountPercentage = discount_price ? calculateDiscountPercentage(price, discount_price) : 0;

    // Insert product
    db.run(
      `INSERT INTO products (
        name, slug, description, price, discount_price, discount_percentage,
        brand_id, category_id, gender, stock_quantity, is_featured, is_trending,
        is_new_arrival, tags
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name, slug, description, price, discount_price, discountPercentage,
        brand_id, category_id, gender, stock_quantity || 0,
        is_featured ? 1 : 0, is_trending ? 1 : 0, is_new_arrival ? 1 : 0, tags
      ],
      function(err) {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Error creating product.',
            error: err.message
          });
        }

        const productId = this.lastID;

        // Add sizes if provided
        if (sizes && Array.isArray(sizes)) {
          sizes.forEach(size => {
            db.run(
              'INSERT INTO product_sizes (product_id, size, stock) VALUES (?, ?, ?)',
              [productId, size.size, size.stock || 0]
            );
          });
        }

        // Add colors if provided
        if (colors && Array.isArray(colors)) {
          colors.forEach(color => {
            db.run(
              'INSERT INTO product_colors (product_id, color_name, color_code) VALUES (?, ?, ?)',
              [productId, color.name, color.code]
            );
          });
        }

        // Handle image uploads
        if (req.files && req.files.length > 0) {
          req.files.forEach((file, index) => {
            const imageUrl = `/uploads/products/${file.filename}`;
            db.run(
              'INSERT INTO product_images (product_id, image_url, is_primary, display_order) VALUES (?, ?, ?, ?)',
              [productId, imageUrl, index === 0 ? 1 : 0, index]
            );
          });
        }

        res.status(201).json({
          success: true,
          message: 'Product created successfully!',
          productId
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

// Update product
const updateProduct = (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      description,
      price,
      discount_price,
      brand_id,
      category_id,
      gender,
      stock_quantity,
      is_featured,
      is_trending,
      is_new_arrival,
      is_active,
      tags
    } = req.body;

    const discountPercentage = discount_price ? calculateDiscountPercentage(price, discount_price) : 0;
    const slug = name ? generateSlug(name) : undefined;

    db.run(
      `UPDATE products SET
        name = COALESCE(?, name),
        slug = COALESCE(?, slug),
        description = COALESCE(?, description),
        price = COALESCE(?, price),
        discount_price = ?,
        discount_percentage = ?,
        brand_id = COALESCE(?, brand_id),
        category_id = COALESCE(?, category_id),
        gender = COALESCE(?, gender),
        stock_quantity = COALESCE(?, stock_quantity),
        is_featured = COALESCE(?, is_featured),
        is_trending = COALESCE(?, is_trending),
        is_new_arrival = COALESCE(?, is_new_arrival),
        is_active = COALESCE(?, is_active),
        tags = COALESCE(?, tags),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?`,
      [
        name, slug, description, price, discount_price, discountPercentage,
        brand_id, category_id, gender, stock_quantity,
        is_featured, is_trending, is_new_arrival, is_active, tags, id
      ],
      (err) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Error updating product.'
          });
        }

        res.status(200).json({
          success: true,
          message: 'Product updated successfully!'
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

// Delete product
const deleteProduct = (req, res) => {
  try {
    const { id } = req.params;

    // Get product images to delete files
    db.all('SELECT * FROM product_images WHERE product_id = ?', [id], (err, images) => {
      if (!err && images) {
        images.forEach(image => {
          const imagePath = path.join(__dirname, '..', image.image_url);
          if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
          }
        });
      }

      // Delete product (cascade will delete related records)
      db.run('DELETE FROM products WHERE id = ?', [id], (err) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Error deleting product.'
          });
        }

        res.status(200).json({
          success: true,
          message: 'Product deleted successfully!'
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

// Get all orders (admin)
const getAllOrders = (req, res) => {
  try {
    const query = `
      SELECT 
        o.*,
        u.name as customer_name,
        u.email as customer_email
      FROM orders o
      JOIN users u ON o.user_id = u.id
      ORDER BY o.created_at DESC
    `;

    db.all(query, [], (err, orders) => {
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
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error occurred.',
      error: error.message
    });
  }
};

// Update order status
const updateOrderStatus = (req, res) => {
  try {
    const { id } = req.params;
    const { order_status, payment_status } = req.body;

    db.run(
      `UPDATE orders SET
        order_status = COALESCE(?, order_status),
        payment_status = COALESCE(?, payment_status),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?`,
      [order_status, payment_status, id],
      (err) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Error updating order status.'
          });
        }

        res.status(200).json({
          success: true,
          message: 'Order status updated successfully!'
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

// Get all users (admin)
const getAllUsers = (req, res) => {
  try {
    db.all(
      'SELECT id, name, email, phone, city, country, created_at FROM users ORDER BY created_at DESC',
      [],
      (err, users) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Error fetching users.'
          });
        }

        res.status(200).json({
          success: true,
          count: users.length,
          users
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

// Create brand
const createBrand = (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Brand name is required.'
      });
    }

    const slug = generateSlug(name);
    const logo = req.file ? `/uploads/products/${req.file.filename}` : null;

    db.run(
      'INSERT INTO brands (name, slug, logo, description) VALUES (?, ?, ?, ?)',
      [name, slug, logo, description],
      function(err) {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Error creating brand.'
          });
        }

        res.status(201).json({
          success: true,
          message: 'Brand created successfully!',
          brandId: this.lastID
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

// Create category
const createCategory = (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Category name is required.'
      });
    }

    const slug = generateSlug(name);
    const image = req.file ? `/uploads/products/${req.file.filename}` : null;

    db.run(
      'INSERT INTO categories (name, slug, image, description) VALUES (?, ?, ?, ?)',
      [name, slug, image, description],
      function(err) {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Error creating category.'
          });
        }

        res.status(201).json({
          success: true,
          message: 'Category created successfully!',
          categoryId: this.lastID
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

module.exports = {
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
};
