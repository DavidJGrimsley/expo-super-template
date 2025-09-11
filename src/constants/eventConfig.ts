// Event configuration data for template events
// You can customize these for your specific use case
export const eventConfig = {
  'sample-event': {
    eventTitle: 'Sample Event Counter',
    eventDescription: "This is a sample event configuration. You can customize this for your app's needs.",
    startDate: '2025-01-01T00:00:00-00:00',
    endDate: '2025-12-31T23:59:59-00:00',
    targetCount: 10000,
    maxRewards: 20000,
  },
};

export type EventConfigKey = keyof typeof eventConfig;
export type EventConfig = typeof eventConfig[EventConfigKey];