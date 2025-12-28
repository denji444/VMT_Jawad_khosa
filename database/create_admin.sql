-- Replace 'admin@example.com' and 'password123' with your desired credentials
-- Note: In a real Supabase Auth scenario, you would typically sign up via the frontend first,
-- then use this script to update the role.

-- Option 1: If the user already exists (signed up via frontend), update their role:
UPDATE users
SET role = 'admin'
WHERE email = 'admin@example.com';

-- Option 2: Insert a new user directly into the public.users table (for testing purposes only)
-- WARNING: This bypasses Supabase Auth's internal users table. 
-- The recommended way is to Sign Up via the App, then run Option 1.
INSERT INTO users (email, password_hash, role)
VALUES ('admin@test.com', 'hashed_password_placeholder', 'admin');
