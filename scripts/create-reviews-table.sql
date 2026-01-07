-- Create product reviews table
CREATE TABLE IF NOT EXISTS product_reviews (
    id SERIAL PRIMARY KEY,
    product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    user_name VARCHAR(255) NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title VARCHAR(500) NOT NULL,
    review_text TEXT NOT NULL,
    verified_purchase BOOLEAN DEFAULT false,
    is_top_reviewer BOOLEAN DEFAULT false,
    item_details JSONB,
    helpful_count INTEGER DEFAULT 0,
    not_helpful_count INTEGER DEFAULT 0,
    review_images TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index for faster product lookups
CREATE INDEX IF NOT EXISTS idx_product_reviews_product_id ON product_reviews(product_id);
CREATE INDEX IF NOT EXISTS idx_product_reviews_rating ON product_reviews(rating);

-- Insert sample reviews for testing
INSERT INTO product_reviews (product_id, user_name, rating, title, review_text, verified_purchase, is_top_reviewer, item_details, review_images, created_at)
VALUES 
(1, 'Joshua', 5, 'Unbeatable for $350', 'I was not going to buy a tv for this year, but seeing a 4K smart tv at 75 inches for $350 was too good to refuse. This is even higher quality than my "high quality" expensive TV that is smaller than this, it''s 4K resolution by default and doesn''t upscale unless you''re watching non 4K content, this TV is a PHENOMENAL quality device for the price, it just works and works well. Highly recommend!', true, false, '{"Color": "Black"}', ARRAY['/placeholder.svg?height=300&width=300'], '2025-11-27 10:30:00'),

(1, 'Walmart customer', 5, 'WoW!', 'I was going to purchase this television anyways next week but they gave me an offer "I could not refuse" for the early admission Black Friday deal. I really do A LOT of business with and through my family at Walmart! Thank you so very much!', true, true, '{"Color": "Black"}', ARRAY[], '2025-11-24 14:20:00'),

(1, 'Sarah M.', 4, 'Great value for money', 'Excellent picture quality and easy to set up. The smart features work smoothly. Only complaint is the sound could be better, but for this price point, it''s amazing.', true, false, '{"Color": "Black"}', ARRAY[], '2025-11-20 09:15:00');
