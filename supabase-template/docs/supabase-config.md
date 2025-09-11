# Supabase Dashboard Configuration

This guide walks you through setting up your Supabase project dashboard settings for your React Native app.

## Project Setup

1. **Create New Project**
   - Go to [Supabase Dashboard](https://supabase.com/dashboard)
   - Click "New Project"
   - Choose organization
   - Enter project name (e.g., "my-react-native-app")
   - Set database password (save this securely!)
   - Select region closest to your users

2. **Database Setup**
   - Navigate to SQL Editor in your dashboard
   - Run the SQL files in order:
     1. `sql/01-schema.sql` - Creates tables and indexes
     2. `sql/02-rls-policies.sql` - Sets up security policies
     3. `sql/03-functions.sql` - Creates custom functions
     4. `sql/04-triggers.sql` - Sets up automatic triggers

## Authentication Configuration

### Email Authentication
1. Go to Authentication > Settings
2. Enable "Email" provider
3. Configure email templates (optional):
   - Confirmation: Welcome message
   - Recovery: Password reset instructions
   - Invite: User invitation message

### Site URL Configuration
1. In Authentication > Settings
2. Add your Site URL:
   - Development: `http://localhost:8081`
   - Production: Your actual app URL or custom scheme
3. Add Redirect URLs:
   - For Expo: `exp://your-expo-slug`
   - For custom builds: Your deep link scheme

## API Settings

1. Go to Settings > API
2. Note down these values for your `.env` file:
   - **Project URL**: `https://your-project-id.supabase.co`
   - **anon public key**: Long JWT token for client-side auth
   - **service_role key**: Secret key for server operations (DO NOT expose to client)

## Database Settings

### RLS (Row Level Security)
- All tables have RLS enabled by default
- Policies are configured for user isolation
- Anonymous users can participate in events but data is separate

### Custom Functions
- `increment_event_counter`: Safely increments event participation
- `migrate_anonymous_to_user`: Transfers anonymous data to authenticated user

## Storage (Optional)

If you need file storage:
1. Go to Storage
2. Create a new bucket (e.g., "avatars", "event-images")
3. Set up policies for file access

## Edge Functions (Optional)

For serverless functions:
1. Install Supabase CLI
2. Deploy functions from your local environment
3. Configure environment variables in dashboard

## Environment Variables for Production

For EAS Build, set these in your project:

```bash
eas env:create --scope project --name EXPO_PUBLIC_SUPABASE_URL --value https://your-project.supabase.co --environment production --visibility plaintext

eas env:create --scope project --name EXPO_PUBLIC_SUPABASE_ANON_KEY --value your-anon-key --environment production --visibility plaintext
```

## Security Checklist

- [ ] RLS enabled on all tables
- [ ] Proper policies configured for user data access
- [ ] Anonymous key only used for client-side operations
- [ ] Service role key kept secret and only used server-side
- [ ] Email templates configured for good UX
- [ ] Site URL and redirect URLs properly configured
- [ ] Environment variables set for production builds

## Monitoring

1. Go to Logs > Database to monitor queries
2. Use Auth > Users to manage user accounts
3. Check API > Logs for API usage patterns
4. Monitor storage usage if using file uploads

## Backup

1. Database backups are automatic on Supabase
2. Consider exporting your schema periodically
3. Keep track of any manual data imports/changes
