-- ================================================
-- LuxeStep Fashion Sample Data
-- Sample products for bags, handbags, and accessories
-- ================================================

BEGIN TRANSACTION;

-- ================================================
-- BAGS CATEGORY PRODUCTS
-- ================================================

-- Backpacks (category_id = 7)
INSERT INTO products (name, slug, description, price, discount_price, discount_percentage, brand_id, category_id, product_type, gender, stock_quantity, is_featured, is_trending, is_new_arrival, tags, is_active, material, dimensions, capacity) VALUES
('Nike Heritage Backpack', 'nike-heritage-backpack', 'Classic Nike backpack with spacious main compartment and multiple pockets. Perfect for everyday use with padded shoulder straps.', 4999.00, 3999.00, 20, 1, 7, 'bag', 'Unisex', 80, 1, 1, 1, 'backpack,nike,school,casual', 1, 'Polyester', '45cm x 30cm x 15cm', '25L'),
('Adidas Classic Backpack', 'adidas-classic-backpack', 'Durable Adidas backpack featuring the iconic 3-stripes design. Multiple compartments for organization.', 5499.00, NULL, 0, 2, 7, 'bag', 'Unisex', 75, 1, 1, 1, 'backpack,adidas,sports', 1, 'Recycled Polyester', '48cm x 32cm x 18cm', '30L'),
('Puma Deck Backpack', 'puma-deck-backpack', 'Sleek and modern Puma backpack with laptop compartment. Ideal for work and travel.', 6999.00, 5999.00, 14, 3, 7, 'bag', 'Unisex', 60, 0, 1, 1, 'backpack,puma,laptop', 1, 'Nylon', '46cm x 31cm x 16cm', '28L'),

-- Travel Bags (category_id = 8)
('Nike Duffel Bag', 'nike-duffel-bag', 'Large capacity Nike duffel bag perfect for gym and weekend trips. Water-resistant material.', 7999.00, 6499.00, 19, 1, 8, 'bag', 'Unisex', 45, 1, 1, 1, 'duffel,nike,travel,gym', 1, 'Polyester', '60cm x 30cm x 30cm', '50L'),
('Adidas Team Bag', 'adidas-team-bag', 'Spacious Adidas team bag with multiple compartments. Perfect for sports and travel.', 8999.00, NULL, 0, 2, 8, 'bag', 'Unisex', 40, 1, 0, 1, 'duffel,adidas,sports', 1, 'Polyester', '65cm x 32cm x 32cm', '60L'),

-- Laptop Bags (category_id = 9)
('Puma Laptop Backpack', 'puma-laptop-backpack', 'Professional laptop backpack with padded compartment for 15.6" laptops. Multiple organizer pockets.', 8999.00, 7499.00, 17, 3, 9, 'bag', 'Unisex', 50, 1, 1, 1, 'laptop,backpack,work', 1, 'Nylon', '45cm x 32cm x 15cm', '25L');

-- ================================================
-- HANDBAGS CATEGORY PRODUCTS
-- ================================================

-- Tote Bags (category_id = 10)
INSERT INTO products (name, slug, description, price, discount_price, discount_percentage, brand_id, category_id, product_type, gender, stock_quantity, is_featured, is_trending, is_new_arrival, tags, is_active, material, dimensions, style) VALUES
('Charles & Keith Classic Tote', 'charles-keith-classic-tote', 'Elegant leather tote bag with gold-tone hardware. Spacious interior perfect for daily essentials.', 12999.00, 10999.00, 15, 11, 10, 'handbag', 'Women', 35, 1, 1, 1, 'tote,leather,elegant', 1, 'Genuine Leather', '40cm x 30cm x 15cm', 'Classic'),
('Zara Structured Tote', 'zara-structured-tote', 'Modern structured tote bag with zip closure. Perfect for work and shopping.', 8999.00, 6999.00, 22, 14, 10, 'handbag', 'Women', 50, 1, 1, 1, 'tote,structured,work', 1, 'Faux Leather', '38cm x 28cm x 12cm', 'Modern'),
('Coach Town Tote', 'coach-town-tote', 'Luxury Coach tote bag in signature coated canvas. Multiple pockets for organization.', 24999.00, NULL, 0, 12, 10, 'handbag', 'Women', 20, 1, 1, 1, 'tote,coach,luxury', 1, 'Coated Canvas & Leather', '42cm x 29cm x 14cm', 'Designer'),

-- Shoulder Bags (category_id = 11)
('Michael Kors Jet Set', 'michael-kors-jet-set', 'Iconic Michael Kors crossbody bag with signature logo. Adjustable strap and multiple card slots.', 19999.00, 16999.00, 15, 13, 11, 'handbag', 'Women', 30, 1, 1, 1, 'shoulder,michael kors,crossbody', 1, 'Saffiano Leather', '23cm x 15cm x 5cm', 'Luxury'),
('Charles & Keith Chain Bag', 'charles-keith-chain-bag', 'Chic shoulder bag with chain strap. Compact yet spacious design.', 9999.00, 7999.00, 20, 11, 11, 'handbag', 'Women', 45, 1, 1, 1, 'shoulder,chain,evening', 1, 'Faux Leather', '22cm x 14cm x 7cm', 'Trendy'),
('Zara Mini Shoulder Bag', 'zara-mini-shoulder-bag', 'Trendy mini shoulder bag perfect for evenings out. Adjustable strap.', 5999.00, 4499.00, 25, 14, 11, 'handbag', 'Women', 60, 0, 1, 1, 'shoulder,mini,evening', 1, 'Synthetic', '20cm x 12cm x 6cm', 'Casual'),

-- Crossbody Bags (category_id = 12)
('Coach Camera Bag', 'coach-camera-bag', 'Compact Coach crossbody bag with signature turnlock. Perfect for hands-free convenience.', 21999.00, 18999.00, 14, 12, 12, 'handbag', 'Women', 25, 1, 1, 1, 'crossbody,coach,camera bag', 1, 'Pebble Leather', '20cm x 14cm x 6cm', 'Designer'),
('Charles & Keith Crossbody', 'charles-keith-crossbody', 'Versatile crossbody bag with adjustable strap. Multiple color options available.', 7999.00, 5999.00, 25, 11, 12, 'handbag', 'Women', 55, 1, 1, 1, 'crossbody,casual,daily', 1, 'Faux Leather', '24cm x 16cm x 7cm', 'Casual'),

-- Clutches (category_id = 13)
('Charles & Keith Evening Clutch', 'charles-keith-evening-clutch', 'Elegant evening clutch with crystal embellishments. Perfect for special occasions.', 6999.00, 4999.00, 29, 11, 13, 'handbag', 'Women', 40, 1, 1, 1, 'clutch,evening,party', 1, 'Satin', '25cm x 12cm x 5cm', 'Formal'),
('Zara Metallic Clutch', 'zara-metallic-clutch', 'Shimmery metallic clutch with chain strap. Detachable strap for versatility.', 4999.00, NULL, 0, 14, 13, 'handbag', 'Women', 50, 0, 1, 1, 'clutch,metallic,party', 1, 'Metallic Fabric', '23cm x 11cm x 4cm', 'Party'),

-- Designer Handbags (category_id = 14)
('Louis Vuitton Neverfull', 'louis-vuitton-neverfull', 'Iconic Louis Vuitton Neverfull tote in monogram canvas. Spacious and timeless design.', 149999.00, NULL, 0, 10, 14, 'handbag', 'Women', 10, 1, 1, 1, 'designer,louis vuitton,luxury,tote', 1, 'Monogram Canvas', '31cm x 29cm x 17cm', 'Luxury Designer'),
('Gucci Marmont Bag', 'gucci-marmont-bag', 'Luxury Gucci Marmont shoulder bag with iconic GG logo. Quilted leather design.', 129999.00, 119999.00, 8, 9, 14, 'handbag', 'Women', 8, 1, 1, 1, 'designer,gucci,luxury,shoulder', 1, 'Matelassé Leather', '26cm x 15cm x 7cm', 'Luxury Designer');

-- ================================================
-- FASHION ACCESSORIES PRODUCTS
-- ================================================

-- Wallets (category_id = 15)
INSERT INTO products (name, slug, description, price, discount_price, discount_percentage, brand_id, category_id, product_type, gender, stock_quantity, is_featured, is_trending, is_new_arrival, tags, is_active, material, dimensions, accessory_type) VALUES
('Coach Signature Wallet', 'coach-signature-wallet', 'Classic Coach wallet in signature coated canvas. Multiple card slots and zip coin pocket.', 8999.00, 7499.00, 17, 12, 15, 'accessory', 'Unisex', 60, 1, 1, 1, 'wallet,coach,leather', 1, 'Coated Canvas', '19cm x 10cm x 2cm', 'wallet'),
('Charles & Keith Card Holder', 'charles-keith-card-holder', 'Minimalist card holder with metallic logo. Holds up to 8 cards.', 2999.00, 1999.00, 33, 11, 15, 'accessory', 'Unisex', 100, 1, 1, 1, 'wallet,cardholder,mini', 1, 'Faux Leather', '11cm x 8cm x 1cm', 'cardholder'),
('Michael Kors Jet Set Wallet', 'michael-kors-jet-set-wallet', 'Saffiano leather wallet with MK logo. Zip-around design with multiple compartments.', 11999.00, NULL, 0, 13, 15, 'accessory', 'Unisex', 45, 0, 1, 1, 'wallet,michael kors,luxury', 1, 'Saffiano Leather', '19cm x 10cm x 2.5cm', 'wallet'),

-- Belts (category_id = 16)
('Gucci Double G Belt', 'gucci-double-g-belt', 'Iconic Gucci belt with Double G buckle. Italian leather construction.', 45999.00, NULL, 0, 9, 16, 'accessory', 'Unisex', 25, 1, 1, 1, 'belt,gucci,designer,luxury', 1, 'Leather', 'Width: 4cm', 'designer belt'),
('Coach Reversible Belt', 'coach-reversible-belt', 'Versatile reversible belt in signature leather. Two belts in one.', 12999.00, 10999.00, 15, 12, 16, 'accessory', 'Unisex', 40, 1, 0, 1, 'belt,coach,reversible', 1, 'Leather', 'Width: 3.5cm', 'casual belt'),
('Zara Leather Belt', 'zara-leather-belt', 'Classic leather belt with metal buckle. Available in multiple colors.', 3999.00, 2999.00, 25, 14, 16, 'accessory', 'Unisex', 80, 0, 1, 0, 'belt,leather,casual', 1, 'Genuine Leather', 'Width: 3cm', 'casual belt'),

-- Sunglasses (category_id = 17)
('Zara Aviator Sunglasses', 'zara-aviator-sunglasses', 'Classic aviator sunglasses with UV protection. Metal frame with gradient lenses.', 4999.00, 3499.00, 30, 14, 17, 'accessory', 'Unisex', 70, 1, 1, 1, 'sunglasses,aviator,summer', 1, 'Metal & Polycarbonate', 'Lens Width: 58mm', 'sunglasses'),
('H&M Cat Eye Sunglasses', 'hm-cat-eye-sunglasses', 'Trendy cat-eye sunglasses with polarized lenses. Fashion-forward design.', 2999.00, 1999.00, 33, 15, 17, 'accessory', 'Women', 90, 0, 1, 1, 'sunglasses,cat eye,fashion', 1, 'Plastic', 'Lens Width: 55mm', 'sunglasses'),
('Forever 21 Round Sunglasses', 'forever-21-round-sunglasses', 'Vintage-inspired round sunglasses. Lightweight and comfortable.', 1999.00, NULL, 0, 16, 17, 'accessory', 'Unisex', 100, 0, 1, 1, 'sunglasses,round,vintage', 1, 'Plastic', 'Lens Width: 50mm', 'sunglasses');

-- ================================================
-- PRODUCT IMAGES FOR NEW PRODUCTS
-- ================================================

-- Bags Images
INSERT INTO product_images (product_id, image_url, is_primary, display_order) VALUES
-- Nike Heritage Backpack (product 40)
(40, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop', 1, 0),
(40, 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&h=600&fit=crop', 0, 1),

-- Adidas Classic Backpack (product 41)
(41, 'https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=600&h=600&fit=crop', 1, 0),

-- Puma Deck Backpack (product 42)
(42, 'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=600&h=600&fit=crop', 1, 0),

-- Nike Duffel Bag (product 43)
(43, 'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600&h=600&fit=crop', 1, 0),

-- Adidas Team Bag (product 44)
(44, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop', 1, 0),

-- Puma Laptop Backpack (product 45)
(45, 'https://images.unsplash.com/photo-1585916420730-d7f95e942d43?w=600&h=600&fit=crop', 1, 0),

-- Handbags Images
-- Charles & Keith Classic Tote (product 46)
(46, 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=600&fit=crop', 1, 0),

-- Zara Structured Tote (product 47)
(47, 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=600&fit=crop', 1, 0),

-- Coach Town Tote (product 48)
(48, 'https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=600&h=600&fit=crop', 1, 0),

-- Michael Kors Jet Set (product 49)
(49, 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&h=600&fit=crop', 1, 0),

-- Charles & Keith Chain Bag (product 50)
(50, 'https://images.unsplash.com/photo-1590739225017-e8e16c44f604?w=600&h=600&fit=crop', 1, 0),

-- Zara Mini Shoulder Bag (product 51)
(51, 'https://images.unsplash.com/photo-1564422170194-896b89110ef8?w=600&h=600&fit=crop', 1, 0),

-- Coach Camera Bag (product 52)
(52, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=600&fit=crop', 1, 0),

-- Charles & Keith Crossbody (product 53)
(53, 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=600&fit=crop', 1, 0),

-- Charles & Keith Evening Clutch (product 54)
(54, 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&h=600&fit=crop', 1, 0),

-- Zara Metallic Clutch (product 55)
(55, 'https://images.unsplash.com/photo-1624687943971-e86af76d57de?w=600&h=600&fit=crop', 1, 0),

-- Louis Vuitton Neverfull (product 56)
(56, 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=600&fit=crop', 1, 0),

-- Gucci Marmont Bag (product 57)
(57, 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=600&fit=crop', 1, 0),

-- Accessories Images
-- Coach Signature Wallet (product 58)
(58, 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=600&fit=crop', 1, 0),

-- Charles & Keith Card Holder (product 59)
(59, 'https://images.unsplash.com/photo-1583909575476-a30c7d960465?w=600&h=600&fit=crop', 1, 0),

-- Michael Kors Jet Set Wallet (product 60)
(60, 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=600&fit=crop', 1, 0),

-- Gucci Double G Belt (product 61)
(61, 'https://images.unsplash.com/photo-1624222247344-4b0c1c9e8c2f?w=600&h=600&fit=crop', 1, 0),

-- Coach Reversible Belt (product 62)
(62, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop', 1, 0),

-- Zara Leather Belt (product 63)
(63, 'https://images.unsplash.com/photo-1556382685-b3db7c6c533c?w=600&h=600&fit=crop', 1, 0),

-- Zara Aviator Sunglasses (product 64)
(64, 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop', 1, 0),

-- H&M Cat Eye Sunglasses (product 65)
(65, 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=600&fit=crop', 1, 0),

-- Forever 21 Round Sunglasses (product 66)
(66, 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=600&h=600&fit=crop', 1, 0);

-- ================================================
-- PRODUCT COLORS FOR NEW PRODUCTS
-- ================================================

INSERT INTO product_colors (product_id, color_name, color_code) VALUES
-- Backpacks
(40, 'Black', '#000000'), (40, 'Navy', '#000080'), (40, 'Grey', '#808080'),
(41, 'Black', '#000000'), (41, 'White', '#FFFFFF'), (41, 'Blue', '#0066CC'),
(42, 'Black', '#000000'), (42, 'Navy', '#000080'),

-- Travel Bags
(43, 'Black', '#000000'), (43, 'Red', '#FF0000'), (43, 'Grey', '#808080'),
(44, 'Black', '#000000'), (44, 'Navy', '#000080'),
(45, 'Black', '#000000'), (45, 'Grey', '#808080'),

-- Handbags
(46, 'Black', '#000000'), (46, 'Brown', '#8B4513'), (46, 'Beige', '#F5F5DC'),
(47, 'Black', '#000000'), (47, 'White', '#FFFFFF'), (47, 'Tan', '#D2B48C'),
(48, 'Brown', '#8B4513'), (48, 'Black', '#000000'),
(49, 'Black', '#000000'), (49, 'Brown', '#8B4513'), (49, 'Pink', '#FFC0CB'),
(50, 'Black', '#000000'), (50, 'Red', '#FF0000'), (50, 'White', '#FFFFFF'),
(51, 'Black', '#000000'), (51, 'Pink', '#FFC0CB'), (51, 'White', '#FFFFFF'),
(52, 'Black', '#000000'), (52, 'Brown', '#8B4513'),
(53, 'Black', '#000000'), (53, 'Tan', '#D2B48C'), (53, 'Pink', '#FFC0CB'),
(54, 'Gold', '#FFD700'), (54, 'Silver', '#C0C0C0'), (54, 'Black', '#000000'),
(55, 'Silver', '#C0C0C0'), (55, 'Gold', '#FFD700'),
(56, 'Monogram', '#8B4513'), (56, 'Damier', '#8B4513'),
(57, 'Black', '#000000'), (57, 'Red', '#FF0000'), (57, 'Pink', '#FFC0CB'),

-- Accessories
(58, 'Brown', '#8B4513'), (58, 'Black', '#000000'),
(59, 'Black', '#000000'), (59, 'Pink', '#FFC0CB'), (59, 'White', '#FFFFFF'),
(60, 'Brown', '#8B4513'), (60, 'Black', '#000000'),
(61, 'Black', '#000000'), (61, 'Brown', '#8B4513'),
(62, 'Black/Brown', '#000000'), (62, 'Navy/Tan', '#000080'),
(63, 'Black', '#000000'), (63, 'Brown', '#8B4513'), (63, 'Tan', '#D2B48C'),
(64, 'Gold/Green', '#FFD700'), (64, 'Silver/Grey', '#C0C0C0'),
(65, 'Black', '#000000'), (65, 'Tortoise', '#8B4513'),
(66, 'Black', '#000000'), (66, 'Brown', '#8B4513');

-- ================================================
-- PRODUCT REVIEWS FOR NEW PRODUCTS
-- ================================================

INSERT INTO reviews (product_id, user_id, rating, title, comment, is_verified_purchase, is_approved) VALUES
(40, 1, 5, 'Perfect everyday backpack', 'Love this Nike backpack! Super comfortable and has enough space for all my stuff.', 1, 1),
(41, 1, 5, 'Durable and stylish', 'Adidas quality is always top-notch. This backpack is perfect for gym and work.', 1, 1),
(46, 1, 5, 'Beautiful tote bag', 'This Charles & Keith tote is gorgeous! The leather quality is amazing and it holds everything I need.', 1, 1),
(48, 1, 5, 'Worth the investment', 'Coach never disappoints. This tote is classic, durable, and perfect for work.', 1, 1),
(49, 1, 5, 'My favorite bag', 'I get so many compliments on this Michael Kors bag. Love the size and quality.', 1, 1),
(52, 1, 4, 'Compact and elegant', 'Perfect size for essentials. The Coach quality is evident in every detail.', 1, 1),
(56, 1, 5, 'Iconic and spacious', 'The Louis Vuitton Neverfull is a classic for a reason. Absolutely love it!', 1, 1),
(57, 1, 5, 'Luxury at its finest', 'Gucci Marmont is stunning! The quilted leather is so soft and the bag is perfect.', 1, 1),
(58, 1, 5, 'Great wallet', 'Coach quality is excellent. This wallet has so many card slots and looks premium.', 1, 1),
(61, 1, 5, 'Iconic Gucci belt', 'The Double G belt is a statement piece. Quality leather and timeless design.', 1, 1),
(64, 1, 4, 'Stylish sunglasses', 'Love these aviators! They look great and provide good sun protection.', 1, 1);

-- ================================================
-- SUMMARY
-- ================================================

SELECT '========================================' as '';
SELECT 'FASHION SAMPLE DATA LOADED SUCCESSFULLY!' as '';
SELECT '========================================' as '';
SELECT '' as '';
SELECT 'New Products Added:' as '';
SELECT '- Bags: ' || (SELECT COUNT(*) FROM products WHERE product_type = 'bag') as stat;
SELECT '- Handbags: ' || (SELECT COUNT(*) FROM products WHERE product_type = 'handbag') as stat;
SELECT '- Accessories: ' || (SELECT COUNT(*) FROM products WHERE product_type = 'accessory') as stat;
SELECT '' as '';
SELECT 'Total Statistics:' as '';
SELECT '- Total Products: ' || COUNT(*) as stat FROM products;
SELECT '- Total Brands: ' || COUNT(*) as stat FROM brands;
SELECT '- Total Categories: ' || COUNT(*) as stat FROM categories;
SELECT '- Total Reviews: ' || COUNT(*) as stat FROM reviews;
SELECT '' as '';
SELECT 'Next Steps:' as '';
SELECT '1. Restart backend server: cd backend && npm start' as '';
SELECT '2. Open frontend: http://localhost:8000' as '';
SELECT '3. Browse all product categories!' as '';
SELECT '========================================' as '';

COMMIT;
