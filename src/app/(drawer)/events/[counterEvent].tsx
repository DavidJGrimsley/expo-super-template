import React from 'react';
import { ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import Head from 'expo-router/head';
import { EventCounter } from '~/components/EventCounter';
import { eventConfig } from '@/src/constants/eventConfig';
import { EventCounterAPI } from '@/src/components/EventCounterAPI';

// Static generation for all event slugs
export async function generateStaticParams(): Promise<{ counterEvent: string }[]> {
  // Use the keys from eventConfig as the valid event slugs
  return Object.keys(eventConfig).map((key) => ({ counterEvent: key }));
}

export default function CounterEvent() {
  const { counterEvent } = useLocalSearchParams<{ counterEvent: string }>();
  
  // Ensure counterEvent is a string (handle both array and string cases)
  let eventSlug = Array.isArray(counterEvent) ? counterEvent[0] : counterEvent;
  
  // During static generation, we might get the literal route parameter
  // In this case, we'll use client-side routing to get the actual parameter
  if (eventSlug === '[counterEvent]' || !eventSlug) {
    // Try to get from the current URL if we're on the client
    if (typeof window !== 'undefined') {
      const pathname = window.location.pathname;
      const match = pathname.match(/\/events\/([^\/]+)$/);
      if (match && match[1] && eventConfig[match[1] as keyof typeof eventConfig]) {
        eventSlug = match[1];
      }
    }
    
    // If we still don't have a valid slug, default to the first available event
    if (!eventSlug || eventSlug === '[counterEvent]' || !eventConfig[eventSlug as keyof typeof eventConfig]) {
      eventSlug = Object.keys(eventConfig)[0]; // Default to first event
    }
  }
  
  // Get the event configuration for this Pokemon
  const config = eventSlug ? eventConfig[eventSlug as keyof typeof eventConfig] : null;
  
  // If no config found, try the first available event as fallback
  const finalConfig = config || eventConfig[Object.keys(eventConfig)[0] as keyof typeof eventConfig];
  const finalEventSlug = config ? eventSlug : Object.keys(eventConfig)[0];

  // SEO meta content
  const title = finalConfig.eventTitle;
  const description = finalConfig.eventDescription;
  const keywords = `${finalConfig.eventTitle}, event, counter, app`;
  // Structured data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "author": {
      "@type": "Organization",
      "name": "TemplateApp"
    },
    "publisher": {
      "@type": "Organization",
      "name": "TemplateApp"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://templateapp.app/events/${finalEventSlug}`
    },
    "keywords": keywords,
    "about": {
      "@type": "SoftwareApplication",
      "name": "TemplateApp"
    }
  };

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </Head>
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <EventCounterAPI
          eventTitle={finalConfig.eventTitle}
          eventDescription={finalConfig.eventDescription}
          eventKey={finalEventSlug}
          startDate={finalConfig.startDate}
          endDate={finalConfig.endDate}
          targetCount={finalConfig.targetCount}
          maxRewards={finalConfig.maxRewards}
        />
        {/* <EventCounter
          eventTitle={finalConfig.eventTitle}
          eventDescription={finalConfig.eventDescription}
          eventKey={finalEventSlug}
          startDate={finalConfig.startDate}
          endDate={finalConfig.endDate}
          targetCount={finalConfig.targetCount}
          maxRewards={finalConfig.maxRewards}
        /> */}
      </ScrollView>
    </>
  );
}
