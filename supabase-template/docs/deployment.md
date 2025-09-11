# Deployment Guide

This guide covers deploying your React Native app with the Supabase backend to production.

## Pre-Deployment Checklist

### Supabase Setup
- [ ] Production Supabase project created
- [ ] Database schema deployed (all SQL files run)
- [ ] Authentication configured
- [ ] RLS policies tested
- [ ] API keys generated and secured

### App Configuration
- [ ] Environment variables configured
- [ ] Build configuration updated
- [ ] App icons and splash screens set
- [ ] App store metadata prepared
- [ ] Privacy policy and terms of service ready

## Environment Variables for Production

### EAS Build Configuration

For Expo/EAS Build, set environment variables:

```bash
# Set production Supabase URL
eas env:create --scope project \
  --name EXPO_PUBLIC_SUPABASE_URL \
  --value https://your-project-id.supabase.co \
  --environment production \
  --visibility plaintext

# Set production anonymous key
eas env:create --scope project \
  --name EXPO_PUBLIC_SUPABASE_ANON_KEY \
  --value your-production-anon-key \
  --environment production \
  --visibility plaintext
```

### Verification
Check your environment variables are set:
```bash
eas env:list --environment production
```

## Database Migration to Production

### 1. Export Development Schema
If you have a development database with test data:

```sql
-- Export schema only
pg_dump --schema-only --no-owner --no-privileges \
  "postgresql://postgres:password@localhost:54322/postgres" \
  > schema-export.sql
```

### 2. Run SQL Files in Production
In your production Supabase dashboard SQL Editor:

1. **Schema Setup**: Run `01-schema.sql`
2. **Security Policies**: Run `02-rls-policies.sql`
3. **Custom Functions**: Run `03-functions.sql`
4. **Triggers**: Run `04-triggers.sql`

### 3. Verify Database Setup
```sql
-- Check tables exist
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public';

-- Check RLS is enabled
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public';

-- Check functions exist
SELECT routine_name FROM information_schema.routines 
WHERE routine_schema = 'public';
```

## Building for Production

### Android Build

1. **Configure EAS Build**
   ```json
   // eas.json
   {
     "build": {
       "production": {
         "android": {
           "buildType": "apk",
           "gradleCommand": ":app:assembleRelease"
         }
       }
     }
   }
   ```

2. **Build APK**
   ```bash
   eas build --platform android --profile production
   ```

3. **Build AAB for Play Store**
   ```json
   // eas.json - for Play Store
   {
     "build": {
       "production": {
         "android": {
           "buildType": "app-bundle"
         }
       }
     }
   }
   ```

### iOS Build (if applicable)

1. **Configure iOS Build**
   ```json
   // eas.json
   {
     "build": {
       "production": {
         "ios": {
           "buildConfiguration": "Release"
         }
       }
     }
   }
   ```

2. **Build for App Store**
   ```bash
   eas build --platform ios --profile production
   ```

## App Store Deployment

### Google Play Store (Android)

1. **Prepare Store Listing**
   - App name and description
   - Screenshots (phone, tablet, TV)
   - Feature graphic
   - App icon
   - Privacy policy URL
   - Age rating questionnaire

2. **Upload APK/AAB**
   - Go to Play Console
   - Create new release
   - Upload your build
   - Set release notes

3. **Review and Publish**
   - Internal testing first
   - Alpha/Beta testing
   - Production release

### Apple App Store (iOS)

1. **App Store Connect Setup**
   - Create app record
   - Fill metadata
   - Upload screenshots
   - Set pricing and availability

2. **Upload Build**
   - Use EAS Build or Xcode
   - Submit for review
   - Monitor review status

## Environment-Specific Configuration

### Development
```typescript
// utils/config.ts
export const config = {
  isDev: __DEV__,
  supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL!,
  supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!,
  logLevel: __DEV__ ? 'debug' : 'error'
}
```

### Production Optimizations

1. **Code Splitting**
   ```typescript
   // Lazy load heavy components
   const EventsScreen = lazy(() => import('./screens/EventsScreen'))
   ```

2. **Image Optimization**
   ```typescript
   // Use optimized images
   <Image 
     source={{ uri: 'image.jpg' }}
     placeholder={require('./assets/placeholder.png')}
   />
   ```

3. **Bundle Analysis**
   ```bash
   npx @expo/bundle-analyzer@latest
   ```

## Monitoring and Analytics

### Supabase Monitoring
- Monitor API usage in Supabase dashboard
- Set up database monitoring
- Check authentication metrics
- Monitor storage usage

### App Analytics
```typescript
// Add analytics tracking
import * as Analytics from 'expo-firebase-analytics'

// Track events
Analytics.logEvent('event_participation', {
  event_id: eventId,
  user_type: user ? 'authenticated' : 'anonymous'
})
```

### Error Tracking
```typescript
// Add error boundary
import * as Sentry from '@sentry/react-native'

Sentry.init({
  dsn: 'your-sentry-dsn'
})
```

## Security Considerations

### API Keys
- Never commit API keys to git
- Use environment variables
- Rotate keys if compromised
- Monitor API usage for abuse

### Database Security
- Verify RLS policies are active
- Test unauthorized access attempts
- Monitor suspicious database activity
- Regular security audits

### App Security
- Enable code obfuscation for production
- Use HTTPS everywhere
- Implement certificate pinning
- Validate all user inputs

## Post-Deployment

### Health Checks
1. **App Functionality**
   - Authentication flow
   - Event participation
   - Data persistence
   - Age-based features

2. **Database Health**
   - Connection stability
   - Query performance
   - Storage usage
   - Backup verification

3. **User Experience**
   - App loading time
   - Navigation smoothness
   - Crash rate monitoring
   - User feedback

### Maintenance

1. **Regular Updates**
   - Security patches
   - Feature updates
   - Performance improvements
   - Bug fixes

2. **Database Maintenance**
   - Monitor query performance
   - Optimize slow queries
   - Archive old data
   - Update statistics

3. **Monitoring**
   - Set up alerts for errors
   - Monitor app store reviews
   - Track usage metrics
   - Performance monitoring

## Rollback Plan

If issues arise after deployment:

1. **Quick Fixes**
   - Hotfix builds
   - Environment variable updates
   - Database query fixes

2. **Full Rollback**
   - Revert to previous app version
   - Database schema rollback
   - Environment variable revert

3. **Communication**
   - User notifications
   - Status page updates
   - Support team briefing

## Troubleshooting

### Common Issues

1. **"supabaseUrl is required"**
   - Verify EAS environment variables
   - Check variable visibility (plaintext)
   - Rebuild with correct variables

2. **Authentication not working**
   - Check site URL configuration
   - Verify redirect URLs
   - Test email templates

3. **Database connection errors**
   - Verify RLS policies
   - Check API key permissions
   - Monitor connection limits

4. **Build failures**
   - Check EAS build logs
   - Verify environment variables
   - Update dependencies

### Getting Help

- Supabase Discord community
- Expo Discord community  
- Stack Overflow with relevant tags
- GitHub issues for specific libraries
