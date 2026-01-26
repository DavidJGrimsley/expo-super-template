import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Stack, SplashScreen } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Platform, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import "@/global.css"

import { 
  Molle_400Regular_Italic,
} from "@expo-google-fonts/molle";
import {
  Knewave_400Regular,
} from '@expo-google-fonts/knewave';
import {
  Roboto_400Regular,
  Roboto_500Medium,
  Roboto_700Bold,
} from '@expo-google-fonts/roboto';
import {
  RobotoSlab_400Regular,
  RobotoSlab_600SemiBold,
} from '@expo-google-fonts/roboto-slab';
import {
  RobotoCondensed_400Regular,
  RobotoCondensed_700Bold,
} from '@expo-google-fonts/roboto-condensed';
import {
  RobotoMono_400Regular,
  RobotoMono_700Bold,
} from '@expo-google-fonts/roboto-mono';
import {
  NotoSans_400Regular,
  NotoSans_600SemiBold,
  NotoSans_700Bold,
} from '@expo-google-fonts/noto-sans';
import {
  NotoSansDisplay_400Regular,
  NotoSansDisplay_600SemiBold,
  NotoSansDisplay_700Bold,
} from '@expo-google-fonts/noto-sans-display';
import {
  NotoSansMono_400Regular,
  NotoSansMono_700Bold,
} from '@expo-google-fonts/noto-sans-mono';
import {
  NotoSerif_400Regular,
  NotoSerif_600SemiBold,
  NotoSerif_700Bold,
} from '@expo-google-fonts/noto-serif';
import {
  NotoSerifDisplay_400Regular,
  NotoSerifDisplay_600SemiBold,
  NotoSerifDisplay_700Bold,
} from '@expo-google-fonts/noto-serif-display';
import {
  LondrinaShadow_400Regular,
} from '@expo-google-fonts/londrina-shadow';

import { useAuthStore } from '~/store/authStore';
import { useOnboardingStore } from '~/store/onboardingStore';
import { HeaderTitle, styles } from '@/src/components/ui/HeaderComponents';
import Loading from '../components/animation/LoadingAnim';

const isWeb = Platform.OS === 'web';

if (!isWeb) {
  SplashScreen.preventAutoHideAsync().catch(() => {
    // no-op
  });
}

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  initialRouteName: '(drawer)',
};

function LoadingOverlay() {
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowAnimation(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!showAnimation) return null;

  return (
    <View
      style={{ position: 'fixed', top: 0, right: 0, bottom: 0, left: 0, zIndex: 9999 }}
    >
      <Loading />
    </View>
  );
}

function AppStack() {
  const {
    isLoggedIn,
  } = useAuthStore();

  const { hasCompletedOnboarding } = useOnboardingStore();

  // Skip onboarding on web platform
  const shouldShowOnboarding = (Platform.OS !== 'web' && !hasCompletedOnboarding) || (isLoggedIn && !hasCompletedOnboarding);

  return (
    <Stack>
      <Stack.Protected guard={shouldShowOnboarding}>
        <Stack.Screen name="(onboarding)" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={!shouldShowOnboarding}>
        <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
        <Stack.Screen
          name="eventDisclaimer"
          options={{
            headerTitle: () => <HeaderTitle title="Event Disclaimer" />,
            presentation: 'modal',
            headerStyle: styles.headerStyle,
          }}
        />
        <Stack.Screen
          name="appInfo"
          options={{
            headerTitle: () => <HeaderTitle title="App Information" />,
            presentation: 'modal',
            headerStyle: styles.headerStyle,
          }}
        />
        <Stack.Screen
          name="resourcesInfo"
          options={{
            headerTitle: () => <HeaderTitle title="Resources Info" />,
            presentation: 'modal',
            headerStyle: styles.headerStyle,
          }}
        />
        <Stack.Protected guard={!isLoggedIn}>
          <Stack.Screen name="sign-in" options={{ headerShown: false }} />
          <Stack.Screen name="sign-up" options={{ headerShown: false }} />
        </Stack.Protected>
        <Stack.Protected guard={isLoggedIn}>
          <Stack.Screen
            name="editProfile"
            options={{
              headerTitle: () => <HeaderTitle title="Edit Profile" />,
              presentation: 'modal',
              headerStyle: styles.headerStyle,
            }}
          />
        </Stack.Protected>
      </Stack.Protected>
    </Stack>
  );
}

function RootLayoutWebSSR() {
  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <View className="flex-1">
          <View className="flex-1" style={{ opacity: 0 }}>
            <AppStack />
          </View>
          <LoadingOverlay />
        </View>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

function RootLayoutClient() {
  // Load Google Fonts
  const [fontsLoaded] = useFonts({
  'Molle': Molle_400Regular_Italic,
  'Knewave': Knewave_400Regular,
    'Roboto': Roboto_400Regular,
    'Roboto-Medium': Roboto_500Medium,
    'Roboto-Bold': Roboto_700Bold,
    'Roboto Slab': RobotoSlab_400Regular,
    'Roboto Slab-SemiBold': RobotoSlab_600SemiBold,
    'Roboto Condensed': RobotoCondensed_400Regular,
    'Roboto Condensed-Bold': RobotoCondensed_700Bold,
    'Roboto Mono': RobotoMono_400Regular,
    'Roboto Mono-Bold': RobotoMono_700Bold,
    'Noto Sans': NotoSans_400Regular,
    'Noto Sans-SemiBold': NotoSans_600SemiBold,
    'Noto Sans-Bold': NotoSans_700Bold,
    'Noto Sans Display': NotoSansDisplay_400Regular,
    'Noto Sans Display-SemiBold': NotoSansDisplay_600SemiBold,
    'Noto Sans Display-Bold': NotoSansDisplay_700Bold,
    'Noto Sans Mono': NotoSansMono_400Regular,
    'Noto Sans Mono-Bold': NotoSansMono_700Bold,
    'Noto Serif': NotoSerif_400Regular,
    'Noto Serif-SemiBold': NotoSerif_600SemiBold,
    'Noto Serif-Bold': NotoSerif_700Bold,
    'Noto Serif Display': NotoSerifDisplay_400Regular,
    'Noto Serif Display-SemiBold': NotoSerifDisplay_600SemiBold,
    'Noto Serif Display-Bold': NotoSerifDisplay_700Bold,
    'Londrina Shadow': LondrinaShadow_400Regular,
  });

  const {
    _hasHydrated,
  } = useAuthStore();

  const { _hasHydratedOnboarding } = useOnboardingStore();

  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    if (!_hasHydrated || !_hasHydratedOnboarding || !fontsLoaded) return;

    if (Platform.OS === 'web') {
      const timeout = window.setTimeout(() => setAppIsReady(true), 2500);
      (document as any).fonts
        ?.ready
        .then(() => {
          window.clearTimeout(timeout);
          setAppIsReady(true);
        })
        .catch(() => {
          window.clearTimeout(timeout);
          setAppIsReady(true);
        });

      return () => {
        window.clearTimeout(timeout);
      };
    }

    setAppIsReady(true);
  }, [_hasHydrated, _hasHydratedOnboarding, fontsLoaded]);

  const onLayoutRootView = useCallback(() => {
    if (!appIsReady) return;
    if (Platform.OS === 'web') return;
    SplashScreen.hideAsync().catch(() => {
      // no-op
    });
  }, [appIsReady]);

  if (Platform.OS === 'web') {
    return (
      <SafeAreaProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <StatusBar style="auto" />
          <View className="flex-1">
            <View className="flex-1" style={{ opacity: appIsReady ? 1 : 0 }}>
              <AppStack />
            </View>
            {!appIsReady ? <LoadingOverlay /> : null}
          </View>
        </GestureHandlerRootView>
      </SafeAreaProvider>
    );
  }

  if (!appIsReady) return null;

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1 }} onLayout={onLayoutRootView}>
        <StatusBar style="auto" />
        <AppStack />
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

export default function RootLayout() {
  if (Platform.OS === 'web' && typeof window === 'undefined') return <RootLayoutWebSSR />;
  return <RootLayoutClient />;
}
