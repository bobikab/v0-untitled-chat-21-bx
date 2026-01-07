-- Migration: Make password_hash nullable for OAuth users
-- OAuth users (Facebook, Google) don't have passwords since they authenticate through third parties

ALTER TABLE users 
ALTER COLUMN password_hash DROP NOT NULL;

-- Add a comment to document this change
COMMENT ON COLUMN users.password_hash IS 'Password hash for email/password authentication. NULL for OAuth users (Facebook, Google, etc.)';
