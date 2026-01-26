import React from 'react';
import { Stack, Link } from 'expo-router';
import { View, Pressable } from 'react-native';

import { eventConfig } from '@/src/constants/eventConfig';
import { PageShell } from '@/src/components/PageShell';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';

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
      case 'active': return 'bg-success';
      case 'upcoming': return 'bg-warning';
      case 'ended': return 'bg-accent';
      default: return 'bg-accent';
    }
  };

  return (
    <Link href={href as any} asChild>
      <Pressable className="bg-white rounded-2xl p-4 mb-4 shadow-sm border border-accent">
        <View className="flex-row justify-between items-start mb-3">
          <ThemedText type="subtitle" className="text-themed flex-1 mr-3">
            {title}
          </ThemedText>
          <View className={`px-3 py-1 rounded-md min-w-24 items-center ${getStatusColor()}`}>
            <ThemedText className="text-white text-xs font-bold">
              {status === 'active' ? 'ACTIVE' : status === 'upcoming' ? 'UPCOMING' : 'ENDED'}
            </ThemedText>
          </View>
        </View>
        <ThemedText className="text-secondary mb-1">{description}</ThemedText>
        {endDate && (
          <>
            {status === 'upcoming' && (
              <ThemedText className="text-themed italic">Event starts: {startDate}</ThemedText>
            )}
            {status === 'active' && (
              <ThemedText className="text-themed italic">Event ends: {endDate}</ThemedText>
            )}
            {status === 'ended' && (
              <ThemedText className="text-themed italic">Event ended: {endDate}</ThemedText>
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
      <PageShell
        title="Community Events"
        subtitle="Participate in community challenges and events!"
      >
        <View>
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
          <View className="items-center mt-6">
            <ThemedText type="subtitle" className="text-warning text-center mb-1">
              No events available at the moment.
            </ThemedText>
            <ThemedText className="text-secondary text-center">
              Check back later for new community events!
            </ThemedText>
          </View>
        )}
      </PageShell>
    </>
  );
}
