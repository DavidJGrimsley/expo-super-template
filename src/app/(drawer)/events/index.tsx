import React from 'react';
import { Stack, Link } from 'expo-router';
import { View, Text, ScrollView, Pressable } from 'react-native';

import { eventConfig } from '@/src/constants/eventConfig';

interface EventCardProps {
  title: string;
  description: string;
  href: string;
  status: 'active' | 'upcoming' | 'ended';
  startDate?: string;
  endDate?: string;
}

const EventCard: React.FC<EventCardProps> = ({ title, description, href, status, startDate, endDate }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'active': return 'bg-green-600';
      case 'upcoming': return 'bg-orange-500';
      case 'ended': return 'bg-amber-700';
      default: return 'bg-amber-700';
    }
  };

  return (
    <Link href={href as any} asChild>
      <Pressable className="bg-white rounded-lg p-4 mb-4 shadow-sm border border-purple-300">
        <View className="flex-row justify-between items-start mb-3">
          <Text className="text-lg font-medium text-purple-900 flex-1 mr-3">{title}</Text>
          <View className={`px-3 py-1 rounded-md min-w-[70px] items-center ${getStatusColor()}`}>
            <Text className="text-white text-xs font-bold">
              {status === 'active' ? 'ACTIVE' : status === 'upcoming' ? 'UPCOMING' : 'ENDED'}
            </Text>
          </View>
        </View>
        <Text className="text-base text-purple-300 mb-1">{description}</Text>
        {endDate && (
          <>
            {(status === 'upcoming') && (
              <Text className="text-base text-black italic">Event starts: {startDate}</Text>
            )}
            {(status === 'active') && (
              <Text className="text-base text-black italic">Event ends: {endDate}</Text>
            )}
            {status === 'ended' && (
              <Text className="text-base text-black italic">Event ended: {endDate}</Text>
            )}
          </>
        )}
      </Pressable>
    </Link>
  );
};

// Helper function to determine event status based on dates
const getEventStatus = (startDate: string, endDate: string): 'active' | 'upcoming' | 'ended' => {
  const now = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (now < start) return 'upcoming';
  if (now < end) return 'active';
  return 'ended';
};

// Format date to user-friendly format
const formatUserFriendlyDate = (dateString: string) => {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' local time';
  } catch (error) {
    console.error('Error formatting date:', error);
    return new Date(dateString).toLocaleDateString() + ' local time';
  }
};

export default function EventsIndex() {
  // Generate events from our configuration
  const events = Object.entries(eventConfig).map(([key, config]) => ({
    title: config.eventTitle,
    description: config.eventDescription,
    href: `/(drawer)/events/${key}` as any,
    status: getEventStatus(config.startDate, config.endDate),
    startDate: formatUserFriendlyDate(config.startDate),
    endDate: formatUserFriendlyDate(config.endDate),
  }));

  return (
    <>
      <Stack.Screen options={{ title: 'Community Events' }} />
      <ScrollView className="flex-1 bg-purple-100">
        <View className="p-6 pb-4">
          <Text className="text-xl font-medium text-black mb-1">Participate in community challenges and events!</Text>
        </View>

        <View className="px-6">
          {events.map((event, index) => (
            <EventCard
              key={index}
              title={event.title}
              description={event.description}
              href={event.href}
              status={event.status}
              startDate={event.startDate}
              endDate={event.endDate}
            />
          ))}
        </View>

        {events.length === 0 && (
          <View className="p-8 items-center">
            <Text className="text-lg font-medium text-amber-700 text-center mb-1">No events available at the moment.</Text>
            <Text className="text-base text-amber-700 text-center">Check back later for new community events!</Text>
          </View>
        )}
      </ScrollView>
    </>
  );
}
