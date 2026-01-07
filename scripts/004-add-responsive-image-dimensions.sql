ALTER TABLE homepage_images
ADD COLUMN mobile_width INTEGER,
ADD COLUMN mobile_height INTEGER,
ADD COLUMN tablet_width INTEGER,
ADD COLUMN tablet_height INTEGER;

-- Update dimensions for banner images (16:9 aspect ratio)
UPDATE homepage_images SET
  mobile_width = 1280, mobile_height = 720,
  tablet_width = 1920, tablet_height = 1080,
  desktop_width = 3840, desktop_height = 2160,
  updated_at = NOW()
WHERE section_key IN ('bulgare_domain_banner', 'ecloud_banner', 'ebuild_banner');

-- Update dimensions for promotional grid images (square-ish)
UPDATE homepage_images SET
  mobile_width = 1080, mobile_height = 1080,
  tablet_width = 1500, tablet_height = 1500,
  desktop_width = 2000, desktop_height = 2000,
  updated_at = NOW()
WHERE section_key IN ('maria_ai_promo', 'intelligence_deals_promo', 'bsystems_promo', 'hardware_promo', 'apps_promo', 'services_plus_banner');

-- Update dimensions for the small logo
UPDATE homepage_images SET
  mobile_width = 90, mobile_height = 30,
  tablet_width = 90, tablet_height = 30,
  desktop_width = 90, desktop_height = 30,
  updated_at = NOW()
WHERE section_key = 'services_plus_logo';
