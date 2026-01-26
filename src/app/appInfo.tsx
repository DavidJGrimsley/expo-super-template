import { Stack, Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform, View, Pressable, Linking } from 'react-native';
import { useState } from 'react';

import { ShowAgreement } from '@/src/components/dox/ShowAgreement';
import { useAuthStore } from '~/store/authStore';
import { useOnboardingStore } from '~/store/onboardingStore';
import { PageShell } from '@/src/components/PageShell';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';

export default function AppInfo() {
  const [showAgreementModal, setShowAgreementModal] = useState(false);
  const [agreementType, setAgreementType] = useState<'termsOfService' | 'privacyPolicy'>('termsOfService');
  const { logIn, logOut } = useAuthStore();
  const { resetOnboarding } = useOnboardingStore();

  const handleLinkPress = (url: string) => {
    Linking.openURL(url);
  };

  const openAgreement = (type: 'termsOfService' | 'privacyPolicy') => {
    setAgreementType(type);
    setShowAgreementModal(true);
  };

  const closeAgreement = () => {
    setShowAgreementModal(false);
  };

  // const handleResetOnboarding = () => {
  //   resetOnboarding();
  //   // The app will automatically redirect to onboarding
  // };

  return (
    <>
      <Stack.Screen options={{ title: '' }} />
      <PageShell title="Thank you" subtitle="Template-ready, UniWind-first starter layout.">
        <View className="gap-6">
          <ThemedText className="text-secondary text-center">
            Thanks for checking out the Template App! This is a generic starter experience designed to
            help you build your own product. Customize the content, branding, and links to match your community.
          </ThemedText>

          <ThemedText type="subtitle" className="text-themed text-center">
            Follow us on:
          </ThemedText>

          <View className="flex-row flex-wrap justify-center gap-4">
            <Pressable
              className="py-4 px-6 rounded-3xl min-w-32 items-center shadow-sm"
              style={{ backgroundColor: '#1DA1F2' }}
              onPress={() => handleLinkPress('https://example.com')}
            >
              <ThemedText className="text-white text-base font-semibold">🐦 Community</ThemedText>
            </Pressable>
            <Pressable
              className="py-4 px-6 rounded-3xl min-w-32 items-center shadow-sm"
              style={{ backgroundColor: '#E4405F' }}
              onPress={() => handleLinkPress('https://example.com')}
            >
              <ThemedText className="text-white text-base font-semibold">📸 Updates</ThemedText>
            </Pressable>
            <Pressable
              className="py-4 px-6 rounded-3xl min-w-32 items-center shadow-sm"
              style={{ backgroundColor: '#FF0000' }}
              onPress={() => handleLinkPress('https://example.com')}
            >
              <ThemedText className="text-white text-base font-semibold">🎥 Demos</ThemedText>
            </Pressable>
          </View>

          <Pressable
            className="bg-success py-5 px-6 rounded-xl items-center shadow-lg"
            onPress={() => handleLinkPress('https://example.com')}
          >
            <ThemedText className="text-white text-lg font-bold mb-1">🌐 Visit Our Site</ThemedText>
            <ThemedText className="text-white text-sm font-medium">www.example.com</ThemedText>
          </Pressable>

          <View className="flex-row justify-between gap-4">
            <Pressable
              className="flex-1 bg-accent py-4 px-6 rounded-md items-center shadow-sm"
              onPress={() => openAgreement('termsOfService')}
            >
              <ThemedText className="text-white text-sm font-semibold text-center">
                📄 Terms of Service
              </ThemedText>
            </Pressable>
            <Pressable
              className="flex-1 bg-accent py-4 px-6 rounded-md items-center shadow-sm"
              onPress={() => openAgreement('privacyPolicy')}
            >
              <ThemedText className="text-white text-sm font-semibold text-center">
                🔒 Privacy Policy
              </ThemedText>
            </Pressable>
          </View>

          {__DEV__ && (
            <View className="gap-3">
              <Pressable
                className="bg-error py-3 px-6 rounded items-center"
                onPress={resetOnboarding}
              >
                <ThemedText className="text-white text-sm font-semibold">🔄 Reset Onboarding (Dev)</ThemedText>
              </Pressable>
              <Link href="/sign-in" asChild push>
                <Pressable className="bg-error py-3 px-6 rounded items-center">
                  <ThemedText className="text-white text-sm font-semibold">
                    🔄 Create Account or Sign up (Dev-supabase)
                  </ThemedText>
                </Pressable>
              </Link>
              <Pressable onPress={logIn} className="bg-error py-3 px-6 rounded items-center">
                <ThemedText className="text-white text-sm font-semibold">🔄 Log In (Dev)</ThemedText>
              </Pressable>
              <Pressable onPress={logOut} className="bg-error py-3 px-6 rounded items-center">
                <ThemedText className="text-white text-sm font-semibold">🔄 Log Out (Dev)</ThemedText>
              </Pressable>
            </View>
          )}
        </View>

        <ShowAgreement
          visible={showAgreementModal}
          onClose={closeAgreement}
          agreementType={agreementType}
        />
      </PageShell>
      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </>
  );
}
