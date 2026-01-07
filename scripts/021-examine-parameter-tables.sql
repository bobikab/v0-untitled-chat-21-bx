-- Examine the structure of parameter-related tables
SELECT 'parameters table structure:' as info;
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'parameters' AND table_schema = 'public'
ORDER BY ordinal_position;

SELECT 'parameter_options table structure:' as info;
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'parameter_options' AND table_schema = 'public'
ORDER BY ordinal_position;

SELECT 'parameter_translations table structure:' as info;
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'parameter_translations' AND table_schema = 'public'
ORDER BY ordinal_position;

SELECT 'parameter_option_translations table structure:' as info;
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'parameter_option_translations' AND table_schema = 'public'
ORDER BY ordinal_position;

SELECT 'product_parameters_link table structure:' as info;
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'product_parameters_link' AND table_schema = 'public'
ORDER BY ordinal_position;

-- Sample data from each table
SELECT 'Sample parameters data:' as info;
SELECT * FROM parameters LIMIT 5;

SELECT 'Sample parameter_options data:' as info;
SELECT * FROM parameter_options LIMIT 5;

SELECT 'Sample parameter_translations data:' as info;
SELECT * FROM parameter_translations LIMIT 5;

SELECT 'Sample parameter_option_translations data:' as info;
SELECT * FROM parameter_option_translations LIMIT 5;

SELECT 'Sample product_parameters_link data:' as info;
SELECT * FROM product_parameters_link LIMIT 5;
