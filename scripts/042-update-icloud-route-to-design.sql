-- Update the icloud page route to use /design as the URL slug
UPDATE page_routes 
SET url_slug = '/design', 
    updated_at = CURRENT_TIMESTAMP
WHERE page_key = 'icloud';

-- Verify the update
SELECT page_key, url_slug, page_name, is_active 
FROM page_routes 
WHERE page_key = 'icloud';
