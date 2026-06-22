-- LuxeStep Sample Data
-- Run this file to populate the database with sample products

-- Insert Brands
INSERT INTO brands (name, slug, description, is_active) VALUES
('Nike', 'nike', 'Just Do It - Leading athletic footwear and apparel brand', 1),
('Adidas', 'adidas', 'Impossible is Nothing - German multinational corporation', 1),
('Puma', 'puma', 'Forever Faster - German athletic and casual footwear', 1),
('New Balance', 'new-balance', 'Run Your Way - American sports footwear brand', 1),
('Converse', 'converse', 'All Star - American shoe company known for Chuck Taylors', 1),
('Vans', 'vans', 'Off The Wall - American manufacturer of skateboarding shoes', 1),
('Reebok', 'reebok', 'Be More Human - British-American footwear company', 1),
('Under Armour', 'under-armour', 'I Will - American sports equipment company', 1);

-- Insert Categories
INSERT INTO categories (name, slug, description, is_active) VALUES
('Running Shoes', 'running-shoes', 'High-performance running shoes for all distances', 1),
('Basketball', 'basketball', 'Basketball sneakers for court performance', 1),
('Lifestyle', 'lifestyle', 'Casual lifestyle shoes for everyday wear', 1),
('Training', 'training', 'Training and gym shoes for workouts', 1),
('Skateboarding', 'skateboarding', 'Skateboarding shoes with grip and durability', 1),
('Walking', 'walking', 'Comfortable walking shoes for daily activities', 1);

-- Insert Sample Products
INSERT INTO products (name, slug, description, price, discount_price, discount_percentage, brand_id, category_id, gender, stock_quantity, is_featured, is_trending, is_new_arrival, tags, is_active) VALUES
-- Nike Products
('Nike Air Max 270', 'nike-air-max-270', 'The Nike Air Max 270 delivers visible cushioning under every step. The design draws inspiration from Air Max icons, showcasing Nike''s greatest innovation with its large window and fresh array of colors.', 15999.00, 12999.00, 19, 1, 1, 'Unisex', 50, 1, 1, 1, 'air max,cushioning,running', 1),
('Nike Air Force 1', 'nike-air-force-1', 'The radiance lives on in the Nike Air Force 1, the basketball original that puts a fresh spin on what you know best: durably stitched overlays, clean finishes and the perfect amount of flash.', 12999.00, 10999.00, 15, 1, 3, 'Unisex', 75, 1, 1, 0, 'air force,classic,lifestyle', 1),
('Nike React Infinity Run', 'nike-react-infinity-run', 'The Nike React Infinity Run Flyknit is designed to help reduce injury and keep you on the run. More foam and improved upper details provide a secure and cushioned feel.', 17999.00, NULL, 0, 1, 1, 'Unisex', 40, 1, 0, 1, 'react,running,cushioning', 1),
('Nike Blazer Mid', 'nike-blazer-mid', 'The Nike Blazer Mid brings a classic look with premium leather and suede. Originally designed for basketball, now a lifestyle icon.', 11999.00, 9999.00, 17, 1, 3, 'Unisex', 60, 0, 1, 1, 'blazer,retro,lifestyle', 1),

-- Adidas Products
('Adidas Ultraboost 22', 'adidas-ultraboost-22', 'Made with a seamless PRIMEKNIT+ upper, these adidas running shoes deliver a supportive fit that moves with you. BOOST cushioning provides endless energy return.', 18999.00, 15999.00, 16, 2, 1, 'Unisex', 40, 1, 1, 1, 'ultraboost,boost,running', 1),
('Adidas Stan Smith', 'adidas-stan-smith', 'Clean and simple. The adidas Stan Smith shoes stay true to their legacy with a smooth leather upper and perforated 3-Stripes. A timeless tennis-inspired design.', 9999.00, 7999.00, 20, 2, 3, 'Unisex', 90, 1, 1, 0, 'stan smith,classic,tennis', 1),
('Adidas Superstar', 'adidas-superstar', 'Born on the basketball court. Adopted by hip hop and skate culture. The adidas Superstar has been going strong since 1970. This version stays true to its legacy.', 10999.00, NULL, 0, 2, 3, 'Unisex', 80, 0, 1, 0, 'superstar,shell toe,classic', 1),
('Adidas NMD R1', 'adidas-nmd-r1', 'The adidas NMD R1 shoes blend the best of adidas heritage with modern street style. Featuring BOOST cushioning and a sleek knit upper.', 14999.00, 12499.00, 17, 2, 3, 'Unisex', 55, 1, 1, 1, 'nmd,boost,lifestyle', 1),

-- Puma Products
('Puma RS-X', 'puma-rs-x', 'The RS-X takes its design cues from the RS Computer Shoe, bringing back the chunky, unapologetic look of the late ''80s. This version features a bold color palette.', 12999.00, 10999.00, 15, 3, 3, 'Unisex', 60, 1, 1, 1, 'rs-x,retro,chunky', 1),
('Puma Suede Classic', 'puma-suede-classic', 'The Puma Suede hit the scene in 1968 and has been changing the game ever since. It''s been worn by icons of every generation, and it''s stayed classic through it all.', 8999.00, 6999.00, 22, 3, 3, 'Unisex', 100, 0, 1, 0, 'suede,classic,retro', 1),
('Puma Velocity Nitro', 'puma-velocity-nitro', 'The Velocity Nitro is designed for runners who want a responsive, lightweight shoe. NITRO foam provides superior responsiveness and cushioning.', 13999.00, NULL, 0, 3, 1, 'Unisex', 45, 1, 0, 1, 'nitro,running,lightweight', 1),

-- New Balance Products
('New Balance Fresh Foam 1080', 'new-balance-fresh-foam-1080', 'The New Balance Fresh Foam 1080 delivers plush comfort with every stride. The Fresh Foam midsole cushioning is precision engineered to deliver an ultra-cushioned, lightweight ride.', 16999.00, NULL, 0, 4, 1, 'Unisex', 35, 1, 0, 1, 'fresh foam,running,cushioning', 1),
('New Balance 574', 'new-balance-574', 'The 574 is New Balance''s most iconic sneaker. The 574 is a clean and classic die cut EVA runner that utilizes ENCAP cushioning technology.', 9999.00, 8499.00, 15, 4, 3, 'Unisex', 70, 0, 1, 0, '574,classic,retro', 1),
('New Balance 990v5', 'new-balance-990v5', 'The 990v5 is the latest iteration of the classic 990. Made in USA, it features premium pigskin and mesh upper with ENCAP midsole cushioning.', 19999.00, 17999.00, 10, 4, 3, 'Unisex', 30, 1, 1, 1, '990,made in usa,premium', 1),

-- Converse Products
('Converse Chuck Taylor All Star', 'converse-chuck-taylor-all-star', 'The iconic Converse Chuck Taylor All Star. A timeless classic that never goes out of style. Features a canvas upper and rubber sole.', 6999.00, 5499.00, 21, 5, 3, 'Unisex', 100, 0, 1, 0, 'chuck taylor,classic,canvas', 1),
('Converse Chuck 70', 'converse-chuck-70', 'The Chuck 70 is built off the original 1970s design, with premium materials and an extraordinary attention to detail. A shoe that''s built to last.', 8999.00, NULL, 0, 5, 3, 'Unisex', 85, 1, 1, 1, 'chuck 70,premium,vintage', 1),

-- Vans Products
('Vans Old Skool', 'vans-old-skool', 'The Vans Old Skool is a classic skate shoe with a low-top lace-up silhouette, padded collar and heel counter, and signature rubber waffle outsole.', 7999.00, NULL, 0, 6, 5, 'Unisex', 80, 0, 1, 1, 'old skool,skate,classic', 1),
('Vans Sk8-Hi', 'vans-sk8-hi', 'The legendary high top, reissued. The Sk8-Hi was a game changer as the first high-top skate shoe to break onto the scene.', 8999.00, 7499.00, 17, 6, 5, 'Unisex', 65, 1, 1, 0, 'sk8-hi,high top,skate', 1),
('Vans Authentic', 'vans-authentic', 'The original classic. The Vans Authentic is a simple low top, lace-up with durable canvas upper, metal eyelets, and signature waffle outsole.', 6499.00, 5499.00, 15, 6, 5, 'Unisex', 95, 0, 1, 0, 'authentic,classic,canvas', 1);

-- Insert Product Images (using placeholder images)
INSERT INTO product_images (product_id, image_url, is_primary, display_order) VALUES
-- Nike Air Max 270
(1, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=Nike+Air+Max+270', 1, 0),
(1, 'https://via.placeholder.com/600x600/F15BB5/FFFFFF?text=Air+Max+270+Side', 0, 1),
(1, 'https://via.placeholder.com/600x600/FEE440/000000?text=Air+Max+270+Back', 0, 2),

-- Nike Air Force 1
(2, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=Nike+Air+Force+1', 1, 0),
(2, 'https://via.placeholder.com/600x600/F15BB5/FFFFFF?text=Air+Force+1+Side', 0, 1),

-- Nike React Infinity Run
(3, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=Nike+React+Infinity', 1, 0),

-- Nike Blazer Mid
(4, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=Nike+Blazer+Mid', 1, 0),

-- Adidas Ultraboost 22
(5, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=Adidas+Ultraboost+22', 1, 0),
(5, 'https://via.placeholder.com/600x600/F15BB5/FFFFFF?text=Ultraboost+22+Side', 0, 1),

-- Adidas Stan Smith
(6, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=Adidas+Stan+Smith', 1, 0),

-- Adidas Superstar
(7, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=Adidas+Superstar', 1, 0),

-- Adidas NMD R1
(8, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=Adidas+NMD+R1', 1, 0),

-- Puma RS-X
(9, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=Puma+RS-X', 1, 0),

-- Puma Suede Classic
(10, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=Puma+Suede+Classic', 1, 0),

-- Puma Velocity Nitro
(11, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=Puma+Velocity+Nitro', 1, 0),

-- New Balance Fresh Foam 1080
(12, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=NB+Fresh+Foam+1080', 1, 0),

-- New Balance 574
(13, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=New+Balance+574', 1, 0),

-- New Balance 990v5
(14, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=New+Balance+990v5', 1, 0),

-- Converse Chuck Taylor
(15, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=Chuck+Taylor+All+Star', 1, 0),

-- Converse Chuck 70
(16, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=Converse+Chuck+70', 1, 0),

-- Vans Old Skool
(17, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=Vans+Old+Skool', 1, 0),

-- Vans Sk8-Hi
(18, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=Vans+Sk8-Hi', 1, 0),

-- Vans Authentic
(19, 'https://via.placeholder.com/600x600/9B5DE5/FFFFFF?text=Vans+Authentic', 1, 0);

-- Insert Product Sizes (US sizes)
INSERT INTO product_sizes (product_id, size, stock) VALUES
-- Sizes for all products (US 7-12)
(1, 'US 7', 8), (1, 'US 8', 12), (1, 'US 9', 15), (1, 'US 10', 10), (1, 'US 11', 5), (1, 'US 12', 3),
(2, 'US 7', 12), (2, 'US 8', 18), (2, 'US 9', 20), (2, 'US 10', 15), (2, 'US 11', 8), (2, 'US 12', 5),
(3, 'US 7', 6), (3, 'US 8', 10), (3, 'US 9', 12), (3, 'US 10', 8), (3, 'US 11', 4), (3, 'US 12', 2),
(4, 'US 7', 10), (4, 'US 8', 15), (4, 'US 9', 18), (4, 'US 10', 12), (4, 'US 11', 6), (4, 'US 12', 4),
(5, 'US 7', 6), (5, 'US 8', 10), (5, 'US 9', 12), (5, 'US 10', 8), (5, 'US 11', 4), (5, 'US 12', 2),
(6, 'US 7', 15), (6, 'US 8', 22), (6, 'US 9', 25), (6, 'US 10', 18), (6, 'US 11', 10), (6, 'US 12', 6),
(7, 'US 7', 12), (7, 'US 8', 20), (7, 'US 9', 22), (7, 'US 10', 16), (7, 'US 11', 8), (7, 'US 12', 5),
(8, 'US 7', 8), (8, 'US 8', 14), (8, 'US 9', 16), (8, 'US 10', 12), (8, 'US 11', 6), (8, 'US 12', 3),
(9, 'US 7', 10), (9, 'US 8', 15), (9, 'US 9', 20), (9, 'US 10', 12), (9, 'US 11', 6), (9, 'US 12', 4),
(10, 'US 7', 18), (10, 'US 8', 25), (10, 'US 9', 28), (10, 'US 10', 20), (10, 'US 11', 12), (10, 'US 12', 8),
(11, 'US 7', 7), (11, 'US 8', 12), (11, 'US 9', 14), (11, 'US 10', 10), (11, 'US 11', 5), (11, 'US 12', 3),
(12, 'US 7', 5), (12, 'US 8', 8), (12, 'US 9', 12), (12, 'US 10', 8), (12, 'US 11', 4), (12, 'US 12', 2),
(13, 'US 7', 12), (13, 'US 8', 18), (13, 'US 9', 20), (13, 'US 10', 14), (13, 'US 11', 8), (13, 'US 12', 5),
(14, 'US 7', 4), (14, 'US 8', 8), (14, 'US 9', 10), (14, 'US 10', 6), (14, 'US 11', 3), (14, 'US 12', 2),
(15, 'US 7', 20), (15, 'US 8', 28), (15, 'US 9', 30), (15, 'US 10', 22), (15, 'US 11', 15), (15, 'US 12', 10),
(16, 'US 7', 14), (16, 'US 8', 20), (16, 'US 9', 24), (16, 'US 10', 18), (16, 'US 11', 10), (16, 'US 12', 6),
(17, 'US 7', 15), (17, 'US 8', 22), (17, 'US 9', 25), (17, 'US 10', 18), (17, 'US 11', 12), (17, 'US 12', 8),
(18, 'US 7', 10), (18, 'US 8', 16), (18, 'US 9', 20), (18, 'US 10', 14), (18, 'US 11', 8), (18, 'US 12', 5),
(19, 'US 7', 18), (19, 'US 8', 25), (19, 'US 9', 28), (19, 'US 10', 20), (19, 'US 11', 14), (19, 'US 12', 10);

-- Insert Product Colors
INSERT INTO product_colors (product_id, color_name, color_code) VALUES
(1, 'Black', '#000000'), (1, 'White', '#FFFFFF'), (1, 'Red', '#FF0000'), (1, 'Blue', '#0000FF'),
(2, 'White', '#FFFFFF'), (2, 'Black', '#000000'), (2, 'Triple White', '#F5F5F5'),
(3, 'Black', '#000000'), (3, 'White', '#FFFFFF'), (3, 'Blue', '#0066CC'),
(4, 'Black', '#000000'), (4, 'White', '#FFFFFF'), (4, 'Navy', '#000080'),
(5, 'Core Black', '#000000'), (5, 'Cloud White', '#F5F5F5'), (5, 'Grey', '#808080'),
(6, 'White/Green', '#FFFFFF'), (6, 'White/Navy', '#FFFFFF'), (6, 'All White', '#FFFFFF'),
(7, 'White/Black', '#FFFFFF'), (7, 'All Black', '#000000'), (7, 'White/Gold', '#FFFFFF'),
(8, 'Black', '#000000'), (8, 'White', '#FFFFFF'), (8, 'Grey', '#808080'),
(9, 'Multi', '#FF6B6B'), (9, 'Black', '#000000'), (9, 'White', '#FFFFFF'),
(10, 'Black', '#000000'), (10, 'Navy', '#000080'), (10, 'Red', '#FF0000'),
(11, 'Black', '#000000'), (11, 'White', '#FFFFFF'), (11, 'Blue', '#0066CC'),
(12, 'Black', '#000000'), (12, 'White', '#FFFFFF'), (12, 'Grey', '#808080'),
(13, 'Grey', '#808080'), (13, 'Navy', '#000080'), (13, 'Black', '#000000'),
(14, 'Grey', '#808080'), (14, 'Navy', '#000080'), (14, 'Black', '#000000'),
(15, 'Black', '#000000'), (15, 'White', '#FFFFFF'), (15, 'Red', '#FF0000'), (15, 'Navy', '#000080'),
(16, 'Black', '#000000'), (16, 'White', '#FFFFFF'), (16, 'Parchment', '#F5E6D3'),
(17, 'Black/White', '#000000'), (17, 'Navy', '#000080'), (17, 'All Black', '#000000'),
(18, 'Black/White', '#000000'), (18, 'All Black', '#000000'), (18, 'Navy', '#000080'),
(19, 'Black', '#000000'), (19, 'White', '#FFFFFF'), (19, 'Navy', '#000080'), (19, 'Red', '#FF0000');

-- Sample Reviews
INSERT INTO reviews (product_id, user_id, rating, title, comment, is_verified_purchase, is_approved) VALUES
(1, 1, 5, 'Amazing comfort!', 'These shoes are incredibly comfortable. The Air Max cushioning is perfect for all-day wear.', 1, 1),
(1, 1, 4, 'Great shoes', 'Love the design and comfort. Slightly pricey but worth it.', 1, 1),
(5, 1, 5, 'Best running shoes ever', 'The Boost technology is incredible. My feet feel great even after long runs.', 1, 1),
(6, 1, 5, 'Classic and timeless', 'You can never go wrong with Stan Smiths. Clean, simple, and goes with everything.', 1, 1),
(15, 1, 4, 'Iconic sneaker', 'Chuck Taylors are a must-have. Comfortable and stylish.', 1, 1);

-- Note: To create an admin user, first register a user through the API, then run:
-- INSERT INTO admins (user_id, role) VALUES (1, 'admin');
-- Replace 1 with the actual user ID

SELECT 'Sample data inserted successfully!' as message;
SELECT 'Total Brands: ' || COUNT(*) as count FROM brands;
SELECT 'Total Categories: ' || COUNT(*) as count FROM categories;
SELECT 'Total Products: ' || COUNT(*) as count FROM products;
SELECT 'Total Product Images: ' || COUNT(*) as count FROM product_images;
SELECT 'Total Product Sizes: ' || COUNT(*) as count FROM product_sizes;
SELECT 'Total Product Colors: ' || COUNT(*) as count FROM product_colors;
