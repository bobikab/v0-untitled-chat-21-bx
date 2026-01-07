-- Drop the old single image url column
ALTER TABLE homepage_images DROP COLUMN image_url;

-- Add new columns for responsive image URLs
ALTER TABLE homepage_images ADD COLUMN image_url_mobile TEXT;
ALTER TABLE homepage_images ADD COLUMN image_url_tablet TEXT;
ALTER TABLE homepage_images ADD COLUMN image_url_desktop TEXT;

-- Rename width and height columns for clarity
ALTER TABLE homepage_images RENAME COLUMN width TO desktop_width;
ALTER TABLE homepage_images RENAME COLUMN height TO desktop_height;

-- Update the table with new responsive image URLs
-- Bulgare Domain Banner
UPDATE homepage_images 
SET 
  image_url_mobile = 'https://images.unsplash.com/photo-1585241936939-be4099591252?q=80&w=987&auto=format&fit=crop',
  image_url_tablet = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1470&auto=format&fit=crop',
  image_url_desktop = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop',
  updated_at = NOW()
WHERE section_key = 'bulgare_domain_banner';

-- eCloud Banner
UPDATE homepage_images
SET 
  image_url_mobile = 'https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=987&auto=format&fit=crop',
  image_url_tablet = 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1470&auto=format&fit=crop',
  image_url_desktop = 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop',
  updated_at = NOW()
WHERE section_key = 'ecloud_banner';

-- eBuild Banner
UPDATE homepage_images
SET 
  image_url_mobile = 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=987&auto=format&fit=crop',
  image_url_tablet = 'https://images.unsplash.com/photo-1600880292203-757bb62b4be3?q=80&w=1470&auto=format&fit=crop',
  image_url_desktop = 'https://images.unsplash.com/photo-1600880292203-757bb62b4be3?q=80&w=2070&auto=format&fit=crop',
  updated_at = NOW()
WHERE section_key = 'ebuild_banner';

-- Maria AI Promo
UPDATE homepage_images
SET 
  image_url_mobile = 'https://images.unsplash.com/photo-1683009427590-dd987135e66c?q=80&w=987&auto=format&fit=crop',
  image_url_tablet = 'https://images.unsplash.com/photo-1683009427590-dd987135e66c?q=80&w=1470&auto=format&fit=crop',
  image_url_desktop = 'https://images.unsplash.com/photo-1683009427590-dd987135e66c?q=80&w=2070&auto=format&fit=crop',
  updated_at = NOW()
WHERE section_key = 'maria_ai_promo';

-- Intelligence Deals Promo
UPDATE homepage_images
SET 
  image_url_mobile = 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1032&auto=format&fit=crop',
  image_url_tablet = 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1332&auto=format&fit=crop',
  image_url_desktop = 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1932&auto=format&fit=crop',
  updated_at = NOW()
WHERE section_key = 'intelligence_deals_promo';

-- bSystems Promo
UPDATE homepage_images
SET 
  image_url_mobile = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=987&auto=format&fit=crop',
  image_url_tablet = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1471&auto=format&fit=crop',
  image_url_desktop = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop',
  updated_at = NOW()
WHERE section_key = 'bsystems_promo';

-- Hardware Promo
UPDATE homepage_images
SET 
  image_url_mobile = 'https://images.unsplash.com/photo-1587831990711-23d75e9874b2?q=80&w=987&auto=format&fit=crop',
  image_url_tablet = 'https://images.unsplash.com/photo-1587831990711-23d75e9874b2?q=80&w=1471&auto=format&fit=crop',
  image_url_desktop = 'https://images.unsplash.com/photo-1587831990711-23d75e9874b2?q=80&w=1931&auto=format&fit=crop',
  updated_at = NOW()
WHERE section_key = 'hardware_promo';

-- Apps Promo
UPDATE homepage_images
SET 
  image_url_mobile = 'https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?q=80&w=987&auto=format&fit=crop',
  image_url_tablet = 'https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?q=80&w=1471&auto=format&fit=crop',
  image_url_desktop = 'https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?q=80&w=2071&auto=format&fit=crop',
  updated_at = NOW()
WHERE section_key = 'apps_promo';

-- Services Plus Banner
UPDATE homepage_images
SET 
  image_url_mobile = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=987&auto=format&fit=crop',
  image_url_tablet = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1470&auto=format&fit=crop',
  image_url_desktop = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop',
  updated_at = NOW()
WHERE section_key = 'services_plus_banner';

-- Services Plus Logo (no change needed, but we'll set all URLs to be safe)
UPDATE homepage_images
SET 
  image_url_mobile = '/placeholder.svg?height=30&width=90',
  image_url_tablet = '/placeholder.svg?height=30&width=90',
  image_url_desktop = '/placeholder.svg?height=30&width=90',
  updated_at = NOW()
WHERE section_key = 'services_plus_logo';
