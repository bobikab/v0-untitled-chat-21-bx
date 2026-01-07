-- Check what tables exist in the database
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;

-- Check if specific linking tables exist
SELECT 
  CASE WHEN EXISTS (
    SELECT 1 FROM information_schema.tables 
    WHERE table_schema = 'public' AND table_name = 'product_categories_links'
  ) THEN true ELSE false END as product_categories_links_exists,
  CASE WHEN EXISTS (
    SELECT 1 FROM information_schema.tables 
    WHERE table_schema = 'public' AND table_name = 'product_category_links'
  ) THEN true ELSE false END as product_category_links_exists;

-- Check categories table structure
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_schema = 'public' AND table_name = 'categories'
ORDER BY ordinal_position;

-- Show sample categories data
SELECT id, name, parent_id 
FROM categories 
ORDER BY parent_id NULLS FIRST, name 
LIMIT 20;
