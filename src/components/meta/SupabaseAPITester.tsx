// Manual API test utility for Supabase 406 troubleshooting
import React, { useState } from 'react';
import { View, Pressable, ScrollView, TextInput } from 'react-native';
import { supabase } from '../../utils/supabaseClient';
import ErrorMessage from './Error';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';

export const SupabaseAPITester: React.FC = () => {
  const [results, setResults] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [eventId, setEventId] = useState('');
  const [userId, setUserId] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const runManualAPITest = async () => {
    setLoading(true);
    setResults('Running manual API tests...\n\n');
    
  try {
      // Test 1: Basic connection
      const { data: basicTest, error: basicError } = await supabase
        .from('event_counters')
        .select('count');
        
  setResults(prev => prev + `Test 1 - Basic Connection:\n${basicError ? `❌ Error: ${JSON.stringify(basicError, null, 2)}` : `✅ Success: ${JSON.stringify(basicTest, null, 2)}`}\n\n`);
  if (basicError) setErrorMessage(basicError.message || 'Unknown error in basic connection test');
      
      // Test 2: User participation query (with explicit headers)
      if (eventId && userId) {
        const { data: userTest, error: userError, status, statusText } = await supabase
          .from('user_event_participation')
          .select('contribution_count, event_id, user_id')
          .eq('event_id', eventId)
          .eq('user_id', userId)
          .maybeSingle();  // Use maybeSingle() to handle empty results gracefully
          
  setResults(prev => prev + `Test 2 - User Participation Query:\nStatus: ${status} ${statusText}\n${userError ? `❌ Error: ${JSON.stringify(userError, null, 2)}` : `✅ Success: ${JSON.stringify(userTest, null, 2)}`}\n\n`);
  if (userError) setErrorMessage(userError.message || 'Unknown error in user participation test');
      }
      
      // Test 3: Check auth session
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
  setResults(prev => prev + `Test 3 - Auth Session:\n${sessionError ? `❌ Error: ${JSON.stringify(sessionError, null, 2)}` : `✅ Session exists: ${!!session}\nUser ID: ${session?.user?.id}\nAccess token: ${session?.access_token ? 'Present' : 'Missing'}`}\n\n`);
  if (sessionError) setErrorMessage(sessionError.message || 'Unknown error in session test');
      
      // Test 4: Manual fetch (simulating cURL)
      try {
        const url = `${process.env.EXPO_PUBLIC_SUPABASE_URL}/rest/v1/user_event_participation?select=contribution_count&event_id=eq.${eventId}&user_id=eq.${userId}`;
        const response = await fetch(url, {
          method: 'GET',
          headers: {
            'apikey': process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '',
            'Authorization': `Bearer ${process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || ''}`,
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
        });
        
        const responseText = await response.text();
        setResults(prev => prev + `Test 4 - Manual Fetch:\nStatus: ${response.status} ${response.statusText}\nResponse: ${responseText}\n\n`);
      } catch (fetchError) {
  setResults(prev => prev + `Test 4 - Manual Fetch:\n❌ Error: ${fetchError}\n\n`);
  setErrorMessage(String(fetchError));
      }
      
    } catch (error) {
      setResults(prev => prev + `Overall Error: ${error}\n`);
      setErrorMessage(String(error));
    }
    
    setLoading(false);
  };

  const clearResults = () => {
  setResults('');
  setErrorMessage(null);
  };

  return (
    <ScrollView className="flex-1 bg-background p-4">
      <ThemedText headingLevel={2} visualHeadingLevel={2} className="text-themed text-center mb-6">
        Supabase API Diagnostics
      </ThemedText>
      {errorMessage && (
        <View className="my-6">
          <ErrorMessage
            title="API Test Error"
            description="An error occurred during one of the Supabase API tests."
            error={errorMessage}
          />
        </View>
      )}
      
      <View className="mb-4">
        <ThemedText className="text-themed font-semibold mb-1">Event ID (UUID):</ThemedText>
        <TextInput
          className="border border-secondary rounded-md p-3 bg-white"
          value={eventId}
          onChangeText={setEventId}
          placeholder="Enter event ID for testing"
        />
      </View>
      
      <View className="mb-4">
        <ThemedText className="text-themed font-semibold mb-1">User ID (UUID):</ThemedText>
        <TextInput
          className="border border-secondary rounded-md p-3 bg-white"
          value={userId}
          onChangeText={setUserId}
          placeholder="Enter user ID for testing"
        />
      </View>
      
      <View className="flex-row gap-4 mb-6">
        <Pressable
          className={`flex-1 items-center rounded-md px-4 py-3 ${loading ? 'bg-secondary/60' : 'bg-accent'}`}
          onPress={runManualAPITest}
          disabled={loading}
        >
          <ThemedText className="text-white-or-black font-semibold">
            {loading ? 'Running Tests...' : 'Run API Tests'}
          </ThemedText>
        </Pressable>
        
        <Pressable
          className="flex-1 items-center rounded-md bg-error px-4 py-3"
          onPress={clearResults}
        >
          <ThemedText className="text-white-or-black font-semibold">Clear Results</ThemedText>
        </Pressable>
      </View>
      
      <View className="rounded-md border border-secondary bg-white p-4">
        <ThemedText type="subtitle" className="text-themed mb-4">Test Results:</ThemedText>
        <ThemedText className="text-themed font-mono">{results}</ThemedText>
      </View>
    </ScrollView>
  );
};
