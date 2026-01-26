import { Stack } from 'expo-router';
import { View } from 'react-native';

import { useAuthStore } from '~/store/authStore';
import { useUserAge } from '~/hooks/useUserAge';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';

export default function SocialLayout() {
  const { isLoggedIn } = useAuthStore();
  const { canUseSocialFeatures, hasProvidedBirthdate } = useUserAge();

  // Show age restriction message for logged in users who can't access social features
  if (isLoggedIn && !canUseSocialFeatures) {
    return (
      <View className="flex-1 items-center justify-center bg-background px-6">
        <ThemedText headingLevel={2} visualHeadingLevel={2} className="text-center text-primary mb-4">
          Social Features Restricted
        </ThemedText>
        {!hasProvidedBirthdate ? (
          <ThemedText className="text-center text-secondary leading-6">
            Please add your birthdate in your profile to access social features and comply with our terms of service.
          </ThemedText>
        ) : (
          <ThemedText className="text-center text-secondary leading-6">
            You must be 13 or older to access social features including profiles, posts, and comments. 
            You can still use all other app features like counters, builds, and resources.
          </ThemedText>
        )}
      </View>
    );
  }

  return (
    <Stack>
      <Stack.Protected guard={!isLoggedIn}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={isLoggedIn && canUseSocialFeatures}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}
