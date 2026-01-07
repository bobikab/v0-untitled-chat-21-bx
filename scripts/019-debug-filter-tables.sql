-- Debug script to check the actual structure of filter-related tables

-- Check parameters table structure
SELECT column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_name = 'parameters' 
ORDER BY ordinal_position;

-- Check parameter_options table structure  
SELECT column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_name = 'parameter_options' 
ORDER BY ordinal_position;

-- Check parameter_translations table structure (if it exists)
SELECT column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_name = 'parameter_translations' 
ORDER BY ordinal_position;

-- Check manufacturers table structure
SELECT column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_name = 'manufacturers' 
ORDER BY ordinal_position;

-- Sample data from parameters table
SELECT * FROM parameters LIMIT 5;

-- Sample data from parameter_options table  
SELECT * FROM parameter_options LIMIT 10;

-- Sample data from manufacturers table
SELECT * FROM manufacturers LIMIT 10;

-- Check if parameter_translations exists
SELECT EXISTS (
   SELECT FROM information_schema.tables 
   WHERE table_name = 'parameter_translations'
);
