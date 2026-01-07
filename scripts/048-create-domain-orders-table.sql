-- Create domain_orders table to store domain purchases separately from product orders
CREATE TABLE IF NOT EXISTS domain_orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  order_number VARCHAR(50) UNIQUE NOT NULL,
  domain_name VARCHAR(255) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  registration_years INTEGER DEFAULT 1,
  status VARCHAR(50) DEFAULT 'active',
  payment_method VARCHAR(50),
  auto_renew BOOLEAN DEFAULT true,
  expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_domain_orders_user_id ON domain_orders(user_id);
CREATE INDEX IF NOT EXISTS idx_domain_orders_order_number ON domain_orders(order_number);
CREATE INDEX IF NOT EXISTS idx_domain_orders_domain_name ON domain_orders(domain_name);
CREATE INDEX IF NOT EXISTS idx_domain_orders_created_at ON domain_orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_domain_orders_expires_at ON domain_orders(expires_at);
