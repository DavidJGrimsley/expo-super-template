# Sample Data Seeds

This directory contains optional sample data to help you get started testing your React Native app.

## Files

- **sample-data.sql**: Sample profile data examples for testing

## Usage

After setting up your database schema, you can optionally load sample data:

1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Open and run `sample-data.sql`

## What's Included

### Sample Profiles
- Example profile structures showing username, display_name, and bio fields
- All sample inserts are commented out - you need real user IDs first

## Important Notes

- **User Creation**: Profiles are created automatically when users sign up through Supabase Auth via the `handle_new_user()` trigger function.

- **Real User IDs**: The profile examples are commented out because they require real user IDs from `auth.users`. Create test accounts through your app's authentication flow first.

- **Automatic Setup**: In most cases, you won't need to manually create profiles - they're handled automatically by the database triggers.

## Customization

Feel free to modify the sample data to match your specific needs. You can:

- Add more profile fields to the schema
- Create different user types or roles
- Add custom validation rules

## Cleanup

To remove all sample data:

```sql
-- Remove sample profiles (be careful in production!)
DELETE FROM profiles WHERE username IN ('testuser1', 'demo_user', 'jane_doe');
```

## Real Usage

In production, profiles are created automatically when:
1. Users sign up through your app's authentication
2. The `on_auth_user_created` trigger fires
3. A profile record is created with default values from the user's metadata
