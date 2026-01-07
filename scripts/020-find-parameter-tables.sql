-- Find all tables that might contain parameter data
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND (table_name LIKE '%param%' OR table_name LIKE '%filter%' OR table_name LIKE '%attribute%')
ORDER BY table_name;

-- List all tables in your database
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;

-- Check if there are any tables with 'specification' or 'property' in the name
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND (table_name LIKE '%spec%' OR table_name LIKE '%prop%' OR table_name LIKE '%feature%')
ORDER BY table_name;
