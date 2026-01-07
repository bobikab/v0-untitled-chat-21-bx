SELECT 'Products linked to category 10:' as info;
SELECT 
    p.id,
    p.status,
    pcl.category_id
FROM products p
INNER JOIN product_categories_link pcl ON p.id = pcl.product_id
WHERE pcl.category_id = 10
LIMIT 10;

SELECT 'Status distribution for category 10 products:' as info;
SELECT 
    p.status,
    COUNT(*) as count
FROM products p
INNER JOIN product_categories_link pcl ON p.id = pcl.product_id
WHERE pcl.category_id = 10
GROUP BY p.status;

SELECT 'Products with valid status (0,1,2) in category 10:' as info;
SELECT COUNT(*) as valid_products_count
FROM products p
INNER JOIN product_categories_link pcl ON p.id = pcl.product_id
WHERE pcl.category_id = 10
AND p.status IN (0, 1, 2);
