import { Stack } from 'expo-router';
import { View } from 'react-native';

import { PageShell } from '@/src/components/PageShell';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';

export default function ResourcesScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Resources' }} />
      <PageShell
        title="Resources"
        subtitle="Curated links, docs, and community touchpoints."
      >
        <View className="gap-4">
          <View className="bg-white rounded-2xl p-4 border-l-4 border-accent">
            <ThemedText type="subtitle" className="text-themed mb-2">
              📚 Sample Resource
            </ThemedText>
            <ThemedText className="text-secondary">
              This is a sample resource. You can add your own resources here.
            </ThemedText>
          </View>

          <View className="bg-white rounded-2xl p-4 border-l-4 border-accent">
            <ThemedText type="subtitle" className="text-themed mb-2">
              Documentation
            </ThemedText>
            <ThemedText className="text-secondary">
              Add links to your documentation, guides, or helpful resources.
            </ThemedText>
          </View>

          <View className="bg-white rounded-2xl p-4 border-l-4 border-accent">
            <ThemedText type="subtitle" className="text-themed mb-2">
              Community
            </ThemedText>
            <ThemedText className="text-secondary">
              Connect with the community through your various channels.
            </ThemedText>
          </View>
        </View>
      </PageShell>
    </>
  );
}
