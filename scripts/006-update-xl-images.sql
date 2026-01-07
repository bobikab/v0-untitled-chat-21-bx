-- Update banner images with new XL URLs
UPDATE homepage_images 
SET 
  image_url_xl = 'https://images.unsplash.com/photo-1558980664-3a031cf67ea8?q=80&w=5120&auto=format&fit=crop',
  updated_at = NOW()
WHERE section_key = 'bulgare_domain_banner';

UPDATE homepage_images 
SET 
  image_url_xl = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=5120&auto=format&fit=crop',
  updated_at = NOW()
WHERE section_key = 'ecloud_banner';

UPDATE homepage_images 
SET 
  image_url_xl = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=5120&auto=format&fit=crop',
  updated_at = NOW()
WHERE section_key = 'ebuild_banner';

-- Update promotional grid images with new XL URLs
UPDATE homepage_images
SET 
  image_url_xl = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=2500&auto=format&fit=crop',
  updated_at = NOW()
WHERE section_key = 'maria_ai_promo';

UPDATE homepage_images
SET 
  image_url_xl = 'https://images.unsplash.com/photo-1542291026-7eec264c27ab?q=80&w=2500&auto=format&fit=crop',
  updated_at = NOW()
WHERE section_key = 'intelligence_deals_promo';

UPDATE homepage_images
SET 
  image_url_xl = 'https://images.unsplash.com/photo-1491553662413-8338fca43f8a?q=80&w=2500&auto=format&fit=crop',
  updated_at = NOW()
WHERE section_key = 'bsystems_promo';

UPDATE homepage_images
SET 
  image_url_xl = 'https://images.unsplash.com/photo-1579586337278-35d18b0dc5a2?q=80&w=2500&auto=format&fit=crop',
  updated_at = NOW()
WHERE section_key = 'hardware_promo';

UPDATE homepage_images
SET 
  image_url_xl = 'https://images.unsplash.com/photo-1585399001829-d6c3530192c3?q=80&w=2500&auto=format&fit=crop',
  updated_at = NOW()
WHERE section_key = 'apps_promo';

UPDATE homepage_images
SET 
  image_url_xl = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2500&auto=format&fit=crop',
  updated_at = NOW()
WHERE section_key = 'services_plus_banner';

-- The logo doesn't need a different XL image, but we ensure the URL is not null.
UPDATE homepage_images
SET 
  image_url_xl = image_url_desktop,
  updated_at = NOW()
WHERE section_key = 'services_plus_logo';
