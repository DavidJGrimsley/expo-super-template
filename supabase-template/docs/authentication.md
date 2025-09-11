# Authentication Setup Guide

This guide explains how to implement the authentication system for your React Native app using the Supabase template.

## Overview

The authentication system supports:
- Email/password authentication
- Age-based feature access (13+ for social features, 18+ for adult content)
- Anonymous to authenticated user data migration
- Profile management with user preferences

## Implementation Steps

### 1. Install Dependencies

```bash
npm install @supabase/supabase-js
```

### 2. Supabase Client Setup

Create your Supabase client (usually in `utils/supabaseClient.ts`):

```typescript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

### 3. Authentication Store

Create an auth store to manage authentication state:

```typescript
// utils/authStore.ts
import { create } from 'zustand'
import { supabase } from './supabaseClient'

interface AuthStore {
  user: any | null
  profile: any | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, birthDate: string) => Promise<void>
  signOut: () => Promise<void>
  initialize: () => Promise<void>
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  profile: null,
  loading: true,
  
  signIn: async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (error) throw error
  },
  
  signUp: async (email: string, password: string, birthDate: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          birth_date: birthDate,
        },
      },
    })
    if (error) throw error
  },
  
  signOut: async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    set({ user: null, profile: null })
  },
  
  initialize: async () => {
    const { data: { session } } = await supabase.auth.getSession()
    
    if (session?.user) {
      // Get user profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single()
      
      set({ user: session.user, profile })
    }
    
    set({ loading: false })
    
    // Listen for auth changes
    supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single()
        
        set({ user: session.user, profile })
      } else {
        set({ user: null, profile: null })
      }
    })
  },
}))
```

### 4. Age Calculation Hook

Create a hook to calculate and validate user age:

```typescript
// utils/useUserAge.ts
import { useMemo } from 'react'
import { useAuthStore } from './authStore'

export const useUserAge = () => {
  const { profile } = useAuthStore()
  
  return useMemo(() => {
    if (!profile?.birth_date) return null
    
    const birthDate = new Date(profile.birth_date)
    const today = new Date()
    
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }
    
    return {
      age,
      isTeenOrOlder: age >= 13,
      isAdult: age >= 18,
    }
  }, [profile?.birth_date])
}
```

### 5. Auth Components

#### Sign Up Component

```typescript
// components/Auth.tsx
import React, { useState } from 'react'
import { View, TextInput, Alert } from 'react-native'
import { useAuthStore } from '../utils/authStore'
import { Button } from './Button'

export const SignUpForm = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [loading, setLoading] = useState(false)
  
  const { signUp } = useAuthStore()
  
  const handleSignUp = async () => {
    if (!email || !password || !birthDate) {
      Alert.alert('Error', 'Please fill in all fields')
      return
    }
    
    setLoading(true)
    try {
      await signUp(email, password, birthDate)
      Alert.alert('Success', 'Check your email for verification link')
    } catch (error: any) {
      Alert.alert('Error', error.message)
    }
    setLoading(false)
  }
  
  return (
    <View>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      
      <TextInput
        placeholder="Birth Date (YYYY-MM-DD)"
        value={birthDate}
        onChangeText={setBirthDate}
      />
      
      <Button
        title="Sign Up"
        onPress={handleSignUp}
        loading={loading}
      />
    </View>
  )
}
```

#### Sign In Component

```typescript
export const SignInForm = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  
  const { signIn } = useAuthStore()
  
  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields')
      return
    }
    
    setLoading(true)
    try {
      await signIn(email, password)
    } catch (error: any) {
      Alert.alert('Error', error.message)
    }
    setLoading(false)
  }
  
  return (
    <View>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      
      <Button
        title="Sign In"
        onPress={handleSignIn}
        loading={loading}
      />
    </View>
  )
}
```

### 6. Anonymous to User Migration

When a user signs up after using the app anonymously:

```typescript
// utils/authHelpers.ts
import { supabase } from './supabaseClient'

export const migrateAnonymousData = async (userId: string) => {
  // Get stored anonymous session ID
  const anonymousId = await AsyncStorage.getItem('anonymous_session_id')
  
  if (anonymousId) {
    // Call the migration function
    const { error } = await supabase.rpc('migrate_anonymous_to_user', {
      p_anonymous_id: anonymousId,
      p_user_id: userId
    })
    
    if (error) {
      console.error('Migration error:', error)
    } else {
      // Clear anonymous ID
      await AsyncStorage.removeItem('anonymous_session_id')
    }
  }
}
```

### 7. Age-Based Feature Access

Use the age hook to control feature access:

```typescript
// components/AgeBasedFeature.tsx
import { useUserAge } from '../utils/useUserAge'
import { useAuthStore } from '../utils/authStore'

export const SocialFeatures = () => {
  const { user } = useAuthStore()
  const userAge = useUserAge()
  
  if (!user) {
    return <Text>Please sign in to access social features</Text>
  }
  
  if (!userAge?.isTeenOrOlder) {
    return (
      <Text>
        Social features are available for users 13 and older.
        Update your profile if your age is incorrect.
      </Text>
    )
  }
  
  return (
    <View>
      {/* Social features content */}
      <Text>Welcome to social features!</Text>
    </View>
  )
}
```

### 8. Profile Management

Allow users to update their profiles:

```typescript
export const updateProfile = async (updates: Partial<Profile>) => {
  const { user } = useAuthStore.getState()
  
  if (!user) throw new Error('Not authenticated')
  
  const { error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', user.id)
  
  if (error) throw error
}
```

## Testing Authentication

1. **Test Sign Up Flow**
   - Enter email, password, and birth date
   - Check email for verification link
   - Verify email confirms and creates profile

2. **Test Age Validation**
   - Create test accounts with different birth dates
   - Verify age-based features show/hide correctly

3. **Test Data Migration**
   - Use app anonymously (participate in events)
   - Sign up with new account
   - Verify anonymous data is transferred

## Security Notes

- Birth dates are stored in profiles table with RLS policies
- Age calculation happens client-side for UX, server-side for security
- Anonymous sessions use device-generated UUIDs
- All user data is isolated by RLS policies

## Troubleshooting

- **"supabaseUrl is required"**: Check environment variables are set
- **Email not verified**: Check spam folder, resend verification
- **Age features not working**: Verify birth_date is set in profile
- **Migration not working**: Check anonymous_session_id is stored locally
