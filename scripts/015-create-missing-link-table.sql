-- Check if product_categories_link table exists and has data
DO $$
BEGIN
    -- Check if table exists
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'product_categories_link') THEN
        RAISE NOTICE 'Table product_categories_link exists';
        
        -- Check if it has data
        IF (SELECT COUNT(*) FROM product_categories_link) > 0 THEN
            RAISE NOTICE 'Table product_categories_link has % rows', (SELECT COUNT(*) FROM product_categories_link);
        ELSE
            RAISE NOTICE 'Table product_categories_link is empty, adding sample data...';
            
            -- Add sample data linking products to categories
            INSERT INTO product_categories_link (product_id, category_id)
            SELECT 
                p.id as product_id,
                CASE 
                    WHEN p.id % 13 = 0 THEN 4   -- Компоненти и периферия
                    WHEN p.id % 13 = 1 THEN 8   -- Лаптопи и компютри
                    WHEN p.id % 13 = 2 THEN 81  -- Смартфони и таблети
                    WHEN p.id % 13 = 3 THEN 163 -- Офис техника и оборудване
                    WHEN p.id % 13 = 4 THEN 194 -- TV, фото и видео
                    WHEN p.id % 13 = 5 THEN 246 -- Рутери и мрежово оборудване
                    WHEN p.id % 13 = 6 THEN 219 -- Сървъри, сториджи и UPS-и
                    WHEN p.id % 13 = 7 THEN 283 -- Софтуер и услуги
                    WHEN p.id % 13 = 8 THEN 299 -- Хоби и развлечение
                    WHEN p.id % 13 = 9 THEN 362 -- Малки електроуреди
                    WHEN p.id % 13 = 10 THEN 453 -- Здраве, мода и красота
                    WHEN p.id % 13 = 11 THEN 41  -- Bluetooth Слушалки (subcategory)
                    ELSE 53 -- LED Монитор (subcategory)
                END as category_id
            FROM products p
            WHERE p.id <= 1000 -- Limit to first 1000 products
            ON CONFLICT DO NOTHING;
            
            RAISE NOTICE 'Added % product-category links', (SELECT COUNT(*) FROM product_categories_link);
        END IF;
    ELSE
        RAISE NOTICE 'Table product_categories_link does not exist, creating it...';
        
        -- Create the table
        CREATE TABLE product_categories_link (
            id SERIAL PRIMARY KEY,
            product_id INTEGER NOT NULL,
            category_id INTEGER NOT NULL,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
            UNIQUE(product_id, category_id)
        );
        
        -- Add foreign key constraints if the referenced tables exist
        IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'products') THEN
            ALTER TABLE product_categories_link 
            ADD CONSTRAINT fk_product_categories_link_product 
            FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE;
        END IF;
        
        IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'categories') THEN
            ALTER TABLE product_categories_link 
            ADD CONSTRAINT fk_product_categories_link_category 
            FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE;
        END IF;
        
        -- Add indexes for better performance
        CREATE INDEX idx_product_categories_link_product_id ON product_categories_link(product_id);
        CREATE INDEX idx_product_categories_link_category_id ON product_categories_link(category_id);
        
        RAISE NOTICE 'Created table product_categories_link with constraints and indexes';
        
        -- Add sample data
        INSERT INTO product_categories_link (product_id, category_id)
        SELECT 
            p.id as product_id,
            CASE 
                WHEN p.id % 13 = 0 THEN 4   -- Компоненти и периферия
                WHEN p.id % 13 = 1 THEN 8   -- Лаптопи и компютри
                WHEN p.id % 13 = 2 THEN 81  -- Смартфони и таблети
                WHEN p.id % 13 = 3 THEN 163 -- Офис техника и оборудване
                WHEN p.id % 13 = 4 THEN 194 -- TV, фото и видео
                WHEN p.id % 13 = 5 THEN 246 -- Рутери и мрежово оборудване
                WHEN p.id % 13 = 6 THEN 219 -- Сървъри, сториджи и UPS-и
                WHEN p.id % 13 = 7 THEN 283 -- Софтуер и услуги
                WHEN p.id % 13 = 8 THEN 299 -- Хоби и развлечение
                WHEN p.id % 13 = 9 THEN 362 -- Малки електроуреди
                WHEN p.id % 13 = 10 THEN 453 -- Здраве, мода и красота
                WHEN p.id % 13 = 11 THEN 41  -- Bluetooth Слушалки (subcategory)
                ELSE 53 -- LED Монитор (subcategory)
            END as category_id
        FROM products p
        WHERE p.id <= 1000 -- Limit to first 1000 products
        ON CONFLICT DO NOTHING;
        
        RAISE NOTICE 'Added % product-category links to new table', (SELECT COUNT(*) FROM product_categories_link);
    END IF;
END $$;

-- Show final statistics
SELECT 
    'Product-Category Links' as table_name,
    COUNT(*) as total_links,
    COUNT(DISTINCT product_id) as unique_products,
    COUNT(DISTINCT category_id) as unique_categories
FROM product_categories_link;

-- Show links per category
SELECT 
    c.name as category_name,
    c.id as category_id,
    COUNT(pcl.product_id) as product_count
FROM categories c
LEFT JOIN product_categories_link pcl ON c.id = pcl.category_id
GROUP BY c.id, c.name
ORDER BY product_count DESC, c.name;
