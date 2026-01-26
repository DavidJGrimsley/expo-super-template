import { Stack } from 'expo-router';
import { View } from 'react-native';

import { PageShell } from '@/src/components/PageShell';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';
import { NewestFeature } from '@/src/components/meta/NewestFeature';

export default function Home() {
  return (
    <>
      <Stack.Screen options={{ title: 'TemplateApp' }} />
      <PageShell
        title="TemplateApp"
        subtitle="A UniWind-ready starter scaffold with reusable primitives."
      >
        <View className="gap-6">
          <View className="bg-white rounded-2xl p-6 border border-accent">
            <ThemedText type="subtitle" className="text-themed mb-4">
              🎉 Latest Features
            </ThemedText>

            <NewestFeature
              title="Sample Feature"
              description="This is a sample feature description. You can customize this for your app."
              path="/(drawer)/resources/sample"
            />

            <ThemedText type="subtitle" className="text-themed mt-6 mb-2">
              🎉 Latest Events
            </ThemedText>
            <ThemedText type="subtitle" className="text-themed mb-4">
              🎉 Latest News
            </ThemedText>

            <View className="bg-background p-4 rounded-xl border-l-4 border-error">
              <ThemedText type="subtitle" className="text-themed mb-2">
                Sample Event Series
              </ThemedText>
              <ThemedText className="text-secondary mb-2">
                Multiple sample events and challenges! Each event runs with different themes and
                special rewards.
              </ThemedText>
              <ThemedText className="text-error text-xs font-semibold">Ongoing Series</ThemedText>
            </View>
          </View>

          <View className="bg-background rounded-2xl p-6 border border-accent">
            <ThemedText type="subtitle" className="text-themed mb-4">
              🌟 Features
            </ThemedText>

            <View className="flex-row flex-wrap justify-between">
              <View className="bg-white p-4 rounded-xl w-[48%] mb-4 shadow-sm">
                <ThemedText type="subtitle" className="text-themed mb-2">
                  Global Counters
                </ThemedText>
                <ThemedText className="text-secondary">
                  Track community progress on challenges with real-time counters
                </ThemedText>
              </View>

              <View className="bg-white p-4 rounded-xl w-[48%] mb-4 shadow-sm">
                <ThemedText type="subtitle" className="text-themed mb-2">
                  Event Updates
                </ThemedText>
                <ThemedText className="text-secondary">
                  Stay informed about the latest events and news
                </ThemedText>
              </View>

              <View className="bg-white p-4 rounded-xl w-[48%] mb-4 shadow-sm">
                <ThemedText type="subtitle" className="text-themed mb-2">
                  Resources
                </ThemedText>
                <ThemedText className="text-secondary">
                  Get tips and resources for various activities
                </ThemedText>
              </View>

              <View className="bg-white p-4 rounded-xl w-[48%] mb-4 shadow-sm">
                <ThemedText type="subtitle" className="text-themed mb-2">
                  Community Driven
                </ThemedText>
                <ThemedText className="text-secondary">
                  Join thousands of users working together towards common goals
                </ThemedText>
              </View>
            </View>
          </View>
        </View>
      </PageShell>
    </>
  );
}
