-- Check the structure of the products table
SELECT 'Products table columns:' as info;

SELECT 
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_name = 'products'
ORDER BY ordinal_position;

SELECT 'Sample products data (all columns):' as info;

SELECT * FROM products LIMIT 3;

SELECT 'Columns that might contain product names:' as info;
