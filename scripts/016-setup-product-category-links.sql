-- Check current database structure
SELECT 'Checking database structure...' as status;

-- List all tables
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;

-- Check categories table
SELECT 'Categories table structure:' as info;
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'categories'
ORDER BY ordinal_position;

-- Check products table
SELECT 'Products table structure:' as info;
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'products'
ORDER BY ordinal_position;

-- Sample data from categories
SELECT 'Sample categories:' as info;
SELECT id, name, parent_id FROM categories ORDER BY id LIMIT 10;

-- Sample data from products
SELECT 'Sample products:' as info;
SELECT id, name, price FROM products ORDER BY id LIMIT 5;

-- Count total records
SELECT 'Total categories:' as info, COUNT(*) as count FROM categories;
SELECT 'Total products:' as info, COUNT(*) as count FROM products;

-- Create product_categories_link table if it doesn't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'product_categories_link') THEN
        CREATE TABLE product_categories_link (
            id SERIAL PRIMARY KEY,
            product_id INTEGER NOT NULL,
            category_id INTEGER NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(product_id, category_id)
        );
        
        -- Add foreign key constraints if the referenced tables exist
        IF EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'products') THEN
            ALTER TABLE product_categories_link 
            ADD CONSTRAINT fk_product 
            FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE;
        END IF;
        
        IF EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'categories') THEN
            ALTER TABLE product_categories_link 
            ADD CONSTRAINT fk_category 
            FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE;
        END IF;
        
        RAISE NOTICE 'Created product_categories_link table';
    ELSE
        RAISE NOTICE 'product_categories_link table already exists';
    END IF;
END
$$;

-- Clear existing links and create new ones
TRUNCATE TABLE product_categories_link;

-- Insert sample product-category links
-- Simple distribution: each product goes to a category based on modulo
INSERT INTO product_categories_link (product_id, category_id)
SELECT 
    p.id as product_id,
    c.id as category_id
FROM products p
CROSS JOIN categories c
WHERE 
    -- Simple modulo distribution
    (p.id - 1) % (SELECT COUNT(*) FROM categories WHERE parent_id IS NULL) + 1 = 
    (ROW_NUMBER() OVER (ORDER BY c.id) - 1) % (SELECT COUNT(*) FROM categories WHERE parent_id IS NULL) + 1
    AND c.parent_id IS NULL  -- Only link to root categories
    AND p.id <= 100  -- Limit to first 100 products
ON CONFLICT (product_id, category_id) DO NOTHING;

-- Show results
SELECT 'Product-category links created:' as info;
SELECT 
    c.name as category_name,
    COUNT(pcl.product_id) as product_count
FROM categories c
LEFT JOIN product_categories_link pcl ON c.id = pcl.category_id
GROUP BY c.id, c.name
ORDER BY c.name;

-- Show total links created
SELECT 'Total links created:' as info, COUNT(*) as count FROM product_categories_link;
