import { Stack, router } from 'expo-router';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRef, useCallback } from 'react';

import { Button } from '~/components/Button';
import { useOnboardingStore } from '~/store/onboardingStore';
import { useAuthStore } from '~/store/authStore';
import { PageShell } from '@/src/components/PageShell';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';

export default function OnboardingFinalScreen() {
  const { completeOnboarding } = useOnboardingStore();
  const { isLoggedIn } = useAuthStore();
  // const [confettiVisible, setConfettiVisible] = useState(false);
  // const [cannonPositions, setCannonPositions] = useState<{ x: number; y: number }[]>([]);
  // const [runId, setRunId] = useState(0); // force remount per run
  // const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const exploreBtnRef = useRef<View>(null); // ref to the Start Exploring button
  const signInButtonRef = useRef<View>(null); // ref to the Sign In button



  const handleCompleteOnboarding = useCallback(() => {
    // setConfettiVisible(false);
   
    completeOnboarding();
    router.replace('/(drawer)' as any);
  }, [completeOnboarding]);

  const handleSignInCompleteOnboarding = useCallback(() => {
    // setConfettiVisible(false);
    completeOnboarding();
    router.replace('/sign-in' as any);
  }, [completeOnboarding]);


  return (
    <PageShell title="You&apos;re All Set!" subtitle="Welcome to the Template App community!">
      <Stack.Screen options={{ title: '' }} />
      <StatusBar style="auto" />

      {!isLoggedIn && (
        <View className="bg-accent rounded-xl p-4 mb-6">
          <ThemedText className="text-white font-semibold mb-2">💡 Tip</ThemedText>
          <ThemedText className="text-white mb-3">
            Some features like social interactions will require creating an account, but you can explore most of the app without signing up!
          </ThemedText>

          <Button ref={signInButtonRef} title="Sign In" onPress={handleSignInCompleteOnboarding} />
        </View>
      )}

      <View className="w-full">
        <Button
          ref={exploreBtnRef}
          title="Start Exploring"
          onPress={handleCompleteOnboarding}
          style={{ backgroundColor: '#0E668B' }}
        />
      </View>
    </PageShell>
  );
}
