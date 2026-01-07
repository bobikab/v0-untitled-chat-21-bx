-- Create table for business inquiries
CREATE TABLE IF NOT EXISTS business_inquiries (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(255) NOT NULL,
  last_name VARCHAR(255) NOT NULL,
  business_name VARCHAR(255) NOT NULL,
  business_phone VARCHAR(50) NOT NULL,
  business_email VARCHAR(255),
  business_web_address TEXT,
  number_of_employees VARCHAR(50) NOT NULL,
  specific_discussion TEXT,
  apple_business_email BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_business_inquiries_email ON business_inquiries(business_email);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_business_inquiries_created_at ON business_inquiries(created_at DESC);
