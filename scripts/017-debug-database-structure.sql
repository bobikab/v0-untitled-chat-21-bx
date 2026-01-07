-- Comprehensive database structure check
SELECT '=== DATABASE STRUCTURE DEBUG ===' as debug_info;

-- Check what tables exist
SELECT 'Tables in database:' as info;
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;

-- Check categories table structure and data
SELECT 'Categories table structure:' as info;
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_name = 'categories'
ORDER BY ordinal_position;

SELECT 'Sample categories data:' as info;
SELECT id, name, parent_id FROM categories ORDER BY id LIMIT 10;

SELECT 'Categories count:' as info, COUNT(*) as total FROM categories;

-- Check products table structure and data
SELECT 'Products table structure:' as info;
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_name = 'products'
ORDER BY ordinal_position;

SELECT 'Sample products data:' as info;
SELECT id, name, price, currency FROM products ORDER BY id LIMIT 5;

SELECT 'Products count:' as info, COUNT(*) as total FROM products;

-- Check product_images table if it exists
DO $$
BEGIN
    IF EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'product_images') THEN
        RAISE NOTICE 'product_images table exists';
        
        -- Show structure
        PERFORM column_name, data_type 
        FROM information_schema.columns
        WHERE table_name = 'product_images'
        ORDER BY ordinal_position;
        
        -- Show count
        PERFORM COUNT(*) FROM product_images;
    ELSE
        RAISE NOTICE 'product_images table does not exist';
    END IF;
END
$$;

-- Check product_categories_link table if it exists
DO $$
BEGIN
    IF EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'product_categories_link') THEN
        RAISE NOTICE 'product_categories_link table exists';
        
        -- Show structure
        PERFORM column_name, data_type 
        FROM information_schema.columns
        WHERE table_name = 'product_categories_link'
        ORDER BY ordinal_position;
        
        -- Show count and sample data
        PERFORM COUNT(*) FROM product_categories_link;
        PERFORM product_id, category_id FROM product_categories_link LIMIT 5;
    ELSE
        RAISE NOTICE 'product_categories_link table does not exist';
    END IF;
END
$$;

-- Test a simple query that the API would run
SELECT 'Testing API query:' as info;
SELECT 
    p.id,
    p.name,
    p.price,
    p.currency
FROM products p
WHERE p.id BETWEEN 1 AND 8
ORDER BY p.id
LIMIT 5;

SELECT 'Debug complete.' as status;
