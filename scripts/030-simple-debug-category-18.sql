-- Debug script for Category 18 (Batch 11) product count discrepancy
-- This script will help identify why the count shows 500 but no products display

-- 1. Check if category 18 exists
SELECT 'Category 18 Info:' as debug_section;
SELECT id, name, parent_id, product_count 
FROM categories 
WHERE id = 18;

-- 2. Check direct product links to category 18
SELECT 'Direct Product Links to Category 18:' as debug_section;
SELECT COUNT(*) as direct_product_count
FROM product_categories_link 
WHERE category_id = 18;

-- 3. Show sample products linked to category 18
SELECT 'Sample Products Linked to Category 18:' as debug_section;
SELECT p.id, p.name, p.active
FROM products p
JOIN product_categories_link pcl ON p.id = pcl.product_id
WHERE pcl.category_id = 18
LIMIT 5;

-- 4. Check if category 18 has subcategories
SELECT 'Subcategories of Category 18:' as debug_section;
SELECT id, name, product_count
FROM categories 
WHERE parent_id = 18;

-- 5. Count products in subcategories of category 18
SELECT 'Products in Subcategories of Category 18:' as debug_section;
SELECT c.id, c.name, COUNT(pcl.product_id) as product_count
FROM categories c
LEFT JOIN product_categories_link pcl ON c.id = pcl.category_id
WHERE c.parent_id = 18
GROUP BY c.id, c.name;

-- 6. Check the product_categories_link table structure
SELECT 'Product Categories Link Table Sample:' as debug_section;
SELECT * FROM product_categories_link LIMIT 10;

-- 7. Check if products linked to category 18 are active
SELECT 'Active vs Inactive Products in Category 18:' as debug_section;
SELECT p.active, COUNT(*) as count
FROM products p
JOIN product_categories_link pcl ON p.id = pcl.product_id
WHERE pcl.category_id = 18
GROUP BY p.active;
