ALTER TABLE homepage_images
ADD COLUMN image_url_xl TEXT,
ADD COLUMN xl_width INTEGER,
ADD COLUMN xl_height INTEGER;

-- Update URLs and dimensions for XL size.
-- In a real-world scenario, you would provide a unique, higher-resolution image URL for 'image_url_xl'.
-- For this example, we will reuse the desktop URL and specify larger dimensions to demonstrate the cropping effect.

-- Update banner images
UPDATE homepage_images 
SET 
  image_url_xl = image_url_desktop,
  xl_width = 5120,
  xl_height = 2880,
  updated_at = NOW()
WHERE section_key IN ('bulgare_domain_banner', 'ecloud_banner', 'ebuild_banner');

-- Update promotional grid images
UPDATE homepage_images
SET 
  image_url_xl = image_url_desktop,
  xl_width = 2500,
  xl_height = 2500,
  updated_at = NOW()
WHERE section_key IN ('maria_ai_promo', 'intelligence_deals_promo', 'bsystems_promo', 'hardware_promo', 'apps_promo', 'services_plus_banner');

-- Update the small logo (no size change needed)
UPDATE homepage_images
SET 
  image_url_xl = image_url_desktop,
  xl_width = 90,
  xl_height = 30,
  updated_at = NOW()
WHERE section_key = 'services_plus_logo';
