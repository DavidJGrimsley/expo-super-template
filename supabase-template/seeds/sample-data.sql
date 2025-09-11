-- Sample Profile Data for Testing
-- Run this after setting up the main schema if you want test data

-- NOTE: In production, profiles are created automatically when users sign up
-- These examples show the profile structure for testing/development

-- Example profile inserts (replace with actual user IDs from auth.users)
-- You'll need to create test users through Supabase Auth first, then use their IDs here

-- INSERT INTO profiles (id, username, display_name, bio, avatar_url, created_at, updated_at) VALUES
-- ('00000000-0000-0000-0000-000000000001', 'testuser1', 'Test User One', 'This is my bio', null, NOW(), NOW()),
-- ('00000000-0000-0000-0000-000000000002', 'demo_user', 'Demo User', 'Demo account for testing', null, NOW(), NOW()),
-- ('00000000-0000-0000-0000-000000000003', 'jane_doe', 'Jane Doe', 'Hello world!', null, NOW(), NOW());

-- Verify the sample data
SELECT 'Profiles' as table_name, count(*) as row_count FROM profiles;

-- Show sample profile data
SELECT 
  username,
  display_name,
  CASE 
    WHEN bio IS NOT NULL THEN LEFT(bio, 50) || CASE WHEN LENGTH(bio) > 50 THEN '...' ELSE '' END
    ELSE 'No bio'
  END as bio_preview,
  created_at
FROM profiles
ORDER BY created_at DESC;
