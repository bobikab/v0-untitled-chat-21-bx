-- Debug script for category 18 (Batch 11) - basic table examination
-- This script examines the basic structure and data without assuming column names

-- 1. Check if category 18 exists and show its basic info
SELECT 'Category 18 basic info:' as debug_step;
SELECT * FROM categories WHERE id = 18;

-- 2. Show the structure of the categories table
SELECT 'Categories table structure:' as debug_step;
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'categories' 
ORDER BY ordinal_position;

-- 3. Check product_categories_link table structure
SELECT 'Product categories link table structure:' as debug_step;
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'product_categories_link' 
ORDER BY ordinal_position;

-- 4. Count direct product links to category 18
SELECT 'Direct product links to category 18:' as debug_step;
SELECT COUNT(*) as direct_product_count 
FROM product_categories_link 
WHERE category_id = 18;

-- 5. Show sample product links for category 18
SELECT 'Sample product links for category 18:' as debug_step;
SELECT pcl.*, p.name as product_name
FROM product_categories_link pcl
LEFT JOIN products p ON pcl.product_id = p.id
WHERE pcl.category_id = 18
LIMIT 5;

-- 6. Check if category 18 has any subcategories
SELECT 'Subcategories of category 18:' as debug_step;
SELECT id, name, parent_id 
FROM categories 
WHERE parent_id = 18;

-- 7. Show all available tables to understand the database structure
SELECT 'Available tables:' as debug_step;
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;
