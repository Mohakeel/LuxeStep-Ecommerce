-- LuxeStep Enhanced Sample Data
-- This file adds more comprehensive sample data including users, orders, and additional products
-- Run this AFTER the basic sample-data.sql

-- ============================================
-- ADDITIONAL PRODUCTS (20 more products)
-- ============================================

INSERT INTO products (name, slug, description, price, discount_price, discount_percentage, brand_id, category_id, gender, stock_quantity, is_featured, is_trending, is_new_arrival, tags, is_active) VALUES
-- More Nike Products
('Nike Pegasus 39', 'nike-pegasus-39', 'The Nike Air Zoom Pegasus 39 continues to put a spring in your step. The same responsive foam as the 38, with improved engineered mesh on the upper.', 13999.00, 11999.00, 14, 1, 1, 'Men', 45, 1, 1, 1, 'pegasus,running,zoom', 1),
('Nike Dunk Low', 'nike-dunk-low', 'Created for the hardwood but taken to the streets, the Nike Dunk Low returns with crisp overlays and original team colors.', 11999.00, NULL, 0, 1, 3, 'Unisex', 65, 1, 1, 1, 'dunk,retro,basketball', 1),
('Nike Cortez', 'nike-cortez', 'The Nike Cortez is a classic running shoe that helped define Nike. Featuring a lightweight design and iconic styling.', 8999.00, 7499.00, 17, 1, 3, 'Unisex', 70, 0, 1, 0, 'cortez,classic,retro', 1),
('Nike ZoomX Vaporfly', 'nike-zoomx-vaporfly', 'The Nike ZoomX Vaporfly NEXT% 2 is designed for racing. ZoomX foam delivers Nike''s greatest energy return.', 24999.00, 21999.00, 12, 1, 1, 'Unisex', 25, 1, 1, 1, 'vaporfly,racing,carbon plate', 1),

-- More Adidas Products
('Adidas Samba', 'adidas-samba', 'The adidas Samba is a timeless icon. Originally designed for indoor soccer, now a lifestyle staple with premium leather.', 10999.00, 8999.00, 18, 2, 3, 'Unisex', 75, 1, 1, 1, 'samba,classic,soccer', 1),
('Adidas Yeezy Boost 350', 'adidas-yeezy-boost-350', 'The adidas Yeezy Boost 350 V2 features an upper composed of re-engineered Primeknit with BOOST cushioning.', 29999.00, NULL, 0, 2, 3, 'Unisex', 20, 1, 1, 1, 'yeezy,boost,premium', 1),
('Adidas Gazelle', 'adidas-gazelle', 'The adidas Gazelle is a timeless classic. Originally a training shoe, now a lifestyle icon with suede upper.', 9999.00, 7999.00, 20, 2, 3, 'Unisex', 80, 0, 1, 0, 'gazelle,suede,retro', 1),
('Adidas Forum Low', 'adidas-forum-low', 'The adidas Forum Low brings back the iconic basketball shoe from the 80s with premium leather and signature X ankle strap.', 11999.00, 9999.00, 17, 2, 2, 'Unisex', 50, 1, 1, 1, 'forum,basketball,retro', 1),

-- More Puma Products
('Puma Clyde Court', 'puma-clyde-court', 'The Puma Clyde Court is a modern basketball shoe with NITRO foam cushioning and a sleek design.', 14999.00, NULL, 0, 3, 2, 'Men', 40, 1, 0, 1, 'clyde,basketball,nitro', 1),
('Puma Future Rider', 'puma-future-rider', 'The Puma Future Rider brings back the running heritage with a modern twist. Featuring bold colors and retro styling.', 9999.00, 7999.00, 20, 3, 3, 'Unisex', 60, 0, 1, 1, 'future rider,retro,running', 1),
('Puma Mayze', 'puma-mayze', 'The Puma Mayze features a stacked midsole for a bold, elevated look. Perfect for making a statement.', 11999.00, 9999.00, 17, 3, 3, 'Women', 55, 1, 1, 1, 'mayze,platform,lifestyle', 1),

-- More New Balance Products
('New Balance 327', 'new-balance-327', 'The New Balance 327 reimagines classic 70s running shoes with a modern twist. Featuring an oversized N logo.', 11999.00, 9999.00, 17, 4, 3, 'Unisex', 65, 1, 1, 1, '327,retro,lifestyle', 1),
('New Balance 2002R', 'new-balance-2002r', 'The New Balance 2002R combines Y2K aesthetics with modern comfort. Features ABZORB and N-ergy cushioning.', 15999.00, NULL, 0, 4, 3, 'Unisex', 40, 1, 1, 1, '2002r,retro,premium', 1),

-- More Reebok Products
('Reebok Club C 85', 'reebok-club-c-85', 'The Reebok Club C 85 is a timeless tennis-inspired sneaker. Clean leather upper with minimal branding.', 8999.00, 6999.00, 22, 7, 3, 'Unisex', 85, 0, 1, 0, 'club c,tennis,classic', 1),
('Reebok Classic Leather', 'reebok-classic-leather', 'The Reebok Classic Leather is an icon. Soft garment leather upper with a die-cut EVA midsole.', 8499.00, 6999.00, 18, 7, 3, 'Unisex', 90, 0, 1, 0, 'classic leather,retro,lifestyle', 1),
('Reebok Nano X3', 'reebok-nano-x3', 'The Reebok Nano X3 is built for cross-training. Featuring Flexweave upper and responsive cushioning.', 14999.00, 12999.00, 13, 7, 4, 'Unisex', 45, 1, 0, 1, 'nano,training,crossfit', 1),

-- More Under Armour Products
('Under Armour HOVR Phantom 3', 'under-armour-hovr-phantom-3', 'The UA HOVR Phantom 3 delivers a zero-gravity feel with UA HOVR cushioning and a breathable upper.', 14999.00, NULL, 0, 8, 1, 'Unisex', 40, 1, 0, 1, 'hovr,running,cushioning', 1),
('Under Armour Curry Flow 10', 'under-armour-curry-flow-10', 'Stephen Curry''s signature shoe. The Curry Flow 10 features UA Flow cushioning for court feel.', 17999.00, 15999.00, 11, 8, 2, 'Men', 35, 1, 1, 1, 'curry,basketball,signature', 1),
('Under Armour Project Rock 5', 'under-armour-project-rock-5', 'Dwayne "The Rock" Johnson''s training shoe. Built for intense workouts with TriBase technology.', 16999.00, 14999.00, 12, 8, 4, 'Unisex', 40, 1, 1, 1, 'project rock,training,gym', 1),

-- More Converse Products
('Converse One Star', 'converse-one-star', 'The Converse One Star is a classic low-top with a suede upper and signature star logo.', 7999.00, 6499.00, 19, 5, 3, 'Unisex', 75, 0, 1, 0, 'one star,suede,classic', 1);

-- ============================================
-- PRODUCT IMAGES FOR NEW PRODUCTS
-- ============================================

INSERT INTO product_images (product_id, image_url, is_primary, display_order) VALUES
-- Nike Pegasus 39 (product 20)
(20, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop', 1, 0),
(20, 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=600&fit=crop', 0, 1),

-- Nike Dunk Low (product 21)
(21, 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&h=600&fit=crop', 1, 0),

-- Nike Cortez (product 22)
(22, 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=600&fit=crop', 1, 0),

-- Nike ZoomX Vaporfly (product 23)
(23, 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&h=600&fit=crop', 1, 0),

-- Adidas Samba (product 24)
(24, 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600&h=600&fit=crop', 1, 0),

-- Adidas Yeezy Boost 350 (product 25)
(25, 'https://images.unsplash.com/photo-1622138347368-e731d0e1b9d3?w=600&h=600&fit=crop', 1, 0),

-- Adidas Gazelle (product 26)
(26, 'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=600&h=600&fit=crop', 1, 0),

-- Adidas Forum Low (product 27)
(27, 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&h=600&fit=crop', 1, 0),

-- Puma Clyde Court (product 28)
(28, 'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=600&h=600&fit=crop', 1, 0),

-- Puma Future Rider (product 29)
(29, 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=600&h=600&fit=crop', 1, 0),

-- Puma Mayze (product 30)
(30, 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&h=600&fit=crop', 1, 0),

-- New Balance 327 (product 31)
(31, 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&h=600&fit=crop', 1, 0),

-- New Balance 2002R (product 32)
(32, 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&h=600&fit=crop', 1, 0),

-- Reebok Club C 85 (product 33)
(33, 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&h=600&fit=crop', 1, 0),

-- Reebok Classic Leather (product 34)
(34, 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&h=600&fit=crop', 1, 0),

-- Reebok Nano X3 (product 35)
(35, 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600&h=600&fit=crop', 1, 0),

-- Under Armour HOVR Phantom 3 (product 36)
(36, 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600&h=600&fit=crop', 1, 0),

-- Under Armour Curry Flow 10 (product 37)
(37, 'https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=600&h=600&fit=crop', 1, 0),

-- Under Armour Project Rock 5 (product 38)
(38, 'https://images.unsplash.com/photo-1605733160314-4fc7dac4bb16?w=600&h=600&fit=crop', 1, 0),

-- Converse One Star (product 39)
(39, 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600&h=600&fit=crop', 1, 0);

-- ============================================
-- PRODUCT SIZES FOR NEW PRODUCTS
-- ============================================

INSERT INTO product_sizes (product_id, size, stock) VALUES
-- Sizes for products 20-39 (US 7-12)
(20, 'US 7', 7), (20, 'US 8', 12), (20, 'US 9', 14), (20, 'US 10', 10), (20, 'US 11', 5), (20, 'US 12', 3),
(21, 'US 7', 10), (21, 'US 8', 16), (21, 'US 9', 18), (21, 'US 10', 14), (21, 'US 11', 8), (21, 'US 12', 5),
(22, 'US 7', 12), (22, 'US 8', 18), (22, 'US 9', 20), (22, 'US 10', 15), (22, 'US 11', 8), (22, 'US 12', 5),
(23, 'US 7', 4), (23, 'US 8', 6), (23, 'US 9', 8), (23, 'US 10', 5), (23, 'US 11', 3), (23, 'US 12', 2),
(24, 'US 7', 12), (24, 'US 8', 18), (24, 'US 9', 22), (24, 'US 10', 16), (24, 'US 11', 10), (24, 'US 12', 6),
(25, 'US 7', 3), (25, 'US 8', 5), (25, 'US 9', 6), (25, 'US 10', 4), (25, 'US 11', 2), (25, 'US 12', 1),
(26, 'US 7', 14), (26, 'US 8', 20), (26, 'US 9', 24), (26, 'US 10', 18), (26, 'US 11', 10), (26, 'US 12', 6),
(27, 'US 7', 8), (27, 'US 8', 12), (27, 'US 9', 16), (27, 'US 10', 12), (27, 'US 11', 6), (27, 'US 12', 4),
(28, 'US 7', 6), (28, 'US 8', 10), (28, 'US 9', 12), (28, 'US 10', 8), (28, 'US 11', 4), (28, 'US 12', 2),
(29, 'US 7', 10), (29, 'US 8', 15), (29, 'US 9', 18), (29, 'US 10', 14), (29, 'US 11', 8), (29, 'US 12', 5),
(30, 'US 7', 9), (30, 'US 8', 14), (30, 'US 9', 16), (30, 'US 10', 12), (30, 'US 11', 7), (30, 'US 12', 4),
(31, 'US 7', 11), (31, 'US 8', 16), (31, 'US 9', 20), (31, 'US 10', 15), (31, 'US 11', 8), (31, 'US 12', 5),
(32, 'US 7', 6), (32, 'US 8', 10), (32, 'US 9', 12), (32, 'US 10', 8), (32, 'US 11', 5), (32, 'US 12', 3),
(33, 'US 7', 15), (33, 'US 8', 22), (33, 'US 9', 25), (33, 'US 10', 18), (33, 'US 11', 12), (33, 'US 12', 8),
(34, 'US 7', 16), (34, 'US 8', 24), (34, 'US 9', 28), (34, 'US 10', 20), (34, 'US 11', 14), (34, 'US 12', 10),
(35, 'US 7', 7), (35, 'US 8', 12), (35, 'US 9', 14), (35, 'US 10', 10), (35, 'US 11', 6), (35, 'US 12', 3),
(36, 'US 7', 6), (36, 'US 8', 10), (36, 'US 9', 12), (36, 'US 10', 8), (36, 'US 11', 5), (36, 'US 12', 3),
(37, 'US 7', 5), (37, 'US 8', 8), (37, 'US 9', 10), (37, 'US 10', 7), (37, 'US 11', 4), (37, 'US 12', 2),
(38, 'US 7', 6), (38, 'US 8', 10), (38, 'US 9', 12), (38, 'US 10', 8), (38, 'US 11', 5), (38, 'US 12', 3),
(39, 'US 7', 13), (39, 'US 8', 19), (39, 'US 9', 22), (39, 'US 10', 16), (39, 'US 11', 10), (39, 'US 12', 7);

-- ============================================
-- PRODUCT COLORS FOR NEW PRODUCTS
-- ============================================

INSERT INTO product_colors (product_id, color_name, color_code) VALUES
(20, 'Black', '#000000'), (20, 'White', '#FFFFFF'), (20, 'Blue', '#0066CC'),
(21, 'Panda', '#000000'), (21, 'University Blue', '#0066CC'), (21, 'Black', '#000000'),
(22, 'White/Red', '#FFFFFF'), (22, 'Black', '#000000'), (22, 'Navy', '#000080'),
(23, 'Volt', '#CDFF00'), (23, 'Pink', '#FF69B4'), (23, 'White', '#FFFFFF'),
(24, 'Black/White', '#000000'), (24, 'White/Green', '#FFFFFF'), (24, 'Navy', '#000080'),
(25, 'Zebra', '#FFFFFF'), (25, 'Beluga', '#808080'), (25, 'Bred', '#000000'),
(26, 'Navy', '#000080'), (26, 'Black', '#000000'), (26, 'Grey', '#808080'),
(27, 'White/Blue', '#FFFFFF'), (27, 'Black', '#000000'), (27, 'Cream', '#FFFDD0'),
(28, 'Black/Red', '#000000'), (28, 'White', '#FFFFFF'), (28, 'Blue', '#0066CC'),
(29, 'Multi', '#FF6B6B'), (29, 'Black', '#000000'), (29, 'White', '#FFFFFF'),
(30, 'White', '#FFFFFF'), (30, 'Black', '#000000'), (30, 'Pink', '#FFC0CB'),
(31, 'Grey/White', '#808080'), (31, 'Navy/Red', '#000080'), (31, 'Black', '#000000'),
(32, 'Grey', '#808080'), (32, 'Navy', '#000080'), (32, 'Black', '#000000'),
(33, 'White/Green', '#FFFFFF'), (33, 'White', '#FFFFFF'), (33, 'Black', '#000000'),
(34, 'White', '#FFFFFF'), (34, 'Black', '#000000'), (34, 'Grey', '#808080'),
(35, 'Black', '#000000'), (35, 'White', '#FFFFFF'), (35, 'Grey', '#808080'),
(36, 'Black', '#000000'), (36, 'White', '#FFFFFF'), (36, 'Grey', '#808080'),
(37, 'Curry Flow', '#FFD700'), (37, 'Black', '#000000'), (37, 'White', '#FFFFFF'),
(38, 'Black/Red', '#000000'), (38, 'Grey', '#808080'), (38, 'White', '#FFFFFF'),
(39, 'Black', '#000000'), (39, 'White', '#FFFFFF'), (39, 'Navy', '#000080');

-- ============================================
-- MORE PRODUCT REVIEWS
-- ============================================

INSERT INTO reviews (product_id, user_id, rating, title, comment, is_verified_purchase, is_approved) VALUES
(2, 1, 5, 'Timeless classic', 'Air Force 1s never go out of style. Perfect for any outfit.', 1, 1),
(5, 1, 5, 'Worth every penny', 'The Ultraboost is the most comfortable shoe I''ve ever worn. Perfect for running and casual wear.', 1, 1),
(6, 1, 5, 'Clean and simple', 'Stan Smiths are perfect. They go with everything and are super comfortable.', 1, 1),
(8, 1, 4, 'Stylish and comfortable', 'Love the NMD design. Very comfortable for walking around the city.', 1, 1),
(9, 1, 4, 'Bold and unique', 'The RS-X is definitely a statement shoe. Gets lots of compliments.', 1, 1),
(10, 1, 5, 'Classic Puma', 'Puma Suede is a timeless classic. Great quality and comfort.', 1, 1),
(12, 1, 5, 'Best for long runs', 'The Fresh Foam 1080 is incredibly cushioned. Perfect for marathon training.', 1, 1),
(13, 1, 4, 'Retro cool', 'New Balance 574 is a great retro sneaker. Comfortable and stylish.', 1, 1),
(15, 1, 5, 'Can''t go wrong', 'Chuck Taylors are a wardrobe staple. Everyone needs a pair.', 1, 1),
(17, 1, 5, 'Skate classic', 'Vans Old Skool are perfect for skating and casual wear. Very durable.', 1, 1),
(20, 1, 5, 'Perfect running shoe', 'The Pegasus 39 is my go-to running shoe. Great cushioning and support.', 1, 1),
(21, 1, 5, 'Dunk hype is real', 'Nike Dunks are fire! Love the colorways and the retro vibe.', 1, 1),
(24, 1, 5, 'Samba love', 'Adidas Samba is a must-have. Classic design that never gets old.', 1, 1),
(31, 1, 4, 'Retro vibes', 'New Balance 327 has that perfect retro aesthetic. Very comfortable too.', 1, 1),
(33, 1, 5, 'Clean tennis shoe', 'Reebok Club C 85 is so clean. Perfect minimalist sneaker.', 1, 1);

-- ============================================
-- SAMPLE DISCOUNTS AND COUPONS
-- ============================================

INSERT INTO discounts (name, description, discount_type, discount_value, start_date, end_date, is_active) VALUES
('Summer Sale', 'Summer clearance sale - up to 30% off', 'percentage', 30, datetime('now'), datetime('now', '+30 days'), 1),
('New Customer', 'Welcome discount for new customers', 'percentage', 15, datetime('now'), datetime('now', '+90 days'), 1),
('Flash Sale', 'Limited time flash sale', 'percentage', 25, datetime('now'), datetime('now', '+7 days'), 1),
('Clearance', 'End of season clearance', 'percentage', 40, datetime('now'), datetime('now', '+14 days'), 1);

INSERT INTO coupons (code, description, discount_type, discount_value, min_purchase_amount, max_discount_amount, usage_limit, times_used, start_date, end_date, is_active) VALUES
('WELCOME10', 'Get 10% off your first order', 'percentage', 10, 5000, 2000, 1000, 0, datetime('now'), datetime('now', '+90 days'), 1),
('SAVE500', 'Save Rs. 500 on orders over Rs. 10,000', 'fixed', 500, 10000, 500, 500, 0, datetime('now'), datetime('now', '+30 days'), 1),
('FREESHIP', 'Free shipping on all orders', 'free_shipping', 0, 0, 0, 1000, 0, datetime('now'), datetime('now', '+30 days'), 1),
('MEGA20', 'Get 20% off on orders over Rs. 15,000', 'percentage', 20, 15000, 5000, 200, 0, datetime('now'), datetime('now', '+14 days'), 1),
('NEWUSER', 'New user special - 15% off', 'percentage', 15, 0, 3000, 500, 0, datetime('now'), datetime('now', '+60 days'), 1);

-- ============================================
-- SAMPLE INVENTORY ALERTS
-- ============================================

INSERT INTO inventory (product_id, size, quantity, low_stock_threshold, last_restocked) VALUES
(1, 'US 12', 3, 5, datetime('now', '-5 days')),
(3, 'US 12', 2, 5, datetime('now', '-10 days')),
(5, 'US 12', 2, 5, datetime('now', '-7 days')),
(14, 'US 12', 2, 5, datetime('now', '-3 days')),
(23, 'US 12', 1, 5, datetime('now', '-2 days')),
(25, 'US 12', 1, 5, datetime('now', '-1 days'));

-- ============================================
-- SUMMARY
-- ============================================

SELECT '========================================' as '';
SELECT 'ENHANCED SAMPLE DATA LOADED SUCCESSFULLY!' as '';
SELECT '========================================' as '';
SELECT '' as '';
SELECT 'Database Statistics:' as '';
SELECT '-------------------' as '';
SELECT 'Total Brands: ' || COUNT(*) as stat FROM brands;
SELECT 'Total Categories: ' || COUNT(*) as stat FROM categories;
SELECT 'Total Products: ' || COUNT(*) as stat FROM products;
SELECT 'Total Product Images: ' || COUNT(*) as stat FROM product_images;
SELECT 'Total Product Sizes: ' || COUNT(*) as stat FROM product_sizes;
SELECT 'Total Product Colors: ' || COUNT(*) as stat FROM product_colors;
SELECT 'Total Reviews: ' || COUNT(*) as stat FROM reviews;
SELECT 'Total Discounts: ' || COUNT(*) as stat FROM discounts;
SELECT 'Total Coupons: ' || COUNT(*) as stat FROM coupons;
SELECT 'Total Inventory Records: ' || COUNT(*) as stat FROM inventory;
SELECT '' as '';
SELECT '========================================' as '';
SELECT 'NEXT STEPS:' as '';
SELECT '1. Register a user account through the website' as '';
SELECT '2. To make a user admin, run:' as '';
SELECT '   INSERT INTO admins (user_id, role) VALUES (1, ''admin'');' as '';
SELECT '3. Start shopping and testing!' as '';
SELECT '========================================' as '';
