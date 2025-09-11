import React, { useState, useEffect } from 'react';
import { 
  Text, 
  View, 
  ScrollView, 
  Alert,
  Pressable, 
  Platform, 
  ActivityIndicator,
  Dimensions 
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { format } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import { supabase } from '~/utils/supabaseClient';
import { diagnosticChecks } from '~/utils/supabaseDiagnostics';
import { router } from 'expo-router';
import LottieView from 'lottie-react-native';

import { useAuthStore } from '~/store/authStore';
import { getEventStatus } from '~/utils/helperFX';
import ErrorMessage from '@/src/components/meta/Error';

// Cross-platform alert function
const showAlert = (title: string, message?: string) => {
  if (Platform.OS === 'web') {
    window.alert(message ? `${title}\n${message}` : title);
  } else {
    Alert.alert(title, message);
  }
}

interface EventCounterProps {
  eventTitle: string;
  eventDescription: string;
  eventKey: string; // Unique identifier for the event
  startDate: string;
  endDate: string;
  targetCount: number;
  maxRewards: number;
  colorScheme?: 'light' | 'dark';
}

interface CounterData {
  total_count: number;
  user_count: number;
  last_updated: string;
}

export const EventCounter: React.FC<EventCounterProps> = ({
  eventTitle,
  eventDescription,
  eventKey,
  startDate,
  endDate,
  targetCount,
  maxRewards,
  colorScheme = 'light'
}) => {
  const { user, isLoggedIn } = useAuthStore();
  const [globalCount, setGlobalCount] = useState(0);
  const [userCount, setUserCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [lastUpdated, setLastUpdated] = useState('');
  const [anonymousId, setAnonymousId] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [eventError, setEventError] = useState('');

  // Get screen dimensions for responsive styling
  const screenWidth = Dimensions.get('window').width;

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Generate anonymous ID for non-logged-in users
  const generateAnonymousId = () => {
    return 'anon_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now().toString(36);
  };

  // Cross-platform storage functions
  const getStorageItem = async (key: string): Promise<string | null> => {
    try {
      if (Platform.OS === 'web') {
        return localStorage.getItem(key);
      } else {
        return await AsyncStorage.getItem(key);
      }
    } catch (error) {
      console.error('Error getting storage item:', error);
      return null;
    }
  };

  const setStorageItem = async (key: string, value: string): Promise<void> => {
    try {
      if (Platform.OS === 'web') {
        localStorage.setItem(key, value);
      } else {
        await AsyncStorage.setItem(key, value);
      }
    } catch (error) {
      console.error('Error setting storage item:', error);
    }
  };

  // Initialize anonymous ID for non-logged-in users
  useEffect(() => {
    const initializeAnonymousId = async () => {
      if (!isLoggedIn) {
        const storageKey = `anonymous_id_${eventKey}`;
        let storedId = await getStorageItem(storageKey);
        if (!storedId) {
          storedId = generateAnonymousId();
          await setStorageItem(storageKey, storedId);
        }
        setAnonymousId(storedId);
      }
    };
    initializeAnonymousId();
  }, [isLoggedIn, eventKey]);

  // Load event data and user participation
  useEffect(() => {
    const loadEventData = async () => {
      console.log('🔍 Starting loadEventData for eventKey:', eventKey);
      console.log('🔍 User status:', { isLoggedIn, userId: user?.id, anonymousId });
      
      try {
        // Test basic Supabase connection with timeout
        console.log('🧪 Testing basic Supabase connection...');
        
        const connectionTest = Promise.race([
          supabase
            .from('event_counters')
            .select('event_key')
            .limit(1),
          new Promise((_, reject) => 
            setTimeout(() => reject(new Error('Connection timeout after 10 seconds')), 10000)
          )
        ]);

        const { data: testData, error: testError } = await connectionTest as any;
        
        console.log('🧪 Connection test completed:', { testData, testError });
        
        if (testError) {
          console.error('❌ Basic connection failed:', testError);
          throw new Error(`Connection failed: ${testError.message}`);
        }

        // Get event data with timeout
        console.log('📊 Fetching event data for eventKey:', eventKey);
        
        const eventQuery = Promise.race([
          supabase
            .from('event_counters')
            .select('*')
            .eq('event_key', eventKey)
            .single(),
          new Promise((_, reject) => 
            setTimeout(() => reject(new Error('Event query timeout after 10 seconds')), 10000)
          )
        ]);

        const { data: eventData, error: eventError } = await eventQuery as any;

        console.log('📊 Event query completed:', {
          eventTitle,
          eventDescription,
          eventKey,
          startDate,
          endDate,
          targetCount,
          maxRewards,
          colorScheme
        });
        if (eventError) {
          setGlobalCount(0);
          setEventError(`No event found for key: ${eventKey}`);
          return;
        }
        if (eventError && eventError.message) {
          throw new Error(`Event data error: ${eventError.message}`);
        }

        if (!eventData) {
          console.warn('⚠️ No event data returned for key:', eventKey);
          setGlobalCount(0);
          setEventError(`No event data found for: ${eventKey}`);
          return;
        }

        console.log('✅ Setting global count to:', eventData.total_count);
        setGlobalCount(eventData.total_count || 0);
        setLastUpdated(eventData.updated_at);

        // Get user participation
        if (isLoggedIn && user) {
          console.log('👤 Fetching user participation for event_id:', eventData.id, 'user_id:', user.id);
          
          const userQuery = Promise.race([
            supabase
              .from('user_event_participation')
              .select('contribution_count')
              .eq('event_id', eventData.id)
              .eq('user_id', user.id)
              .maybeSingle(),
            new Promise((_, reject) => 
              setTimeout(() => reject(new Error('User participation timeout')), 10000)
            )
          ]);

          const { data: userParticipation, error: userError } = await userQuery as any;
          console.log('👤 User participation response:', { userParticipation, userError });
          
          if (userError && userError.code !== 'PGRST116') {
            console.error('❌ User participation error:', userError);
          }

          setUserCount(userParticipation?.contribution_count || 0);
        } else if (anonymousId) {
          console.log('👻 Fetching anonymous participation for event_id:', eventData.id, 'anonymous_id:', anonymousId);
          
          const { data: anonParticipation, error: anonError } = await supabase
            .from('anonymous_event_participation')
            .select('contribution_count')
            .eq('event_id', eventData.id)
            .eq('anonymous_id', anonymousId)
            .maybeSingle();

          console.log('👻 Anonymous participation response:', { 
            anonParticipation, 
            anonError,
            hasData: !!anonParticipation 
          });
          
          if (anonError && anonError.code !== 'PGRST116') {
            console.error('❌ Anonymous participation error:', anonError);
          }

          setUserCount(anonParticipation?.contribution_count || 0);
        }

        setError('');
        setEventError('');
        console.log('✅ loadEventData completed successfully');
        
      } catch (error) {
        console.error('💥 Failed to load event data:', error);
        console.error('💥 Error stack:', error instanceof Error ? error.stack : 'No stack trace');
        
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        setEventError(`Failed to load event data: ${errorMessage}`);
        
        // Run diagnostics only if user is logged in
        if (isLoggedIn && user) {
          console.log('🚀 Running diagnostics due to error...');
          try {
            await diagnosticChecks.runAllChecks();
          } catch (diagError) {
            console.error('🚀 Diagnostics failed:', diagError);
          }
        }
      }
    };

    if (eventKey && (isLoggedIn || anonymousId)) {
      console.log('🚀 Conditions met, calling loadEventData...');
      loadEventData();
      
      // Set up real-time subscription
      const subscription = supabase
        .channel(`event_${eventKey}`)
        .on('postgres_changes', 
          { 
            event: 'UPDATE', 
            schema: 'public', 
            table: 'event_counters',
            filter: `event_key=eq.${eventKey}`
          }, 
          (payload) => {
            console.log('📡 Real-time update received:', payload);
            if (payload.new) {
              setGlobalCount(payload.new.total_count || 0);
              setLastUpdated(payload.new.updated_at);
            }
          }
        )
        .subscribe((status) => {
          console.log('📡 Subscription status:', status);
        });

      return () => {
        console.log('🧹 Cleaning up subscription');
        subscription.unsubscribe();
      };
    } else {
      console.log('⏸️ Conditions not met:', { 
        hasEventKey: !!eventKey, 
        isLoggedIn, 
        hasAnonymousId: !!anonymousId 
      });
    }
  }, [eventKey, isLoggedIn, user, anonymousId]);

  // Format date to user-friendly format
  const formatUserFriendlyDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      
      // Check if the date is valid
      if (isNaN(date.getTime())) {
        console.warn('Invalid date string:', dateString);
        return 'Date TBD';
      }
      
      const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const zonedDate = toZonedTime(date, userTimeZone);
      
      return format(zonedDate, 'MMMM d, yyyy \'at\' h:mm a') + ' local time';
    } catch (error) {
      console.error('Error formatting date:', error);
      return 'Date TBD';
    }
  };

  // Check if event is active, upcoming, or ended
  // const getEventStatus = () => {
  //   const now = currentTime;
  //   const start = new Date(startDate);
  //   const end = new Date(endDate);
    
  //   if (now < start) return 'upcoming';
  //   if (now > end) return 'ended';
  //   return 'active';
  // };

  const status = getEventStatus(startDate, endDate);
  // Get countdown text
  const getCountdownText = () => {
    const now = currentTime;
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (status === 'upcoming') {
      const timeDiff = start.getTime() - now.getTime();
      const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
      
      if (days > 0) {
        return `Event starts in ${days}d ${hours}h ${minutes}m`;
      } else if (hours > 0) {
        return `Event starts in ${hours}h ${minutes}m`;
      } else {
        return `Event starts in ${minutes}m`;
      }
    } else if (status === 'active') {
      const timeDiff = end.getTime() - now.getTime();
      const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
      
      if (days > 0) {
        return `Event ends in ${days}d ${hours}h ${minutes}m`;
      } else if (hours > 0) {
        return `Event ends in ${hours}h ${minutes}m`;
      } else {
        return `Event ends in ${minutes}m`;
      }
    } else {
      return 'Event has ended';
    }
  };

  // Check if button should be disabled
  const isButtonDisabled = () => {
    // const status = getEventStatus();
    return status !== 'active' || loading;
  };

  const incrementCounter = async () => {
    setLoading(true);
    setError('');
    
    try {
      // Call the Supabase function with explicit parameters
      const params = {
        p_event_key: eventKey,  // Using p_ prefix to match SQL function parameter
        p_user_id: isLoggedIn && user ? user.id : null,
        p_anonymous_id: !isLoggedIn && anonymousId ? anonymousId : null
      };
      
      
      const { data, error } = await supabase.rpc('increment_counter', params);
      
      if (error) {
        console.error('❌ increment_counter error:', error);
        throw error;
      }

      if (data) {
        
        if (data.success) {
          // The function returns a JSON object
          const eventCounter = data.event_counter;
          const userContribution = data.user_contribution;
          
          setGlobalCount(eventCounter.current_count || 0);
          setUserCount(userContribution || 0);
          setLastUpdated(eventCounter.updated_at || new Date().toISOString());
        } else {
          // Function returned success: false
          console.error('❌ Function returned error:', data.error);
          throw new Error(data.error || 'Function returned unsuccessful result');
        }
      } else {
        console.error('❌ No data returned from function');
        throw new Error('No data returned from increment_counter function');
      }
      
    } catch (error) {
      console.error('❌ Failed to increment counter:', error);
      setError(`Failed to update counter: ${error instanceof Error ? error.message : 'Unknown error'}`);
      showAlert('Error', 'Failed to update counter. Please try again.');
    }
    
    setLoading(false);
  };

  const getProgressPercentage = () => {
    return Math.min(Number(((globalCount / targetCount) * 100).toFixed(3)), 100);
  };

  const getBonusRewards = () => {
    const bonusLevels = Math.floor((globalCount - targetCount) / 100000);
    return Math.min(bonusLevels, (maxRewards - targetCount) / 100000);
  };

  // Add this inside your component or before making Supabase requests

  return (
    <ScrollView className="flex-1 bg-purple-100" showsVerticalScrollIndicator={false}>
      {/* Show login prompt for better experience */}
      {!isLoggedIn && (
        <Pressable onPress={() => router.push('/sign-in')}>
          <View className="bg-purple-100 mx-6 my-2 p-4 rounded-md border border-purple-900">
            <Text className="text-base text-purple-900 text-center">
              Sign in to sync your progress across devices and get personalized stats!
            </Text>
          </View>
        </Pressable>
      )}
      {/* Counter Display */}
      <View className="bg-white py-1 px-6 my-2 mx-6 rounded-md border border-purple-300 shadow-sm">
        <Text className="text-xl font-medium text-center text-green-600 mb-3">
          Global Count: {globalCount.toLocaleString()}
        </Text>
        <Text className="text-lg font-medium text-center text-purple-900 mb-3">
          Your Contributions: {userCount.toLocaleString()}
        </Text>
        {!isLoggedIn && anonymousId && (
          <Text className="font-mono text-amber-700 text-center">
            Anonymous ID: {anonymousId.slice(-8)}
          </Text>
        )}
        {lastUpdated && (
          <Text className="text-base text-amber-700 text-center mb-3">
            Last updated: {new Date(lastUpdated).toLocaleString()}
          </Text>
        )}
      </View>
      {/* Display the Error Message component if there is an error */}
      {eventError && (
        <ErrorMessage 
          title='Oh no something went wrong!' 
          description={'Failed to load event data.'}
          error={eventError}
        />
      )}
      {/* Event Title */}
      <View className="my-4 flex-row justify-center">
        <Text className="text-xl font-medium mb-4 text-center text-black px-6">
          {eventTitle}
        </Text>
      </View>
      {/* Congratulatory Banner */}
      {globalCount >= targetCount && (
        <View className={`my-4 mx-6 p-6 rounded-md border-2 items-center ${
          globalCount >= maxRewards 
            ? 'bg-purple-100 border-purple-300' 
            : 'bg-purple-100 border-green-600'
        }`}>
          <Text className={`text-lg font-medium text-center mb-4 ${
            globalCount >= maxRewards ? 'text-orange-600' : 'text-green-600'
          }`}>
            {globalCount >= maxRewards ? 'MAXIMUM REWARDS UNLOCKED!' : 'MILESTONE REACHED!'}
          </Text>
          <Text className={`text-base text-center mb-3 ${
            globalCount >= maxRewards ? 'text-orange-800' : 'text-black'
          }`}>
            {globalCount >= maxRewards 
              ? `Incredible! We've reached ${globalCount.toLocaleString()}! All bonus rewards have been unlocked!`
              : `Amazing! We've surpassed ${targetCount.toLocaleString()}! Keep going to unlock even more bonus rewards!`
            }
          </Text>
          <Text className={`text-base text-center italic ${
            globalCount >= maxRewards ? 'text-orange-600' : 'text-amber-700'
          }`}>
            {`Don't forget to check event details for reward information!`}
          </Text>
          <View className="bg-purple-100 mx-6 my-4 p-4 rounded-md border border-purple-300">
            <Text className="text-base font-bold text-amber-700 text-center mb-3">
              Bonus Rewards Unlocked: {Math.max(0, globalCount - targetCount)}
            </Text>
            <Text className="text-base text-amber-700 text-center">
              Every milestone beyond {targetCount.toLocaleString()} unlocks additional rewards!
            </Text>
          </View>
        </View>
      )}
      {/* Progress Bar */}
      <View className="mx-6 my-4">
        <View className="h-5 bg-purple-300 rounded-lg overflow-hidden">
          <View 
            className="h-full bg-green-600 rounded-lg"
            style={{ width: `${getProgressPercentage()}%` }}
          />
        </View>
        <Text className="text-center mt-3 text-base font-bold text-green-600">
          {getProgressPercentage().toFixed(3)}% Complete
        </Text>
      </View>
      {/* Error Message */}
      {error && (
        <Text className="text-base text-red-500 text-center my-4 px-6">{error}</Text>
      )}
      {/* Action Button */}
      <View className="items-center my-4">
        <Pressable
          className={`py-4 px-8 rounded-md mb-4 min-w-[200px] items-center ${
            isButtonDisabled() ? 'bg-amber-700 opacity-60' : 'bg-green-600'
          }`}
          onPress={incrementCounter}
          disabled={isButtonDisabled()}
        >
          <Text className={`text-white ${
            isButtonDisabled() ? 'opacity-80' : ''
          }`} style={{ fontFamily: 'PressStart2P' }}>
            {loading ? 'Updating...' : 
             status === 'upcoming' ? `Event starts ${formatUserFriendlyDate(startDate)}` :
             status === 'ended' ? 'Event has ended' :
             `Increment Counter`}
          </Text>
        </Pressable>
        <Text className="text-base text-center mx-6 text-amber-700">{eventDescription}</Text>
      </View>
      {/* Event Status and Countdown */}
      <View className={`bg-white mx-6 my-4 p-4 rounded-md border-2 items-center shadow-sm ${
        status === 'active' ? 'border-green-600 bg-purple-100' :
        status === 'upcoming' ? 'border-purple-300 bg-purple-100' : 'border-amber-700 bg-purple-100'
      }`}>
        <Text className="text-lg font-medium mb-3 text-black">
          {status === 'active' ? '🟢 EVENT ACTIVE' :
           status === 'upcoming' ? '🟡 UPCOMING EVENT' : '🔴 EVENT ENDED'}
        </Text>
        <Text className="text-base font-bold mb-3 text-black text-center">
          {getCountdownText()}
        </Text>
        <Text className="text-base text-amber-700 text-center italic">
          {formatUserFriendlyDate(startDate)} - {formatUserFriendlyDate(endDate)}
        </Text>
      </View>
    </ScrollView>
  );
};
