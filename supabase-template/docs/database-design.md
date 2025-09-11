# Database Design Documentation

## Overview

The React Native Supabase Template provides a minimal, production-ready database structure focused on user authentication and profile management. This foundation can be extended for any type of React Native application.

## Database Schema

### Tables

#### `profiles`
Extends Supabase's built-in `auth.users` with additional profile information.

```sql
CREATE TABLE public.profiles (
  id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  username text UNIQUE,
  display_name text,
  avatar_url text,
  bio text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  PRIMARY KEY (id),
  CONSTRAINT username_length CHECK (char_length(username) >= 3)
);
```

**Key Features:**
- Links to Supabase `auth.users` via foreign key with cascading delete
- Unique username with minimum 3-character validation
- Flexible display name separate from username
- Optional profile picture URL and biography
- Automatic timestamp management

## Indexes

Performance-optimized indexes for common operations:

```sql
-- Profile lookups
CREATE INDEX idx_profiles_username ON public.profiles(username);
CREATE INDEX idx_profiles_created_at ON public.profiles(created_at);
```

## Database Functions

### `handle_new_user()`
Automatically creates a profile when a new user signs up through Supabase Auth.

```sql
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, username, display_name, created_at, updated_at)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data ->> 'username', split_part(new.email, '@', 1)),
    COALESCE(new.raw_user_meta_data ->> 'display_name', new.raw_user_meta_data ->> 'full_name'),
    now(),
    now()
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

**Features:**
- Triggered automatically on user signup
- Uses metadata from auth signup for initial values
- Falls back to email prefix if no username provided
- Security definer ensures proper permissions

### `handle_updated_at()`
Automatically updates timestamp when records are modified.

```sql
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
```

## Database Triggers

### Profile Creation Trigger
```sql
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

### Timestamp Update Trigger  
```sql
CREATE TRIGGER update_profiles_updated_at 
  BEFORE UPDATE ON public.profiles 
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
```

### Profile Validation Trigger
```sql
CREATE TRIGGER validate_profile_before_insert_update 
  BEFORE INSERT OR UPDATE ON public.profiles 
  FOR EACH ROW EXECUTE FUNCTION validate_profile_data();
```

**Validation Rules:**
- Username format: alphanumeric characters and underscores only
- Case-insensitive username uniqueness
- Prevents malicious input patterns

## Row Level Security (RLS)

### profiles Table Policies
- **Users can view their own profile**: `auth.uid() = id`
- **Users can update their own profile**: `auth.uid() = id`
- **Users can insert their own profile**: `auth.uid() = id`

Optional public profile viewing policy available (commented out by default).

## Data Flow

### New User Registration
1. User signs up through Supabase Auth (email/password, OAuth, etc.)
2. `on_auth_user_created` trigger fires automatically
3. Profile created with username from metadata or email prefix
4. User can immediately access and update their profile

### Profile Management
1. User updates profile through authenticated API calls
2. `validate_profile_before_insert_update` ensures data integrity
3. `update_profiles_updated_at` maintains accurate timestamps
4. RLS policies prevent unauthorized access

## Security Model

- **Row Level Security (RLS)** enabled on profiles table
- **Authentication required** for all profile operations
- **Data validation** prevents malicious input
- **Automatic profile creation** ensures data consistency
- **User isolation** - users can only access their own data

## Extensibility

This minimal foundation can be easily extended for specific app requirements:

### Common Extensions
- **User Preferences**: Theme, language, notification settings
- **Social Features**: Follower relationships, friend connections
- **Content Tables**: Posts, comments, media (all referencing profiles.id)
- **Role-Based Access**: User types, permissions, admin roles
- **Activity Tracking**: Login history, feature usage analytics

### Example Extensions
```sql
-- User preferences
ALTER TABLE profiles ADD COLUMN preferences JSONB DEFAULT '{}';

-- User roles
CREATE TYPE user_role AS ENUM ('user', 'moderator', 'admin');
ALTER TABLE profiles ADD COLUMN role user_role DEFAULT 'user';

-- Social features
CREATE TABLE user_follows (
  follower_id uuid REFERENCES profiles(id),
  following_id uuid REFERENCES profiles(id),
  created_at timestamptz DEFAULT now(),
  PRIMARY KEY (follower_id, following_id)
);
```

## Best Practices

1. **Always use RLS**: Protect all user data with appropriate policies
2. **Validate input**: Use triggers and constraints for data integrity
3. **Index wisely**: Add indexes for your specific query patterns
4. **Use triggers**: Automate common tasks like timestamps and validation
5. **Plan for growth**: Design extensible schemas from the start

This template provides a solid, secure foundation that follows Supabase best practices while remaining simple enough to understand and extend.
