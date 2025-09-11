# API Usage Guide

This guide shows you how to interact with the React Native Supabase Template backend from your React Native/Expo app.

## Setup

### 1. Install Dependencies

```bash
npm install @supabase/supabase-js @react-native-async-storage/async-storage
```

### 2. Configure Supabase Client

```typescript
// utils/supabaseClient.ts
import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

const isWeb = Platform.OS === 'web';
const isBrowser = typeof window !== 'undefined';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: isBrowser ? AsyncStorage : undefined,
    autoRefreshToken: isBrowser,
    persistSession: isBrowser,
    detectSessionInUrl: isWeb && isBrowser,
  },
  global: {
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
  },
});
```

## Authentication

### Sign Up with Profile

```typescript
async function signUpWithProfile(email: string, password: string, profile: {
  username: string;
  birthdate?: string;
  bio?: string;
}) {
  // 1. Create auth user
  const { data, error: signUpError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (signUpError) throw signUpError;

  // 2. Create profile
  if (data.user) {
    const { error: profileError } = await supabase
      .from('profiles')
      .insert([{
        id: data.user.id,
        username: profile.username,
        birthdate: profile.birthdate || null,
        bio: profile.bio || null,
      }]);

    if (profileError) throw profileError;
  }

  return data;
}
```

### Sign In

```typescript
async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  return data;
}
```

### Get User Profile

```typescript
async function getUserProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error && error.code !== 'PGRST116') {
    throw error;
  }

  return data;
}
```

## Event Participation

### Get Event Data

```typescript
async function getEventData(eventKey: string) {
  const { data, error } = await supabase
    .from('event_counters')
    .select('*')
    .eq('event_key', eventKey)
    .single();

  if (error) throw error;
  return data;
}
```

### Get User Participation

```typescript
async function getUserParticipation(eventId: number, userId: string) {
  const { data, error } = await supabase
    .from('user_event_participation')
    .select('contribution_count')
    .eq('event_id', eventId)
    .eq('user_id', userId)
    .maybeSingle();

  if (error && error.code !== 'PGRST116') {
    throw error;
  }

  return data;
}
```

### Get Anonymous Participation

```typescript
async function getAnonymousParticipation(eventId: number, anonymousId: string) {
  const { data, error } = await supabase
    .from('anonymous_event_participation')
    .select('contribution_count')
    .eq('event_id', eventId)
    .eq('anonymous_id', anonymousId)
    .maybeSingle();

  if (error && error.code !== 'PGRST116') {
    throw error;
  }

  return data;
}
```

### Increment Event Counter

```typescript
async function incrementEventCounter(
  eventKey: string, 
  userId?: string, 
  anonymousId?: string
) {
  const { data, error } = await supabase.rpc('increment_event_counter', {
    p_event_key: eventKey,
    p_user_id: userId || null,
    p_anonymous_id: anonymousId || null,
  });

  if (error) throw error;
  return data;
}
```

### Usage Example

```typescript
// For authenticated users
const result = await incrementEventCounter('community-challenge', user.id);

// For anonymous users
const anonymousId = await AsyncStorage.getItem('anonymous_id') || generateAnonymousId();
const result = await incrementEventCounter('community-challenge', undefined, anonymousId);
```

## Data Migration

### Migrate Anonymous Data

```typescript
async function migrateAnonymousData(userId: string, anonymousId: string) {
  const { error } = await supabase.rpc('migrate_anonymous_to_user', {
    p_user_id: userId,
    p_anonymous_id: anonymousId
  });

  if (error) throw error;
}
```

### Complete Migration Flow

```typescript
async function handleSignUpWithMigration(
  email: string, 
  password: string, 
  profile: any
) {
  // 1. Sign up user
  const { data } = await signUpWithProfile(email, password, profile);
  
  if (data.user) {
    // 2. Get stored anonymous IDs
    const eventKeys = ['community-challenge', 'user-milestone', 'special-event'];
    const anonymousIds: string[] = [];
    
    for (const eventKey of eventKeys) {
      const anonId = await AsyncStorage.getItem(`anonymous_id_${eventKey}`);
      if (anonId && !anonymousIds.includes(anonId)) {
        anonymousIds.push(anonId);
      }
    }
    
    // 3. Migrate each anonymous ID
    for (const anonId of anonymousIds) {
      try {
        await migrateAnonymousData(data.user.id, anonId);
        
        // 4. Clean up storage
        for (const eventKey of eventKeys) {
          const storedId = await AsyncStorage.getItem(`anonymous_id_${eventKey}`);
          if (storedId === anonId) {
            await AsyncStorage.removeItem(`anonymous_id_${eventKey}`);
          }
        }
      } catch (error) {
        console.error('Migration failed for', anonId, error);
      }
    }
  }
  
  return data;
}
```

## Age-Based Features

### Calculate User Age

```typescript
function calculateAge(birthdate: string): number {
  const birth = new Date(birthdate);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age;
}

function canUseSocialFeatures(birthdate: string | null): boolean {
  if (!birthdate) return false;
  return calculateAge(birthdate) >= 13;
}

function isAdult(birthdate: string | null): boolean {
  if (!birthdate) return false;
  return calculateAge(birthdate) >= 18;
}
```

## Real-time Subscriptions

### Subscribe to Event Updates

```typescript
function subscribeToEventUpdates(eventKey: string, callback: (data: any) => void) {
  return supabase
    .channel(`event-${eventKey}`)
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'event_counters',
        filter: `event_key=eq.${eventKey}`
      },
      (payload) => callback(payload.new)
    )
    .subscribe();
}
```

### Subscribe to User Participation

```typescript
function subscribeToUserParticipation(
  userId: string, 
  eventId: number, 
  callback: (data: any) => void
) {
  return supabase
    .channel(`user-participation-${userId}-${eventId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'user_event_participation',
        filter: `user_id=eq.${userId},event_id=eq.${eventId}`
      },
      (payload) => callback(payload.new || payload.old)
    )
    .subscribe();
}
```

## Error Handling

### Common Error Patterns

```typescript
async function safeApiCall<T>(apiCall: () => Promise<T>): Promise<T | null> {
  try {
    return await apiCall();
  } catch (error: any) {
    // Handle common Supabase errors
    if (error.code === 'PGRST116') {
      // No rows found - this is often expected
      return null;
    }
    
    if (error.code === '23505') {
      // Unique violation
      throw new Error('This record already exists');
    }
    
    if (error.code === '23503') {
      // Foreign key violation
      throw new Error('Invalid reference data');
    }
    
    // Re-throw other errors
    throw error;
  }
}
```

### Usage with Error Handling

```typescript
const eventData = await safeApiCall(() => getEventData('community-challenge'));
const userParticipation = await safeApiCall(() => 
  getUserParticipation(eventData.id, user.id)
);
```

## Performance Tips

1. **Use `maybeSingle()`** instead of `single()` when records might not exist
2. **Index your queries** - ensure database indexes match your query patterns
3. **Batch operations** when possible to reduce round trips
4. **Cache frequently accessed data** like event counters
5. **Use real-time subscriptions** sparingly to avoid performance issues

This guide covers the core API patterns for the React Native Supabase Template backend. Adapt these examples to your specific app requirements!
