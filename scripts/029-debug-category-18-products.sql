-- Debug script to check products for category ID 18 (Batch 11)

-- First, let's check if category ID 18 exists
SELECT 'Category 18 details:' as debug_section;
SELECT id, name, parent_id FROM categories WHERE id = 18;

-- Check if there are any products linked to category 18 directly
SELECT 'Direct products linked to category 18:' as debug_section;
SELECT COUNT(*) as direct_product_count 
FROM product_categories_link 
WHERE category_id = 18;

-- Check if category 18 has any subcategories
SELECT 'Subcategories of category 18:' as debug_section;
SELECT id, name, parent_id FROM categories WHERE parent_id = 18;

-- Get all subcategory IDs recursively for category 18
WITH RECURSIVE subcategory_tree AS (
  -- Base case: start with category 18
  SELECT id, name, parent_id, 0 as level
  FROM categories 
  WHERE id = 18
  
  UNION ALL
  
  -- Recursive case: find children of current categories
  SELECT c.id, c.name, c.parent_id, st.level + 1
  FROM categories c
  INNER JOIN subcategory_tree st ON c.parent_id = st.id
)
SELECT 'All categories in tree for category 18:' as debug_section;
SELECT * FROM subcategory_tree ORDER BY level, id;

-- Count products in all subcategories of category 18
WITH RECURSIVE subcategory_tree AS (
  SELECT id FROM categories WHERE id = 18
  UNION ALL
  SELECT c.id FROM categories c
  INNER JOIN subcategory_tree st ON c.parent_id = st.id
)
SELECT 'Total products in category 18 and all subcategories:' as debug_section;
SELECT COUNT(DISTINCT pcl.product_id) as total_product_count
FROM product_categories_link pcl
WHERE pcl.category_id IN (SELECT id FROM subcategory_tree);

-- Show some sample products if they exist
WITH RECURSIVE subcategory_tree AS (
  SELECT id FROM categories WHERE id = 18
  UNION ALL
  SELECT c.id FROM categories c
  INNER JOIN subcategory_tree st ON c.parent_id = st.id
)
SELECT 'Sample products from category 18 tree (first 5):' as debug_section;
SELECT DISTINCT p.id, p.product_code, p.price_with_vat, pcl.category_id
FROM products p
INNER JOIN product_categories_link pcl ON p.id = pcl.product_id
WHERE pcl.category_id IN (SELECT id FROM subcategory_tree)
LIMIT 5;

-- Check the categories-links calculation logic
SELECT 'Categories with their direct product counts:' as debug_section;
SELECT 
  c.id,
  c.name,
  COUNT(DISTINCT pcl.product_id) as direct_products
FROM categories c
LEFT JOIN product_categories_link pcl ON c.id = pcl.category_id
WHERE c.id = 18 OR c.parent_id = 18
GROUP BY c.id, c.name
ORDER BY c.id;
