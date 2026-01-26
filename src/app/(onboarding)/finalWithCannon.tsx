import React, { useRef, useCallback } from 'react';
import { Stack, router } from 'expo-router';
import { View, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Import our custom Confetti component and types
import Confetti, { ConfettiMethods } from '~/components/Confetti';

import { Button } from '~/components/Button';
import { useOnboardingStore } from '~/store/onboardingStore';
import { useAuthStore } from '~/store/authStore';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';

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
    <View className="flex-1 bg-themed p-5">
      <Stack.Screen options={{ title: '' }} />
      <StatusBar style="auto" />
      
      <View className="flex-1 items-center justify-center py-10">
        <ThemedText type="title" className="text-themed text-center mb-3">
          You&apos;re All Set!
        </ThemedText>
        
        <ThemedText className="text-secondary text-center mb-8">
          Welcome to the Template App community!
        </ThemedText>
        
        <View className="w-full mb-8">
          <View className="flex-row items-start mb-5 px-5">
            <ThemedText className="text-2xl mr-4 w-8 text-center mt-0.5">🎯</ThemedText>
            <View className="flex-1">
              <ThemedText className="font-semibold text-base text-themed mb-1">Guided Setup</ThemedText>
              <ThemedText className="text-sm text-secondary">
                Start with flexible building blocks
              </ThemedText>
            </View>
          </View>
          
          <View className="flex-row items-start mb-5 px-5">
            <ThemedText className="text-2xl mr-4 w-8 text-center mt-0.5">📊</ThemedText>
            <View className="flex-1">
              <ThemedText className="font-semibold text-base text-themed mb-1">Event Counters</ThemedText>
              <ThemedText className="text-sm text-secondary">
                Track community progress on special events
              </ThemedText>
            </View>
          </View>
          
          <View className="flex-row items-start mb-5 px-5">
            <ThemedText className="text-2xl mr-4 w-8 text-center mt-0.5">📚</ThemedText>
            <View className="flex-1">
              <ThemedText className="font-semibold text-base text-themed mb-1">Resources</ThemedText>
              <ThemedText className="text-sm text-secondary">
                Find guides, tips, and best practices
              </ThemedText>
            </View>
          </View>
        </View>
        
        {!isLoggedIn && (
          <View className="bg-accent rounded-xl p-4 w-full mb-5">
            <ThemedText className="text-white font-semibold mb-2">💡 Tip</ThemedText>
            <ThemedText className="text-white mb-2">
              Some features like social interactions will require creating an account, 
              but you can explore most of the app without signing up!
            </ThemedText>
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
          style={{ backgroundColor: '#38a169', borderRadius: 12, width: '100%' }}
        />
      </View>
    </View>
  );
}
