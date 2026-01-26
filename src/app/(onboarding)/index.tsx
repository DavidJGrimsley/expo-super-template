import React from 'react';
import { Stack, useRouter } from 'expo-router';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Button } from "~/components/Button";
import { PrettyText } from '@/src/components/TextTheme/PrettyText';
import { PageShell } from '@/src/components/PageShell';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';

export default function OnboardingWelcomeScreen() {
  const router = useRouter();
  
  return (
    <PageShell scroll={false} title="Welcome to" subtitle="A flexible starter experience for your product.">
      <Stack.Screen options={{ title: '' }} />
      <StatusBar style="auto" />

      <View className="items-center gap-6">
        <PrettyText text="Template App" />

        <View className="w-full gap-4">
          <View className="flex-row items-center gap-3">
            <ThemedText className="text-2xl">🧭</ThemedText>
            <ThemedText className="text-themed font-semibold">Guided Navigation</ThemedText>
          </View>
          <View className="flex-row items-center gap-3">
            <ThemedText className="text-2xl">📊</ThemedText>
            <ThemedText className="text-themed font-semibold">Community Event Counters</ThemedText>
          </View>
          <View className="flex-row items-center gap-3">
            <ThemedText className="text-2xl">📚</ThemedText>
            <ThemedText className="text-themed font-semibold">Resource Guides</ThemedText>
          </View>
          <View className="flex-row items-center gap-3">
            <ThemedText className="text-2xl">👥</ThemedText>
            <ThemedText className="text-themed font-semibold">Connect with Communities</ThemedText>
          </View>
        </View>

        <ThemedText className="text-secondary text-center">
          Bring your own brand, copy, and data. Use this template to launch a polished experience for any community.
        </ThemedText>

        <View className="w-full">
          <Button title="Get Started" onPress={() => router.push('/agreements')} />
        </View>
      </View>
    </PageShell>
  );
}
