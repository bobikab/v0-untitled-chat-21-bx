-- Add domain search background image to homepage_images table
INSERT INTO homepage_images (section_key, image_url, alt_text, width, height, image_url_mobile, image_url_tablet, image_url_desktop, image_url_xl, mobile_width, mobile_height, tablet_width, tablet_height, desktop_width, desktop_height, xl_width, xl_height) VALUES
('domain_search_background', '/placeholder.svg?height=400&width=1440', 'Domain search background', 1440, 400, '/placeholder.svg?height=300&width=768', '/placeholder.svg?height=350&width=1024', '/placeholder.svg?height=400&width=1440', '/placeholder.svg?height=500&width=1920', 768, 300, 1024, 350, 1440, 400, 1920, 500)
ON CONFLICT (section_key) DO UPDATE SET
  image_url = EXCLUDED.image_url,
  alt_text = EXCLUDED.alt_text,
  width = EXCLUDED.width,
  height = EXCLUDED.height,
  image_url_mobile = EXCLUDED.image_url_mobile,
  image_url_tablet = EXCLUDED.image_url_tablet,
  image_url_desktop = EXCLUDED.image_url_desktop,
  image_url_xl = EXCLUDED.image_url_xl,
  mobile_width = EXCLUDED.mobile_width,
  mobile_height = EXCLUDED.mobile_height,
  tablet_width = EXCLUDED.tablet_width,
  tablet_height = EXCLUDED.tablet_height,
  desktop_width = EXCLUDED.desktop_width,
  desktop_height = EXCLUDED.desktop_height,
  xl_width = EXCLUDED.xl_width,
  xl_height = EXCLUDED.xl_height,
  updated_at = NOW();
