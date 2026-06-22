-- ================================================
-- LuxeStep Platform Upgrade Migration Script
-- Upgrading from Shoe-Only to Multi-Category Fashion Marketplace
-- ================================================

-- IMPORTANT: Backup your database before running this script!
-- cp backend/database/ecommerce.db backend/database/ecommerce.backup.db

BEGIN TRANSACTION;

-- ================================================
-- STEP 1: Add new categories for fashion products
-- ================================================

-- Update existing categories to include product_type
ALTER TABLE categories ADD COLUMN product_type TEXT DEFAULT 'shoe';
ALTER TABLE categories ADD COLUMN parent_category TEXT;
ALTER TABLE categories ADD COLUMN display_order INTEGER DEFAULT 0;
ALTER TABLE categories ADD COLUMN icon TEXT;

-- Insert new main product categories
INSERT INTO categories (name, slug, description, product_type, display_order, is_active) VALUES
-- Bags
('Backpacks', 'backpacks', 'Stylish and functional backpacks for everyday use', 'bag', 10, 1),
('Travel Bags', 'travel-bags', 'Durable travel bags and luggage', 'bag', 11, 1),
('Laptop Bags', 'laptop-bags', 'Professional laptop bags and cases', 'bag', 12, 1),
('Sports Bags', 'sports-bags', 'Athletic and gym bags', 'bag', 13, 1),

-- Handbags
('Tote Bags', 'tote-bags', 'Spacious tote bags for shopping and daily use', 'handbag', 20, 1),
('Shoulder Bags', 'shoulder-bags', 'Elegant shoulder bags and purses', 'handbag', 21, 1),
('Crossbody Bags', 'crossbody-bags', 'Convenient crossbody bags', 'handbag', 22, 1),
('Clutches', 'clutches', 'Stylish clutches for special occasions', 'handbag', 23, 1),
('Designer Handbags', 'designer-handbags', 'Luxury designer handbags', 'handbag', 24, 1),

-- Fashion Accessories
('Wallets', 'wallets', 'Leather wallets and cardholders', 'accessory', 30, 1),
('Belts', 'belts', 'Designer and casual belts', 'accessory', 31, 1),
('Sunglasses', 'sunglasses', 'Trendy and designer sunglasses', 'accessory', 32, 1),
('Watches', 'watches', 'Fashion and luxury watches', 'accessory', 33, 1),
('Jewelry', 'jewelry', 'Fashion jewelry and accessories', 'accessory', 34, 1);

-- Update existing shoe categories with product_type
UPDATE categories SET product_type = 'shoe' WHERE id <= 6;
UPDATE categories SET display_order = id WHERE id <= 6;

-- ================================================
-- STEP 2: Create subcategories table
-- ================================================

CREATE TABLE IF NOT EXISTS subcategories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    is_active INTEGER DEFAULT 1,
    display_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

-- ================================================
-- STEP 3: Expand products table with new fields
-- ================================================

-- Add new columns to products table
ALTER TABLE products ADD COLUMN subcategory_id INTEGER;
ALTER TABLE products ADD COLUMN product_type TEXT DEFAULT 'shoe';
ALTER TABLE products ADD COLUMN material TEXT;
ALTER TABLE products ADD COLUMN dimensions TEXT;
ALTER TABLE products ADD COLUMN bag_type TEXT;
ALTER TABLE products ADD COLUMN accessory_type TEXT;
ALTER TABLE products ADD COLUMN is_trending INTEGER DEFAULT 0;
ALTER TABLE products ADD COLUMN featured_rank INTEGER DEFAULT 0;
ALTER TABLE products ADD COLUMN capacity TEXT;
ALTER TABLE products ADD COLUMN strap_details TEXT;
ALTER TABLE products ADD COLUMN style TEXT;

-- Update existing products with product_type = 'shoe'
UPDATE products SET product_type = 'shoe' WHERE product_type IS NULL;

-- ================================================
-- STEP 4: Create product_materials table
-- ================================================

CREATE TABLE IF NOT EXISTS product_materials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    material_name TEXT NOT NULL,
    material_type TEXT, -- primary, secondary, lining, etc.
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- ================================================
-- STEP 5: Create product_dimensions table
-- ================================================

CREATE TABLE IF NOT EXISTS product_dimensions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    length REAL,
    width REAL,
    height REAL,
    weight REAL,
    unit TEXT DEFAULT 'cm', -- cm, inches
    weight_unit TEXT DEFAULT 'kg', -- kg, lbs
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- ================================================
-- STEP 6: Add new brands for fashion products
-- ================================================

INSERT INTO brands (name, slug, description, is_active) VALUES
('Gucci', 'gucci', 'Italian luxury fashion and leather goods brand', 1),
('Louis Vuitton', 'louis-vuitton', 'French luxury fashion house and company', 1),
('Charles & Keith', 'charles-keith', 'Singaporean fashion accessories brand', 1),
('Coach', 'coach', 'American luxury fashion house', 1),
('Michael Kors', 'michael-kors', 'American luxury fashion brand', 1),
('Zara', 'zara', 'Spanish fast-fashion retailer', 1),
('H&M', 'hm', 'Swedish multinational retail company', 1),
('Forever 21', 'forever-21', 'American fast fashion retailer', 1);

-- ================================================
-- STEP 7: Create product_features table (for bags/accessories)
-- ================================================

CREATE TABLE IF NOT EXISTS product_features (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    feature_name TEXT NOT NULL,
    feature_value TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- ================================================
-- STEP 8: Update indexes for performance
-- ================================================

CREATE INDEX IF NOT EXISTS idx_products_type ON products(product_type);
CREATE INDEX IF NOT EXISTS idx_products_trending ON products(is_trending);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured_rank);
CREATE INDEX IF NOT EXISTS idx_products_subcategory ON products(subcategory_id);
CREATE INDEX IF NOT EXISTS idx_categories_type ON categories(product_type);

-- ================================================
-- STEP 9: Create product_type_specific_details table
-- ================================================

CREATE TABLE IF NOT EXISTS product_type_details (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    detail_key TEXT NOT NULL,
    detail_value TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- ================================================
-- STEP 10: Verify migration
-- ================================================

-- Check if new columns exist
SELECT 'Checking new product columns...' as status;
PRAGMA table_info(products);

-- Check if new tables exist
SELECT 'Checking new tables...' as status;
SELECT name FROM sqlite_master WHERE type='table' ORDER BY name;

-- Check brands count
SELECT 'Total brands: ' || COUNT(*) as info FROM brands;

-- Check categories count
SELECT 'Total categories: ' || COUNT(*) as info FROM categories;

-- ================================================
-- MIGRATION COMPLETE
-- ================================================

SELECT '========================================' as '';
SELECT 'MIGRATION COMPLETED SUCCESSFULLY!' as '';
SELECT '========================================' as '';
SELECT '' as '';
SELECT 'New Features Added:' as '';
SELECT '- Multi-category product support (shoes, bags, handbags, accessories)' as '';
SELECT '- 8 new fashion brands' as '';
SELECT '- 14 new product categories' as '';
SELECT '- Product materials tracking' as '';
SELECT '- Product dimensions tracking' as '';
SELECT '- Trending and featured products' as '';
SELECT '- Product-type specific details' as '';
SELECT '' as '';
SELECT 'Next Steps:' as '';
SELECT '1. Load fashion sample data: sqlite3 backend/database/ecommerce.db < backend/database/fashion-sample-data.sql' as '';
SELECT '2. Restart backend server: cd backend && npm start' as '';
SELECT '3. Test the upgraded platform' as '';
SELECT '========================================' as '';

COMMIT;
