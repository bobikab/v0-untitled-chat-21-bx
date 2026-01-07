-- Debug script to check product status for category 18 products
-- This will help identify why products aren't showing up despite being linked

-- Check the status distribution of products linked to category 18
SELECT 
    p.status,
    COUNT(*) as product_count,
    CASE 
        WHEN p.status IN (0, 1, 2) THEN 'VISIBLE'
        ELSE 'HIDDEN'
    END as visibility
FROM products p
INNER JOIN product_categories_link pcl ON p.id = pcl.product_id
WHERE pcl.category_id = 18
GROUP BY p.status
ORDER BY p.status;

-- Show sample products with their status
SELECT 
    p.id,
    p.original_id,
    p.reference_number,
    p.product_code,
    p.status,
    pt.name as product_name,
    CASE 
        WHEN p.status IN (0, 1, 2) THEN 'VISIBLE'
        ELSE 'HIDDEN'
    END as visibility
FROM products p
INNER JOIN product_categories_link pcl ON p.id = pcl.product_id
LEFT JOIN product_translations pt ON p.id = pt.product_id AND pt.language_code = 'bg'
WHERE pcl.category_id = 18
ORDER BY p.id
LIMIT 10;

-- Count visible vs hidden products
SELECT 
    CASE 
        WHEN p.status IN (0, 1, 2) THEN 'VISIBLE'
        ELSE 'HIDDEN'
    END as visibility,
    COUNT(*) as count
FROM products p
INNER JOIN product_categories_link pcl ON p.id = pcl.product_id
WHERE pcl.category_id = 18
GROUP BY CASE WHEN p.status IN (0, 1, 2) THEN 'VISIBLE' ELSE 'HIDDEN' END;
