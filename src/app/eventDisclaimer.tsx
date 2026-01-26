import { Stack, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform, View, Linking, Pressable } from 'react-native';

import { PageShell } from '@/src/components/PageShell';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';

export default function EventDisclaimer() {
  const { eventData } = useLocalSearchParams<{ eventData?: string }>();
  
  // Parse event data or use default data
  let eventInfo = {
    eventName: 'Sample Event',
    startDate: 'January 1, 2025',
    endDate: 'December 31, 2025',
    description: 'This is a sample event for demonstration purposes.',
  };
  
  if (eventData) {
    try {
      const parsed = JSON.parse(eventData);
      eventInfo = { ...eventInfo, ...parsed };
    } catch (error) {
      console.warn('Failed to parse event data:', error);
    }
  }

  return (
    <>
      <Stack.Screen options={{ title: 'Event Information' }} />
      <PageShell title="Event Information" subtitle="Community challenge details">
        <View className="gap-4">
          <ThemedText className="text-secondary text-center">
            This is information about the{' '}
            <ThemedText className="text-error font-semibold">{eventInfo.eventName}</ThemedText>{' '}
            community challenge.
          </ThemedText>

          <View className="bg-white rounded-2xl p-4 border-l-4 border-accent">
            <ThemedText type="subtitle" className="text-themed mb-2">
              📅 Event Details
            </ThemedText>
            <ThemedText className="text-secondary">
              {eventInfo.description} The event runs from{' '}
              <ThemedText className="text-error font-semibold">
                {eventInfo.startDate} to {eventInfo.endDate}
              </ThemedText>
              .
            </ThemedText>
          </View>

          <View className="bg-white rounded-2xl p-4 border-l-4 border-accent">
            <ThemedText type="subtitle" className="text-themed mb-2">
              🎯 Community Challenge Info
            </ThemedText>
            <View className="gap-2">
              <ThemedText className="text-secondary">• This community tracker helps us monitor progress</ThemedText>
              <ThemedText className="text-secondary">• Participate responsibly and follow community guidelines</ThemedText>
              <ThemedText className="text-secondary">• Check for official updates regularly</ThemedText>
            </View>
            <ThemedText className="text-accent font-semibold mt-3">
              Let&apos;s work together to achieve our community goals!
            </ThemedText>
          </View>

          <View className="bg-white rounded-2xl p-4 border-l-4 border-accent">
            <ThemedText type="subtitle" className="text-themed mb-2">
              📚 Resources
            </ThemedText>
            <ThemedText className="text-secondary mb-3">
              For more information about community events and challenges:
            </ThemedText>
            <Pressable
              className="bg-accent rounded-lg p-3 items-center"
              onPress={() => Linking.openURL('https://example.com')}
            >
              <ThemedText className="text-white font-semibold">🔗 Community Guidelines</ThemedText>
            </Pressable>
          </View>

          <View className="bg-success rounded-2xl p-4 items-center">
            <ThemedText type="subtitle" className="text-white mb-2">
              🎁 Community Benefits
            </ThemedText>
            <View className="bg-white rounded-xl p-3 w-full">
              <ThemedText className="text-themed">• Participate in community challenges</ThemedText>
              <ThemedText className="text-themed">• Connect with other community members</ThemedText>
            </View>
          </View>
        </View>
      </PageShell>
      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </>
  );
}
