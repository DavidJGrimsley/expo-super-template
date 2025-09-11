# Database Design Documentation

## Overview

The React Native Supabase Template database is designed to support mobile apps with the following core features:
- User authentication and profiles with age validation
- Event participation tracking (both anonymous and authenticated users)
- Data migration from anonymous to authenticated participation
- Age-based feature access control

## Database Schema

### Tables

#### `profiles`
Extends Supabase's default auth.users with app-specific profile information.

```sql
CREATE TABLE public.profiles (
  id uuid REFERENCES auth.users ON DELETE CASCADE,
  username text UNIQUE,
  birthdate date,
  bio text,
  avatar_url text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  PRIMARY KEY (id),
  CONSTRAINT username_length CHECK (char_length(username) >= 3)
);
```

**Key Features:**
- Links to Supabase auth.users via foreign key
- Username uniqueness with minimum length validation
- Optional birthdate for age-based features
- Automatic timestamp management

#### `event_counters`
Tracks global participation counts for app events.

```sql
CREATE TABLE public.event_counters (
  id serial PRIMARY KEY,
  event_key text UNIQUE NOT NULL,
  current_count integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);
```

**Key Features:**
- Unique event identification via `event_key`
- Global counter for all participation
- Used for displaying total event participation

#### `user_event_participation`
Tracks individual authenticated user participation in events.

```sql
CREATE TABLE public.user_event_participation (
  id serial PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  event_id integer REFERENCES public.event_counters(id) ON DELETE CASCADE,
  contribution_count integer DEFAULT 0,
  first_contribution_at timestamp with time zone DEFAULT now(),
  last_contribution_at timestamp with time zone DEFAULT now(),
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  UNIQUE(user_id, event_id)
);
```

**Key Features:**
- Links users to specific events
- Tracks individual contribution counts
- Records first and last participation timestamps
- Prevents duplicate user-event combinations

#### `anonymous_event_participation`
Tracks anonymous user participation before account creation.

```sql
CREATE TABLE public.anonymous_event_participation (
  id serial PRIMARY KEY,
  event_id integer REFERENCES public.event_counters(id) ON DELETE CASCADE,
  anonymous_id text NOT NULL,
  contribution_count integer DEFAULT 0,
  first_contribution_at timestamp with time zone DEFAULT now(),
  last_contribution_at timestamp with time zone DEFAULT now(),
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  UNIQUE(event_id, anonymous_id)
);
```

**Key Features:**
- Allows participation without account creation
- Uses client-generated anonymous IDs
- Data can be migrated to user accounts later
- Same structure as user participation for consistency

## Indexes

Critical indexes for performance optimization:

```sql
-- Profile lookups
CREATE INDEX idx_profiles_username ON public.profiles(username);
CREATE INDEX idx_profiles_created_at ON public.profiles(created_at);

-- Event participation queries
CREATE INDEX idx_user_participation_user_event ON public.user_event_participation(user_id, event_id);
CREATE INDEX idx_user_participation_event ON public.user_event_participation(event_id);

-- Anonymous participation queries  
CREATE INDEX idx_anon_participation_event_anon ON public.anonymous_event_participation(event_id, anonymous_id);
CREATE INDEX idx_anon_participation_anon ON public.anonymous_event_participation(anonymous_id);

-- Event counter lookups
CREATE INDEX idx_event_counters_key ON public.event_counters(event_key);
```

## Functions

### `increment_event_counter`
Core function for safely incrementing event participation with user tracking.

```sql
CREATE OR REPLACE FUNCTION increment_event_counter(
  p_event_key TEXT,
  p_user_id UUID DEFAULT NULL,
  p_anonymous_id TEXT DEFAULT NULL
) RETURNS JSON
```

**Features:**
- Atomic increment of global and individual counters
- Handles both authenticated and anonymous users
- Returns comprehensive participation data
- Thread-safe with proper locking

### `migrate_anonymous_to_user`
Migrates anonymous participation data when users create accounts.

```sql
CREATE OR REPLACE FUNCTION migrate_anonymous_to_user(
  p_user_id UUID,
  p_anonymous_id TEXT
) RETURNS void
```

**Features:**
- Transfers all anonymous participation to user account
- Combines contribution counts for existing user participation
- Cleans up anonymous records after migration
- Transactional safety for data integrity

## Age-Based Features

The system supports age-based access control using birthdates:

- **Under 13**: Limited features, no social access
- **13-17**: Social features enabled, marked as minor
- **18+**: Full access with adult status

Age calculations are performed client-side for performance, with server-side validation available through RLS policies.

## Data Flow

### Anonymous User Participation
1. User participates without account → `anonymous_event_participation`
2. Global counter incremented → `event_counters.current_count`
3. Client stores anonymous ID for later migration

### Authenticated User Participation  
1. User participates with account → `user_event_participation`
2. Global counter incremented → `event_counters.current_count`
3. User-specific statistics tracked

### Account Creation Migration
1. User creates account → Profile created in `profiles`
2. Anonymous data migrated → `migrate_anonymous_to_user()`
3. Anonymous records cleaned up
4. User sees combined participation history

## Security Model

- **Row Level Security (RLS)** enabled on all public tables
- **Authentication required** for user-specific data
- **Anonymous access** allowed for public event data
- **Age validation** enforced through profile constraints
- **Data isolation** prevents cross-user data access

This design provides a scalable, secure foundation for React Native apps with both anonymous and authenticated user experiences.
