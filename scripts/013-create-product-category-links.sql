-- The table already exists as 'product_categories_links', so let's just add some sample data
-- First, let's check if we have any existing data
DO $$
BEGIN
    -- Add some sample data to link products to categories if the table is empty
    IF NOT EXISTS (SELECT 1 FROM product_categories_links LIMIT 1) THEN
        -- Link first 50 products to "Компоненти и периферия" category (id: 4)
        INSERT INTO product_categories_links (product_id, category_id)
        SELECT p.id, 4
        FROM products p
        WHERE p.id <= 50
        ON CONFLICT (product_id, category_id) DO NOTHING;

        -- Link products 51-100 to "Лаптопи и компютри" category (id: 8)
        INSERT INTO product_categories_links (product_id, category_id)
        SELECT p.id, 8
        FROM products p
        WHERE p.id > 50 AND p.id <= 100
        ON CONFLICT (product_id, category_id) DO NOTHING;

        -- Link products 101-150 to "Смартфони и таблети" category (id: 81)
        INSERT INTO product_categories_links (product_id, category_id)
        SELECT p.id, 81
        FROM products p
        WHERE p.id > 100 AND p.id <= 150
        ON CONFLICT (product_id, category_id) DO NOTHING;

        -- Link remaining products to various subcategories
        INSERT INTO product_categories_links (product_id, category_id)
        SELECT p.id, 
            CASE 
                WHEN p.id % 10 = 0 THEN 41  -- Bluetooth Слушалки
                WHEN p.id % 10 = 1 THEN 53  -- LED Монитор
                WHEN p.id % 10 = 2 THEN 55  -- Клавиатура
                WHEN p.id % 10 = 3 THEN 54  -- Мишка
                WHEN p.id % 10 = 4 THEN 82  -- Мобилни телефони
                WHEN p.id % 10 = 5 THEN 100 -- Таблети
                WHEN p.id % 10 = 6 THEN 19  -- Лаптопи
                WHEN p.id % 10 = 7 THEN 164 -- Лазерни принтери
                WHEN p.id % 10 = 8 THEN 195 -- Телевизори
                ELSE 4 -- Default to main category
            END
        FROM products p
        WHERE p.id > 150
        ON CONFLICT (product_id, category_id) DO NOTHING;

        RAISE NOTICE 'Sample product-category links have been created.';
    ELSE
        RAISE NOTICE 'Product-category links already exist, skipping sample data creation.';
    END IF;
END $$;

-- Create indexes for better performance if they don't exist
CREATE INDEX IF NOT EXISTS idx_product_categories_links_product_id ON product_categories_links(product_id);
CREATE INDEX IF NOT EXISTS idx_product_categories_links_category_id ON product_categories_links(category_id);

-- Show some statistics
SELECT 
    'Total product-category links' as description,
    COUNT(*) as count
FROM product_categories_links

UNION ALL

SELECT 
    'Products with categories' as description,
    COUNT(DISTINCT product_id) as count
FROM product_categories_links

UNION ALL

SELECT 
    'Categories with products' as description,
    COUNT(DISTINCT category_id) as count
FROM product_categories_links;
