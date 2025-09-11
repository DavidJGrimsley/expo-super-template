# React Native Supabase Template

A minimal, production-ready Supabase backend template for React Native apps with user authentication and profile management.

## 🚀 Quick Start

1. **Create a new Supabase project**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Note your project URL and anon key

2. **Set up the database schema**
   ```bash
   # Run the schema setup
   psql -h your-db-host -U postgres -d postgres -f database/01-schema.sql
   
   # Set up RLS policies
   psql -h your-db-host -U postgres -d postgres -f database/02-rls-policies.sql
   
   # Install functions
   psql -h your-db-host -U postgres -d postgres -f database/03-functions.sql
   
   # Set up triggers
   psql -h your-db-host -U postgres -d postgres -f database/04-triggers.sql
   ```

3. **Configure your app**
   - Copy `config/.env.example` to your project's `.env`
   - Fill in your Supabase credentials

## 📁 Template Structure

```
supabase-template/
├── database/                 # Database schema and setup
│   ├── 01-schema.sql        # Core tables and indexes
│   ├── 02-rls-policies.sql  # Row Level Security policies
│   ├── 03-functions.sql     # Essential functions
│   └── 04-triggers.sql      # Database triggers
├── docs/                    # Documentation
│   ├── database-design.md   # Database architecture
│   ├── api-guide.md         # API usage examples
│   ├── authentication.md    # Auth setup guide
│   └── deployment.md        # Deployment instructions
├── config/                  # Configuration templates
│   └── .env.example         # Environment variables template
├── seeds/                   # Optional sample data
│   ├── README.md            # Seeds documentation
│   └── sample-data.sql      # Example profile data
└── README.md               # This file
```

## 🎯 Features Included

### Essential Authentication System
- **Automatic profile creation** when users sign up
- **User profiles** with username, display name, avatar, and bio
- **Username validation** and uniqueness enforcement
- **Row Level Security** protecting all user data

### Database Features
- **Minimal schema** with just the essentials
- **Optimized indexes** for common queries
- **Automatic triggers** for data integrity
- **Extensible foundation** for any app type

## 📊 Database Schema Overview

### Core Tables
- `profiles` - User profile information extending `auth.users`

### Key Features
- Automatic profile creation on user signup
- Username validation (alphanumeric + underscores only)
- Case-insensitive username uniqueness
- Automatic timestamp management
- Secure RLS policies

## 🔧 Easy Extension

This minimal foundation can be extended for any app type:

```sql
-- Add user preferences
ALTER TABLE profiles ADD COLUMN preferences JSONB DEFAULT '{}';

-- Add user roles
CREATE TYPE user_role AS ENUM ('user', 'admin');
ALTER TABLE profiles ADD COLUMN role user_role DEFAULT 'user';

-- Add content tables (posts, comments, etc.)
CREATE TABLE posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  content text NOT NULL,
  created_at timestamptz DEFAULT now()
);
```

## 📚 Documentation

- [Database Design](docs/database-design.md) - Complete schema documentation
- [API Guide](docs/api-guide.md) - How to use the database from your app
- [Authentication Guide](docs/authentication.md) - Setting up auth flows
- [Deployment Guide](docs/deployment.md) - Production deployment tips

## 💡 Why This Template?

- **Minimal but Complete**: Only what you actually need
- **Production Ready**: Follows Supabase best practices
- **Secure by Default**: RLS policies and data validation
- **Easy to Extend**: Add your app-specific features easily
- **Well Documented**: Clear guides for every aspect

## 🚀 Perfect For

- Social media apps (extend with posts, follows, etc.)
- E-commerce apps (extend with products, orders, etc.)
- Productivity apps (extend with tasks, projects, etc.)
- Any app that needs user profiles and authentication

## 📄 License

MIT License - feel free to use this template for your own projects!
