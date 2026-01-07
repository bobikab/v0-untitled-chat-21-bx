-- Create reviews table for product reviews
CREATE TABLE IF NOT EXISTS reviews (
  id SERIAL PRIMARY KEY,
  product_id INTEGER NOT NULL,
  user_name VARCHAR(255) NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title VARCHAR(500) NOT NULL,
  review_text TEXT NOT NULL,
  verified_purchase BOOLEAN DEFAULT false,
  top_reviewer BOOLEAN DEFAULT false,
  helpful_count INTEGER DEFAULT 0,
  not_helpful_count INTEGER DEFAULT 0,
  images TEXT[] DEFAULT ARRAY[]::TEXT[],
  item_details JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for faster product queries
CREATE INDEX IF NOT EXISTS idx_reviews_product_id ON reviews(product_id);
CREATE INDEX IF NOT EXISTS idx_reviews_rating ON reviews(rating);

-- Insert sample reviews
INSERT INTO reviews (product_id, user_name, rating, title, review_text, verified_purchase, top_reviewer, helpful_count, images, item_details, created_at) VALUES
(1, 'Joshua', 5, 'Unbeatable for $350', 'I was not going to buy a tv for this year, but seeing a 4K smart tv at 75 inches for $350 was too good to refuse. This is even higher quality than my "high quality" expensive TV that is smaller than this, it''s 4K resolution by default and doesn''t upscale unless you''re watching non 4K content, this TV is a PHENOMENAL quality device for the price, it ju...', true, false, 0, ARRAY['/images/screenshot-202025-12-01-20at-2014.png'], '{"Color": "Black"}', '2025-11-27'),
(1, 'Walmart customer', 5, 'WoW!', 'I was going to purchase this television anyways next week but they gave me an offer "I could not refuse" for the early admission Black Friday deal. I really do A LOT of business with and through my family at Walmart! Thank you so very much!', true, true, 0, ARRAY[]::TEXT[], '{"Color": "Black"}', '2025-11-24'),
(1, 'Sarah M.', 4, 'Great value for money', 'The picture quality is impressive for the price point. Setup was straightforward and the smart features work well. Only minor issue is the sound could be better, but that''s expected at this price range.', true, false, 5, ARRAY[]::TEXT[], '{"Color": "Black"}', '2025-11-20');
