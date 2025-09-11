import { Stack, Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform, Text, View, Pressable, Linking } from 'react-native';
import { useState } from 'react';

import { ScreenContent } from '@/src/components/ui/ScreenContent';
import { ShowAgreement } from '@/src/components/dox/ShowAgreement';
import { useAuthStore } from '~/store/authStore';
import { Button } from '~/components/Button';
import { Container } from '@/src/components/ui/Container';
import { useOnboardingStore } from '~/store/onboardingStore';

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
      <ScreenContent path="app/modal.tsx" title="Thank you">
        <View className="p-6 gap-8 bg-purple-100">
          <Text className="text-base text-black text-center mb-3 leading-relaxed">
            Hello fellow trainers, I appreciate you using my app! This is and always will be free to use and free from ads. Consider it my gift to the community. If you&apos;d like to support then please follow my social media pages or view my portfolio website for more of my work and contact info. Go catch &apos;em all!
          </Text>
          <Text className="text-lg font-medium text-purple-900 text-center mb-3">Follow me on:</Text>
          <View className="flex-row flex-wrap justify-center gap-4">
            <Pressable 
              className="py-4 px-6 rounded-3xl min-w-[120px] items-center shadow-sm"
              style={{ backgroundColor: '#1DA1F2' }}
              onPress={() => handleLinkPress('https://twitter.com/MrDJ2U26')}
            >
              <Text className="text-white text-base font-semibold">🐦 Twitter</Text>
            </Pressable>
            <Pressable 
              className="py-4 px-6 rounded-3xl min-w-[120px] items-center shadow-sm"
              style={{ backgroundColor: '#E4405F' }}
              onPress={() => handleLinkPress('https://instagram.com/OfficialMrDJ')}
            >
              <Text className="text-white text-base font-semibold">📸 Instagram</Text>
            </Pressable>
            <Pressable 
              className="py-4 px-6 rounded-3xl min-w-[120px] items-center shadow-sm"
              style={{ backgroundColor: '#FF0000' }}
              onPress={() => handleLinkPress('https://youtube.com/@MrDJsArcade')}
            >
              <Text className="text-white text-base font-semibold">🎥 YouTube</Text>
            </Pressable>
          </View>
          <Pressable 
            className="bg-green-600 py-6 px-8 rounded-lg items-center shadow-lg mt-3"
            onPress={() => handleLinkPress('https://www.DavidJGrimsley.com')}
          >
            <Text className="text-white text-lg font-bold mb-1">🌐 Visit My Portfolio</Text>
            <Text className="text-purple-300 text-sm font-medium">www.DavidJGrimsley.com</Text>
          </Pressable>
          <View className="flex-row justify-between gap-4 mt-3">
            <Pressable 
              className="flex-1 bg-purple-300 py-4 px-6 rounded-md items-center shadow-sm"
              onPress={() => openAgreement('termsOfService')}
            >
              <Text className="text-white text-sm font-semibold text-center">📄 Terms of Service</Text>
            </Pressable>
            <Pressable 
              className="flex-1 bg-purple-300 py-4 px-6 rounded-md items-center shadow-sm"
              onPress={() => openAgreement('privacyPolicy')}
            >
              <Text className="text-white text-sm font-semibold text-center">🔒 Privacy Policy</Text>
            </Pressable>
          </View>
          {/* Development Helper */}
          {__DEV__ && (
            <View>
              <Pressable
                className="bg-red-500 py-3 px-6 rounded items-center mt-4"
                onPress={resetOnboarding}
              >
                <Text className="text-white text-sm font-semibold">🔄 Reset Onboarding (Dev)</Text>
              </Pressable>
              <Link href="/sign-in" asChild push>
                <Pressable
                  className="bg-red-500 py-3 px-6 rounded items-center mt-4"
                >
                  <Text className="text-white text-sm font-semibold">🔄 Create Account or Sign up(Dev-supabase)</Text>
                </Pressable>
              </Link>
              <Pressable
                onPress={logIn}
                // style={styles.devButton}
              >
                <Text 
                // style={styles.devButtonText}
                >🔄 Log In (Dev)</Text>
              </Pressable>
              <Pressable
                onPress={logOut}
                className="bg-red-500 py-3 px-6 rounded items-center mt-4"
              >
                <Text className="text-white text-sm font-semibold">🔄 Log Out (Dev)</Text>
              </Pressable>
            </View>
          )}
        </View>
        <ShowAgreement
          visible={showAgreementModal}
          onClose={closeAgreement}
          agreementType={agreementType}
        />
      </ScreenContent>
      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </>
  );
}
