-- Debug script for category 10 (Преносим Компютър) products
-- Check product status and visibility for products linked to category 10

-- 1. Check if category 10 exists
SELECT 'Category 10 Info:' as info;
SELECT id, name, parent_id 
FROM categories 
WHERE id = 10;

-- 2. Count products linked to category 10
SELECT 'Product count for category 10:' as info;
SELECT COUNT(*) as total_products
FROM product_categories_link 
WHERE category_id = 10;

-- 3. Check status distribution of products in category 10
SELECT 'Product status distribution for category 10:' as info;
SELECT 
    p.status,
    p.visibility,
    COUNT(*) as count
FROM products p
INNER JOIN product_categories_link pcl ON p.id = pcl.product_id
WHERE pcl.category_id = 10
GROUP BY p.status, p.visibility
ORDER BY count DESC;

-- 4. Show sample products with their status
SELECT 'Sample products in category 10:' as info;
SELECT 
    p.id,
    p.name,
    p.status,
    p.visibility
FROM products p
INNER JOIN product_categories_link pcl ON p.id = pcl.product_id
WHERE pcl.category_id = 10
LIMIT 10;

-- 5. Count products with valid status (0, 1, 2)
SELECT 'Products with valid status (0, 1, 2) in category 10:' as info;
SELECT COUNT(*) as valid_status_products
FROM products p
INNER JOIN product_categories_link pcl ON p.id = pcl.product_id
WHERE pcl.category_id = 10
AND p.status IN (0, 1, 2);
