-- Inspect the actual database schema to understand table structures
-- This will help us debug the category 18 product count issue

-- Check what tables exist
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;

-- Check the structure of the categories table
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns 
WHERE table_name = 'categories' 
ORDER BY ordinal_position;

-- Check the structure of the products table
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns 
WHERE table_name = 'products' 
ORDER BY ordinal_position;

-- Check the structure of the product_categories_link table
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns 
WHERE table_name = 'product_categories_link' 
ORDER BY ordinal_position;

-- Check if category 18 exists (without assuming column names)
SELECT * FROM categories WHERE id = 18 LIMIT 1;

-- Count direct product links to category 18
SELECT COUNT(*) as direct_product_count 
FROM product_categories_link 
WHERE category_id = 18;

-- Show sample data from product_categories_link for category 18
SELECT * FROM product_categories_link 
WHERE category_id = 18 
LIMIT 5;
