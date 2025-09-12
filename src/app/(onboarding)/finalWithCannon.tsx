import React, { useRef, useCallback } from 'react';
import { Stack, router } from 'expo-router';
import { View, Text, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Import our custom Confetti component and types
import Confetti, { ConfettiMethods } from '~/components/Confetti';

import { Button } from '~/components/Button';
import { useOnboardingStore } from '~/store/onboardingStore';
import { useAuthStore } from '~/store/authStore';

export default function OnboardingFinalScreen() {
  const { completeOnboarding } = useOnboardingStore();
  const { isLoggedIn } = useAuthStore();
  const confettiRef = useRef<ConfettiMethods>(null);
  const exploreBtnRef = useRef<View>(null);
  const signInBtnRef = useRef<View>(null);
  const lastCannonSourceRef = useRef<'explore' | 'signin' | null>(null);

  const handleCompleteOnboarding = useCallback(() => {
    completeOnboarding();
    router.replace('/(drawer)' as any);
  }, [completeOnboarding]);

  const handleSignInCompleteOnboarding = useCallback(() => {
    completeOnboarding();
    router.replace('/sign-in' as any);
  }, [completeOnboarding]);

  const handleConfettiEnd = useCallback(() => {
    if (lastCannonSourceRef.current === 'explore') {
      console.log('Confetti ended after Explore button');
      handleCompleteOnboarding();
    } else if (lastCannonSourceRef.current === 'signin') {
      console.log('Confetti ended after Sign In button');
      handleSignInCompleteOnboarding();
    } else {
      // Fallback: nothing set, do nothing
      console.log('Confetti ended with unknown source');
    }
  }, [handleCompleteOnboarding, handleSignInCompleteOnboarding]);

  const readyCannon = useCallback((source: 'explore' | 'signin') => {
    lastCannonSourceRef.current = source;
    const targetRef = source === 'explore' ? exploreBtnRef : signInBtnRef;
    console.log(`${source === 'explore' ? 'Explore' : 'Sign In'} button pressed - launching confetti`);
    if (targetRef.current) {
      targetRef.current.measure((_x, _y, width, height, px, py) => {
        confettiRef.current?.restart({
          cannonsPositions: [{ x: px + width / 2, y: py + height / 2 }],
        });
      });
    }
  }, []);


  return (
    <View className="flex-1 bg-gray-50 p-5">
      <Stack.Screen options={{ title: '' }} />
      <StatusBar style="auto" />
      
      <View className="flex-1 items-center justify-center py-10">
        <Text className="text-3xl font-bold text-gray-800 text-center mb-3">
          You&apos;re All Set!
        </Text>
        
        <Text className="text-lg text-gray-600 text-center mb-8 leading-6">
          Welcome to the Poké Pages community, trainer!
        </Text>
        
        <View className="w-full mb-8">
          <View className="flex-row items-start mb-5 px-5">
            <Text className="text-2xl mr-4 w-8 text-center mt-0.5">🎯</Text>
            <View className="flex-1">
              <Text className="font-semibold text-base text-gray-800 mb-1">Raid Builds</Text>
              <Text className="text-sm text-gray-600 leading-5">
                Access counter strategies for legendary raids
              </Text>
            </View>
          </View>
          
          <View className="flex-row items-start mb-5 px-5">
            <Text className="text-2xl mr-4 w-8 text-center mt-0.5">📊</Text>
            <View className="flex-1">
              <Text className="font-semibold text-base text-gray-800 mb-1">Event Counters</Text>
              <Text className="text-sm text-gray-600 leading-5">
                Track community progress on special events
              </Text>
            </View>
          </View>
          
          <View className="flex-row items-start mb-5 px-5">
            <Text className="text-2xl mr-4 w-8 text-center mt-0.5">📚</Text>
            <View className="flex-1">
              <Text className="font-semibold text-base text-gray-800 mb-1">Resources</Text>
              <Text className="text-sm text-gray-600 leading-5">
                Find guides, tips, and battle strategies
              </Text>
            </View>
          </View>
        </View>
        
        {!isLoggedIn && (
          <View className="bg-blue-50 rounded-xl p-4 w-full mb-5">
            <Text className="text-base font-semibold text-blue-800 mb-2">💡 Tip</Text>
            <Text className="text-sm text-blue-800 leading-5 mb-2">
              Some features like social interactions will require creating an account, 
              but you can explore most of the app without signing up!
            </Text>
            <Button 
              ref={signInBtnRef}
              title="Sign In" 
              onPress={() => readyCannon('signin')}
            />
          </View>
        )}
      </View>
      
      <Confetti
        autoplay={false}
        ref={confettiRef}
        blastDuration={400}
        fallDuration={4000}
        onAnimationEnd={handleConfettiEnd}
        containerStyle={{
          width: Dimensions.get('window').width,
          height: Dimensions.get('window').height,
        }}
      />
      
      <View className="py-5">
        <Button
          ref={exploreBtnRef}
          title="Start Exploring"
          onPress={() => readyCannon('explore')}
          className="bg-green-500 w-full rounded-xl"
        />
      </View>
    </View>
  );
}
