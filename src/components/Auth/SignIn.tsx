import { View, AppState, TextInput, Button, Platform } from 'react-native'
import React, { useState } from 'react'
import { supabase } from "~/utils/supabaseClient"
import { makeRedirectUri } from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import * as Linking from "expo-linking";

// Add the polyfill so URL/URLSearchParams work on native
import 'react-native-url-polyfill/auto';

import ErrorMessage from '../meta/Error';
import { Button as CustomButton } from '~/components/Button'

// Universal linking setup required in app.json and platform configs.
// See: https://docs.expo.dev/linking/into-your-app/

if (Platform.OS === 'web') {
  WebBrowser.maybeCompleteAuthSession(); // web only
}
const redirectTo = makeRedirectUri();
console.log("Redirect URI: ", redirectTo);

const createSessionFromUrl = async (url?: string | null) => {
  try {
    if (!url) return;
    const u = new URL(url);
    const raw = u.hash?.slice(1) || u.search?.slice(1) || '';
    const params = Object.fromEntries(new URLSearchParams(raw));
    const access_token = params['access_token'];
    const refresh_token = params['refresh_token'];
    if (!access_token || !refresh_token) return;

    const { error } = await supabase.auth.setSession({ access_token, refresh_token });
    if (error) throw error;
  } catch (e) {
    console.error('createSessionFromUrl failed:', e);
    throw e;
  }
};

const performOAuth = async () => {
  // Web: let Supabase handle the redirect in-page (no WebBrowser)
  if (Platform.OS === 'web') {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "github",
      options: {
        redirectTo,
        // On web, do not use skipBrowserRedirect. Supabase will redirect the window.
      },
    });
    if (error) throw error;
    return;
  }

  // Native: open an auth session and handle the returned URL
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "github",
    options: {
      redirectTo,
      skipBrowserRedirect: true,
    },
  });
  if (error) throw error;

  if (!data?.url) throw new Error('OAuth URL not returned');

  const res = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
  if (res.type === "success") {
    await createSessionFromUrl(res.url);
  }
};

const sendMagicLink = async (email: string) => {
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: redirectTo,
    },
  });
  if (error) throw error;
};

// Tells Supabase Auth to refresh tokens when app is foregrounded
AppState.addEventListener('change', (state) => {
  if (state === 'active') {
    supabase.auth.startAutoRefresh()
  } else {
    supabase.auth.stopAutoRefresh()
  }
})

export default function Auth() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // New hook: useLinkingURL (replaces deprecated useURL)
  const url = Linking.useLinkingURL();
  React.useEffect(() => {
    // On native, parse incoming URLs; on web, Supabase handles it (detectSessionInUrl)
    if (Platform.OS !== 'web' && url) {
      createSessionFromUrl(url).catch(e => setErrorMessage((e as Error).message));
    }
  }, [url]); // removed stray "n" that would cause a syntax error

  async function signInWithEmail() {
    setLoading(true)
    setErrorMessage(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setErrorMessage(error.message);
    setLoading(false);
  }

  async function signUpWithEmail() {
    setLoading(true)
    setErrorMessage(null);
    const { data: { session }, error } = await supabase.auth.signUp({ email, password })
    if (error) setErrorMessage(error.message);
    if (!session && !error) setErrorMessage('Please check your inbox for email verification!');
    setLoading(false);
  }

  return (
    <View className="mt-20 p-4">
      {errorMessage && (
        <ErrorMessage
          title="Authentication Error"
          description="There was a problem signing in or signing up."
          error={errorMessage}
        />
      )}
      {/* Deep linking/OAuth buttons */}
      <View className="py-1 self-stretch mt-2">
        <Button onPress={performOAuth} title="Sign in with GitHub" />
      </View>
      <View className="py-1 self-stretch">
        <Button onPress={() => sendMagicLink(email)} title="Send Magic Link" />
      </View>
      <View className="py-1 self-stretch mt-6">
        <TextInput
          onChangeText={(text) => setEmail(text)}
          value={email}
          placeholder="email@address.com"
          autoCapitalize={'none'}
          className="border border-purple-300 rounded-md px-4 py-3 bg-white text-black text-base"
        />
      </View>
      <View className="py-1 self-stretch">
        <TextInput
          onChangeText={(text) => setPassword(text)}
          value={password}
          secureTextEntry={true}
          placeholder="Password"
          autoCapitalize={'none'}
          className="border border-purple-300 rounded-md px-4 py-3 bg-white text-black text-base"
        />
      </View>
      <View className="py-1 self-stretch mt-6">
        <CustomButton title="Sign in" disabled={loading} onPress={() => signInWithEmail()} />
      </View>
      <View className="py-1 self-stretch">
        <CustomButton title="Sign up" disabled={loading} onPress={() => signUpWithEmail()} />
      </View>
    </View>
  )
}