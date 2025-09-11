import React, { useState, useEffect, useCallback } from 'react';
import { 
  Text, 
  View, 
  ScrollView, 
  Alert,
  Pressable, 
  Platform 
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { format } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import { router } from 'expo-router';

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
  serverUrl?: string; // API server URL
}

interface CounterResponse {
  // server returns { count, lastUpdated, itemName }
  count: number;
  lastUpdated: string;
  itemName?: string;
}

interface PlayerResponse {
  // server returns { count, lastUpdated, playerCount, playerId, itemName }
  count: number;
  lastUpdated: string;
  playerCount: number;
  playerId?: string;
  itemName?: string;
}

// Automatically choose server URL based on environment
const getDefaultServerUrl = () => {
  if (__DEV__) {
    // Development: use localhost
    return 'http://localhost:3000';
  } else {
    // Production: use deployed server
    return 'https://priceless-goldwasser.108-175-12-95.plesk.page';
  }
};

const DEFAULT_SERVER_URL = getDefaultServerUrl();

export const EventCounterAPI: React.FC<EventCounterProps> = ({
  eventTitle,
  eventDescription,
  eventKey,
  startDate,
  endDate,
  targetCount,
  maxRewards,
  colorScheme = 'light',
  serverUrl = DEFAULT_SERVER_URL
}) => {
  const { user, isLoggedIn } = useAuthStore();
  const [globalCount, setGlobalCount] = useState(0);
  const [userCount, setUserCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [lastUpdated, setLastUpdated] = useState('');
  const [playerId, setPlayerId] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [eventError, setEventError] = useState('');

  // Get screen dimensions for responsive styling (if needed in future)
  // const screenWidth = Dimensions.get('window').width;

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Generate player ID for tracking contributions
  const generatePlayerId = useCallback(() => {
    if (isLoggedIn && user) {
      return `user_${user.id}`;
    }
    return 'player_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now().toString(36);
  }, [isLoggedIn, user]);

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

  // Initialize player ID
  useEffect(() => {
    const initializePlayerId = async () => {
      const storageKey = `player_id_${eventKey}`;
      let storedId = await getStorageItem(storageKey);
      
      if (!storedId) {
        storedId = generatePlayerId();
        if (storedId) {
          await setStorageItem(storageKey, storedId);
        }
      }
      if (storedId) {
        setPlayerId(storedId);
      }
    };
    initializePlayerId();
  }, [isLoggedIn, user, eventKey, generatePlayerId]);

  // API request helper
  const apiRequest = useCallback(async (endpoint: string, options: RequestInit = {}) => {
    const url = `${serverUrl}${endpoint}`;
    console.log('🌐 API Request:', url, options.method || 'GET');
    
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      console.log('✅ API Response:', data);
      return data;
    } catch (error) {
      console.error('❌ API Error:', error);
      throw error;
    }
  }, [serverUrl]);

  // Load event data
  useEffect(() => {
    const loadEventData = async () => {
      if (!playerId) return;

      console.log('🔍 Loading event data for:', eventKey, 'player:', playerId);
      
      try {
        // Get global counter data
          const counterData: CounterResponse = await apiRequest(`/counter/${eventKey}`);
          setGlobalCount(typeof counterData.count === 'number' ? counterData.count : 0);
          setLastUpdated(counterData.lastUpdated || '');

        // Get player's contribution count
  const playerData: PlayerResponse = await apiRequest(`/counter/${eventKey}/player/${playerId}`);
  setUserCount(typeof playerData.playerCount === 'number' ? playerData.playerCount : 0);

        setError('');
        setEventError('');
        console.log('✅ Event data loaded successfully');
        
      } catch (error) {
        console.error('💥 Failed to load event data:', error);
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        
        if (errorMessage.includes('HTTP 404')) {
          // Counter doesn't exist yet, that's fine
          setGlobalCount(0);
          setUserCount(0);
          setEventError('');
        } else {
          setEventError(`Failed to load event data: ${errorMessage}`);
        }
      }
    };

    loadEventData();

    // Set up polling for real-time updates (every 30 seconds)
    const pollInterval = setInterval(loadEventData, 30000);
    
    return () => {
      clearInterval(pollInterval);
    };
  }, [eventKey, playerId, apiRequest]);

  // Format date to user-friendly format
  const formatUserFriendlyDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      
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
    return status !== 'active' || loading;
  };

  // Increment counter using API
  const incrementCounter = async () => {
    if (!playerId) return;

    setLoading(true);
    setError('');
    
    try {
      const response = await apiRequest(`/counter/${eventKey}/increment`, {
        method: 'POST',
        body: JSON.stringify({ playerId })
      });

      // server returns { count, lastUpdated, playerCount }
      if (response && typeof response.count === 'number') {
        setGlobalCount(response.count || 0);
        setUserCount(typeof response.playerCount === 'number' ? response.playerCount : 0);
        setLastUpdated(response.lastUpdated || new Date().toISOString());
      } else {
        throw new Error(response && response.error ? String(response.error) : 'Failed to increment counter');
      }
      
    } catch (error) {
      console.error('❌ Failed to increment counter:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setError(`Failed to update counter: ${errorMessage}`);
      showAlert('Error', 'Failed to update counter. Please try again.');
    }
    
    setLoading(false);
  };

  const getProgressPercentage = () => {
    return Math.min(Number(((globalCount / targetCount) * 100).toFixed(3)), 100);
  };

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
        {!isLoggedIn && playerId && (
          <Text className="font-mono text-amber-700 text-center">
            Player ID: {playerId.slice(-8)}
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