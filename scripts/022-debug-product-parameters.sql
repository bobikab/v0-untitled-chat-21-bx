-- Debug script to examine the database structure and parameter relationships

-- First, let's check what tables exist related to parameters
SELECT 
  table_name,
  table_type
FROM information_schema.tables 
WHERE table_name LIKE '%param%' 
   OR table_name LIKE '%product%'
ORDER BY table_name;

-- Check the structure of the products table
SELECT 
  column_name,
  data_type,
  is_nullable
FROM information_schema.columns 
WHERE table_name = 'products'
ORDER BY ordinal_position;

-- Check if product_parameters_link table exists and its structure
SELECT 
  column_name,
  data_type,
  is_nullable
FROM information_schema.columns 
WHERE table_name = 'product_parameters_link'
ORDER BY ordinal_position;

-- Check the structure of parameters table
SELECT 
  column_name,
  data_type,
  is_nullable
FROM information_schema.columns 
WHERE table_name = 'parameters'
ORDER BY ordinal_position;

-- Check the structure of parameter_options table
SELECT 
  column_name,
  data_type,
  is_nullable
FROM information_schema.columns 
WHERE table_name = 'parameter_options'
ORDER BY ordinal_position;

-- Get sample data from products in mouse category (ID 5)
SELECT 
  p.id,
  p.product_code,
  p.reference_number,
  p.manufacturer_id,
  m.name as manufacturer_name,
  pt.name as product_name,
  p.price_with_vat,
  p.status
FROM products p
INNER JOIN product_categories_link pcl ON p.id = pcl.product_id
LEFT JOIN manufacturers m ON p.manufacturer_id = m.id
LEFT JOIN product_translations pt ON p.id = pt.product_id AND pt.language_code = 'bg'
WHERE pcl.category_id = 5
ORDER BY p.id
LIMIT 20;

-- Get manufacturers in mouse category
SELECT 
  m.id,
  m.name,
  COUNT(p.id) as product_count
FROM manufacturers m
INNER JOIN products p ON m.id = p.manufacturer_id
INNER JOIN product_categories_link pcl ON p.id = pcl.product_id
WHERE pcl.category_id = 5
  AND p.status IN (0, 1, 2)
GROUP BY m.id, m.name
ORDER BY product_count DESC;

-- Get parameter data for mouse products
SELECT 
  p.id as product_id,
  pt.name as product_name,
  par.id as parameter_id,
  part.name as parameter_name,
  po.id as option_id,
  pot.value as option_value
FROM products p
INNER JOIN product_categories_link pcl ON p.id = pcl.product_id
INNER JOIN product_parameters_link ppl ON p.id = ppl.product_id
INNER JOIN parameters par ON ppl.parameter_id = par.id
INNER JOIN parameter_translations part ON par.id = part.parameter_id AND part.language_code = 'bg'
INNER JOIN parameter_options po ON ppl.option_id = po.id
INNER JOIN parameter_option_translations pot ON po.id = pot.option_id AND pot.language_code = 'bg'
LEFT JOIN product_translations pt ON p.id = pt.product_id AND pt.language_code = 'bg'
WHERE pcl.category_id = 5
  AND p.status IN (0, 1, 2)
ORDER BY p.id, par.id, po.id
LIMIT 50;
