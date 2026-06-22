// Product Controller - Fixed Version
const db = require('../config/db');
const { generateSlug, paginate } = require('../utils/helpers');

// Get all products with filters
const getProducts = (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      brand,
      category,
      gender,
      minPrice,
      maxPrice,
      search,
      sort = 'newest',
      featured,
      trending,
      newArrival,
      product_type,
      type
    } = req.query;

    const { limit: limitNum, offset } = paginate(parseInt(page), parseInt(limit));

    // Build WHERE clause
    let whereConditions = ['p.is_active = 1'];
    let params = [];

    if (brand) {
      whereConditions.push('b.slug = ?');
      params.push(brand);
    }

    if (category) {
      // Handle both category ID and slug
      if (isNaN(category)) {
        whereConditions.push('c.slug = ?');
        params.push(category);
      } else {
        whereConditions.push('c.id = ?');
        params.push(parseInt(category));
      }
    }

    if (gender) {
      whereConditions.push('p.gender = ?');
      params.push(gender);
    }

    if (minPrice) {
      whereConditions.push('COALESCE(p.discount_price, p.price) >= ?');
      params.push(parseFloat(minPrice));
    }

    if (maxPrice) {
      whereConditions.push('COALESCE(p.discount_price, p.price) <= ?');
      params.push(parseFloat(maxPrice));
    }

    if (search) {
      whereConditions.push('(p.name LIKE ? OR p.description LIKE ? OR b.name LIKE ?)');
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }

    if (featured === 'true') {
      whereConditions.push('p.is_featured = 1');
    }

    if (trending === 'true') {
      whereConditions.push('p.is_trending = 1');
    }

    if (newArrival === 'true') {
      whereConditions.push('p.is_new_arrival = 1');
    }

    // Handle product type filtering (for the upgrade)
    if (product_type || type) {
      const productType = product_type || type;
      whereConditions.push('COALESCE(p.product_type, "shoe") = ?');
      params.push(productType);
    }

    const whereClause = whereConditions.length > 0 ? 'WHERE ' + whereConditions.join(' AND ') : '';

    // Build ORDER BY clause
    let orderBy = 'p.created_at DESC';
    switch (sort) {
      case 'price_low':
        orderBy = 'COALESCE(p.discount_price, p.price) ASC';
        break;
      case 'price_high':
        orderBy = 'COALESCE(p.discount_price, p.price) DESC';
        break;
      case 'name_asc':
        orderBy = 'p.name ASC';
        break;
      case 'name_desc':
        orderBy = 'p.name DESC';
        break;
      case 'rating':
        orderBy = 'p.rating DESC';
        break;
      case 'newest':
      default:
        orderBy = 'p.created_at DESC';
    }

    // Get total count
    const countQuery = `
      SELECT COUNT(*) as total
      FROM products p
      LEFT JOIN brands b ON p.brand_id = b.id
      LEFT JOIN categories c ON p.category_id = c.id
      ${whereClause}
    `;

    db.get(countQuery, params, (err, countResult) => {
      if (err) {
        console.error('Products count error:', err);
        return res.status(500).json({
          success: false,
          message: 'Error counting products'
        });
      }

      const total = countResult.total;
      const totalPages = Math.ceil(total / limitNum);

      // Get products
      const productsQuery = `
        SELECT 
          p.*,
          b.name as brand_name,
          b.slug as brand_slug,
          c.name as category_name,
          c.slug as category_slug,
          COALESCE(p.product_type, 'shoe') as product_type,
          COALESCE(p.discount_price, p.price) as final_price,
          (SELECT pi.image_url FROM product_images pi WHERE pi.product_id = p.id AND pi.is_primary = 1 LIMIT 1) as primary_image
        FROM products p
        LEFT JOIN brands b ON p.brand_id = b.id
        LEFT JOIN categories c ON p.category_id = c.id
        ${whereClause}
        ORDER BY ${orderBy}
        LIMIT ${limitNum} OFFSET ${offset}
      `;

      db.all(productsQuery, params, (err, products) => {
        if (err) {
          console.error('Products query error:', err);
          return res.status(500).json({
            success: false,
            message: 'Error fetching products'
          });
        }

        // Add image URLs
        const productsWithImages = products.map(product => ({
          ...product,
          image: product.primary_image || '/uploads/products/default.jpg',
          images: [product.primary_image || '/uploads/products/default.jpg']
        }));

        res.json({
          success: true,
          products: productsWithImages,
          pagination: {
            page: parseInt(page),
            limit: limitNum,
            total,
            totalPages
          },
          total,
          page: parseInt(page),
          totalPages
        });
      });
    });

  } catch (error) {
    console.error('Products controller error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get brands
const getBrands = (req, res) => {
  try {
    const query = `
      SELECT 
        b.*,
        COUNT(p.id) as product_count
      FROM brands b
      LEFT JOIN products p ON b.id = p.brand_id AND p.is_active = 1
      WHERE b.is_active = 1
      GROUP BY b.id
      ORDER BY b.name ASC
    `;

    db.all(query, (err, brands) => {
      if (err) {
        console.error('Brands query error:', err);
        return res.status(500).json({
          success: false,
          message: 'Error fetching brands'
        });
      }

      res.json({
        success: true,
        brands
      });
    });
  } catch (error) {
    console.error('Brands controller error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get categories
const getCategories = (req, res) => {
  try {
    const query = `
      SELECT 
        c.*,
        COUNT(p.id) as product_count
      FROM categories c
      LEFT JOIN products p ON c.id = p.category_id AND p.is_active = 1
      WHERE c.is_active = 1
      GROUP BY c.id
      ORDER BY c.name ASC
    `;

    db.all(query, (err, categories) => {
      if (err) {
        console.error('Categories query error:', err);
        return res.status(500).json({
          success: false,
          message: 'Error fetching categories'
        });
      }

      res.json({
        success: true,
        categories
      });
    });
  } catch (error) {
    console.error('Categories controller error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get featured products
const getFeaturedProducts = (req, res) => {
  try {
    const { limit = 8 } = req.query;

    const query = `
      SELECT 
        p.*,
        b.name as brand_name,
        b.slug as brand_slug,
        c.name as category_name,
        c.slug as category_slug,
        COALESCE(p.product_type, 'shoe') as product_type,
        COALESCE(p.discount_price, p.price) as final_price,
        (SELECT pi.image_url FROM product_images pi WHERE pi.product_id = p.id AND pi.is_primary = 1 LIMIT 1) as primary_image
      FROM products p
      LEFT JOIN brands b ON p.brand_id = b.id
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.is_active = 1 AND p.is_featured = 1
      ORDER BY p.created_at DESC
      LIMIT ?
    `;

    db.all(query, [parseInt(limit)], (err, products) => {
      if (err) {
        console.error('Featured products error:', err);
        return res.status(500).json({
          success: false,
          message: 'Error fetching featured products'
        });
      }

      const productsWithImages = products.map(product => ({
        ...product,
        image: product.primary_image || '/uploads/products/default.jpg',
        images: [product.primary_image || '/uploads/products/default.jpg']
      }));

      res.json({
        success: true,
        products: productsWithImages
      });
    });
  } catch (error) {
    console.error('Featured products controller error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get single product by slug
const getProductBySlug = (req, res) => {
  try {
    const { slug } = req.params;

    const query = `
      SELECT 
        p.*,
        b.name as brand_name,
        b.slug as brand_slug,
        c.name as category_name,
        c.slug as category_slug,
        COALESCE(p.product_type, 'shoe') as product_type,
        COALESCE(p.discount_price, p.price) as final_price
      FROM products p
      LEFT JOIN brands b ON p.brand_id = b.id
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.slug = ? AND p.is_active = 1
    `;

    db.get(query, [slug], (err, product) => {
      if (err) {
        console.error('Product by slug error:', err);
        return res.status(500).json({
          success: false,
          message: 'Error fetching product'
        });
      }

      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found'
        });
      }

      // Get product images
      const imagesQuery = 'SELECT * FROM product_images WHERE product_id = ? ORDER BY display_order ASC';
      db.all(imagesQuery, [product.id], (err, images) => {
        if (err) {
          console.error('Product images error:', err);
          images = [];
        }

        product.images = images.length > 0 ? images.map(img => img.image_url) : ['/uploads/products/default.jpg'];
        product.image = product.images[0];

        res.json({
          success: true,
          product
        });
      });
    });
  } catch (error) {
    console.error('Product by slug controller error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get related products
const getRelatedProducts = (req, res) => {
  try {
    const { slug } = req.params;
    const { limit = 4 } = req.query;

    // First get the current product
    db.get('SELECT * FROM products WHERE slug = ?', [slug], (err, currentProduct) => {
      if (err || !currentProduct) {
        return res.status(404).json({
          success: false,
          message: 'Product not found'
        });
      }

      const query = `
        SELECT 
          p.*,
          b.name as brand_name,
          b.slug as brand_slug,
          c.name as category_name,
          c.slug as category_slug,
          COALESCE(p.product_type, 'shoe') as product_type,
          COALESCE(p.discount_price, p.price) as final_price,
          (SELECT pi.image_url FROM product_images pi WHERE pi.product_id = p.id AND pi.is_primary = 1 LIMIT 1) as primary_image
        FROM products p
        LEFT JOIN brands b ON p.brand_id = b.id
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE p.is_active = 1 
          AND p.id != ? 
          AND (p.category_id = ? OR p.brand_id = ?)
        ORDER BY p.created_at DESC
        LIMIT ?
      `;

      db.all(query, [currentProduct.id, currentProduct.category_id, currentProduct.brand_id, parseInt(limit)], (err, products) => {
        if (err) {
          console.error('Related products error:', err);
          return res.status(500).json({
            success: false,
            message: 'Error fetching related products'
          });
        }

        const productsWithImages = products.map(product => ({
          ...product,
          image: product.primary_image || '/uploads/products/default.jpg',
          images: [product.primary_image || '/uploads/products/default.jpg']
        }));

        res.json({
          success: true,
          products: productsWithImages
        });
      });
    });
  } catch (error) {
    console.error('Related products controller error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get single product by ID
const getProductById = (req, res) => {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID'
      });
    }

    const query = `
      SELECT 
        p.*,
        b.name as brand_name,
        b.slug as brand_slug,
        c.name as category_name,
        c.slug as category_slug,
        COALESCE(p.product_type, 'shoe') as product_type,
        COALESCE(p.discount_price, p.price) as final_price,
        (SELECT pi.image_url FROM product_images pi WHERE pi.product_id = p.id AND pi.is_primary = 1 LIMIT 1) as primary_image
      FROM products p
      LEFT JOIN brands b ON p.brand_id = b.id
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.id = ? AND p.is_active = 1
    `;

    db.get(query, [id], (err, product) => {
      if (err) {
        console.error('Product by ID error:', err);
        return res.status(500).json({
          success: false,
          message: 'Error fetching product'
        });
      }

      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found'
        });
      }

      // Get all images
      db.all(
        'SELECT * FROM product_images WHERE product_id = ? ORDER BY display_order',
        [id],
        (err, images) => {
          if (err) {
            console.error('Product images error:', err);
            // Continue without images
            images = [];
          }

          // Get sizes
          db.all(
            'SELECT * FROM product_sizes WHERE product_id = ? ORDER BY size',
            [id],
            (err, sizes) => {
              if (err) {
                console.error('Product sizes error:', err);
                sizes = [];
              }

              // Get colors
              db.all(
                'SELECT * FROM product_colors WHERE product_id = ? ORDER BY color_name',
                [id],
                (err, colors) => {
                  if (err) {
                    console.error('Product colors error:', err);
                    colors = [];
                  }

                  // Get reviews summary
                  db.get(
                    `SELECT 
                      COUNT(*) as review_count,
                      AVG(rating) as avg_rating
                    FROM reviews 
                    WHERE product_id = ? AND is_approved = 1`,
                    [id],
                    (err, reviewStats) => {
                      if (err) {
                        console.error('Review stats error:', err);
                        reviewStats = { review_count: 0, avg_rating: 0 };
                      }

                      // Combine all data
                      const productData = {
                        ...product,
                        all_images: images.map(img => img.image_url),
                        sizes: sizes,
                        colors: colors,
                        rating: reviewStats.avg_rating || 0,
                        review_count: reviewStats.review_count || 0
                      };

                      res.status(200).json({
                        success: true,
                        product: productData
                      });
                    }
                  );
                }
              );
            }
          );
        }
      );
    });
  } catch (error) {
    console.error('Get product by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get product reviews
const getProductReviews = (req, res) => {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID'
      });
    }

    const query = `
      SELECT 
        r.*,
        u.name as user_name
      FROM reviews r
      JOIN users u ON r.user_id = u.id
      WHERE r.product_id = ? AND r.is_approved = 1
      ORDER BY r.created_at DESC
    `;

    db.all(query, [id], (err, reviews) => {
      if (err) {
        console.error('Product reviews error:', err);
        return res.status(500).json({
          success: false,
          message: 'Error fetching reviews'
        });
      }

      res.status(200).json({
        success: true,
        reviews: reviews || []
      });
    });
  } catch (error) {
    console.error('Get product reviews error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

module.exports = {
  getProducts,
  getProductBySlug,
  getProductById,
  getProductReviews,
  getFeaturedProducts,
  getRelatedProducts,
  getBrands,
  getCategories
};
