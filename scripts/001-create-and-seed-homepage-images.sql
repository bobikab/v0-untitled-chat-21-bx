CREATE TABLE IF NOT EXISTS homepage_images (
    id SERIAL PRIMARY KEY,
    section_key VARCHAR(255) UNIQUE NOT NULL,
    image_url TEXT NOT NULL,
    alt_text TEXT NOT NULL,
    width INTEGER NOT NULL,
    height INTEGER NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed the table with initial image data from the homepage
-- Using ON CONFLICT to prevent errors on subsequent runs
INSERT INTO homepage_images (section_key, image_url, alt_text, width, height) VALUES
('bulgare_domain_banner', '/placeholder.svg?height=750&width=1440', 'Bulgare Domain features', 1440, 750),
('ecloud_banner', '/placeholder.svg?height=750&width=1440', 'eCloud family', 1440, 750),
('ebuild_banner', '/placeholder.svg?height=750&width=1440', 'eBuild Platform', 1440, 750),
('maria_ai_promo', '/placeholder.svg?height=605&width=600', 'Maria AI', 600, 605),
('intelligence_deals_promo', '/placeholder.svg?height=605&width=600', 'Intelligence deals', 600, 605),
('bsystems_promo', '/placeholder.svg?height=605&width=600', 'bSystems in Sky Blue', 600, 605),
('hardware_promo', '/placeholder.svg?height=605&width=600', 'Multiple Hardware devices', 600, 605),
('apps_promo', '/placeholder.svg?height=605&width=600', 'Apps with Pencil', 600, 605),
('services_plus_logo', '/placeholder.svg?height=30&width=90', 'Services+ logo', 90, 30),
('services_plus_banner', '/placeholder.svg?height=605&width=600', 'Services+ shows', 600, 605)
ON CONFLICT (section_key) DO NOTHING;
