import { Stack, Link } from 'expo-router';
import { useMemo } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';

import { Container } from '@/src/components/ui/Container';
import { NewestFeature } from '@/src/components/meta/NewestFeature';
import { eventConfig } from '@/src/constants/eventConfig';

const getEventStatus = (startDate: string, endDate: string): 'active' | 'upcoming' | 'ended' => {
  const now = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  if (now < start) return 'upcoming';
  if (now > end) return 'ended';
  return 'active';
};

const formatEventDate = (dateString: string, userLocale: string = 'en-US'): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString(userLocale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short'
  });
};

export default function Home() {
  return (
    <>
      <Stack.Screen options={{ title: 'TemplateApp' }} />
      <Container>
        <ScrollView className="flex-grow p-0">
          <View className="p-6 bg-white">
            <Text className="text-xl font-medium text-black mb-4">🎉 Latest Features</Text>
            
            {/* Featured newest feature */}
            <NewestFeature
              title="Sample Feature"
              description="This is a sample feature description. You can customize this for your app."
              path="/(drawer)/resources/sample"
            />

            <Text className="text-xl font-medium text-black mb-4">🎉 Latest Events</Text>
            
            <Text className="text-xl font-medium text-black mb-4">🎉 Latest News</Text>
          
            <View className="bg-purple-100 p-4 rounded-lg mb-4 border-l-4 border-red-500">
              <Text className="text-lg font-medium text-black mb-3">Sample Event Series</Text>
              <Text className="text-base text-amber-700 mb-3">
                Multiple sample events and challenges! 
                Each event runs with different themes and special rewards.
              </Text>
              <Text className="text-xs text-red-500 font-medium">Ongoing Series</Text>
            </View>
          </View>

          <View className="p-6 bg-purple-100">
            <Text className="text-xl font-medium text-black mb-4">🌟 Features</Text>
            
            <View className="flex-row flex-wrap justify-between">
              <View className="bg-white p-4 rounded-lg w-5/12 mb-4 shadow-sm">
                <Text className="text-lg font-medium text-black mb-3">Global Counters</Text>
                <Text className="text-xs text-amber-700">
                  Track community progress on challenges with real-time counters
                </Text>
              </View>
              
              <View className="bg-white p-4 rounded-lg w-5/12 mb-4 shadow-sm">
                <Text className="text-lg font-medium text-black mb-3">Event Updates</Text>
                <Text className="text-xs text-amber-700">
                  Stay informed about the latest events and news
                </Text>
              </View>
              
              <View className="bg-white p-4 rounded-lg w-5/12 mb-4 shadow-sm">
                <Text className="text-lg font-medium text-black mb-3">Resources</Text>
                <Text className="text-xs text-amber-700">
                  Get tips and resources for various activities
                </Text>
              </View>
              
              <View className="bg-white p-4 rounded-lg w-5/12 mb-4 shadow-sm">
                <Text className="text-lg font-medium text-black mb-3">Community Driven</Text>
                <Text className="text-xs text-amber-700">
                  Join thousands of users working together towards common goals
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </Container>
    </>
  );
}
