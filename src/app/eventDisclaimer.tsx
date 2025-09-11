import { Stack, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform, Text, View, StyleSheet, Linking, Pressable, ScrollView } from 'react-native';

import { theme } from '../constants/style/theme';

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
        <ScrollView style={styles.container}>
          
          <Text style={styles.mainText}>
            This is information about the <Text style={styles.highlight}>{eventInfo.eventName}</Text> community challenge.
          </Text>
          
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📅 Event Details</Text>
            <Text style={styles.bodyText}>
              {eventInfo.description} The event runs from <Text style={styles.dateHighlight}>{eventInfo.startDate} to {eventInfo.endDate}</Text>.
            </Text>
          </View>
          
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>🎯 Community Challenge Info</Text>
            <View style={styles.tipsList}>
              <Text style={styles.tipItem}>• This community tracker helps us monitor progress</Text>
              <Text style={styles.tipItem}>• Participate responsibly and follow community guidelines</Text>
              <Text style={styles.tipItem}>• Check for official updates regularly</Text>
            </View>

            <Text style={styles.bodyText}>
              <Text style={styles.emphasis}>Let&apos;s work together to achieve our community goals!</Text>
            </Text>
          </View>
          
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📚 Resources</Text>
            <Text style={styles.bodyText}>
              For more information about community events and challenges:
            </Text>
            <View style={styles.linksList}>
              <Pressable 
                style={[styles.linkItem, styles.outsideLink]}
                onPress={() => Linking.openURL('https://example.com')}
              >
                <Text style={styles.linkText}>🔗 Community Guidelines</Text>
              </Pressable>
            </View>
          </View>
          
          <View style={styles.rewardsBanner}>
            <Text style={styles.rewardsTitle}>🎁 Community Benefits</Text>
            <View style={styles.rewardsDetails}>
              <Text style={styles.rewardsDetailItem}>
                • Participate in community challenges
              </Text>
              <Text style={styles.rewardsDetailItem}>
                • Connect with other community members
              </Text>
            </View>
          </View>
        </ScrollView>
      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.light.background,
  },
  warningBanner: {
    backgroundColor: '#FFF3CD',
    borderColor: '#FFEAA7',
    borderWidth: 2,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
  },
  warningIcon: {
    fontSize: 24,
    marginRight: theme.spacing.md,
  },
  warningTitle: {
    fontSize: theme.fontSizes.header,
    fontWeight: theme.fontWeights.bold,
    color: '#856404',
    flex: 1,
  },
  mainText: {
    ...theme.typography.copy,
    color: theme.colors.light.text,
    marginBottom: theme.spacing.lg,
    textAlign: 'center',
  },
  highlight: {
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.light.red,
  },
  section: {
    marginBottom: theme.spacing.xl,
    backgroundColor: theme.colors.light.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.light.primary,
  },
  sectionTitle: {
    ...theme.typography.header,
    color: theme.colors.light.text,
    marginBottom: theme.spacing.md,
  },
  bodyText: {
    ...theme.typography.copy,
    color: theme.colors.light.brown,
  },
  dateHighlight: {
    fontWeight: theme.fontWeights.semibold,
    color: theme.colors.light.red,
    backgroundColor: '#fdf2f2',
    paddingHorizontal: theme.spacing.xs,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
  },
  tipsList: {
    marginTop: theme.spacing.sm,
  },
  tipItem: {
    ...theme.typography.copy,
    color: theme.colors.light.brown,
    marginBottom: theme.spacing.xs,
    paddingLeft: theme.spacing.sm,
  },
  emphasis: {
    fontWeight: theme.fontWeights.semibold,
    color: theme.colors.light.primary,
  },
  rewardsBanner: {
    backgroundColor: '#E8F5E8',
    borderColor: theme.colors.light.accent,
    borderWidth: 2,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginTop: theme.spacing.sm,
    alignItems: 'center',
  },
  rewardsTitle: {
    fontSize: theme.fontSizes.header,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.light.accent,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  rewardsText: {
    ...theme.typography.copy,
    color: theme.colors.light.primary,
    textAlign: 'center',
  },
  rewardsDetails: {
    marginTop: theme.spacing.md,
    backgroundColor: theme.colors.light.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
    borderColor: theme.colors.light.accent,
  },
  rewardsDetailTitle: {
    fontSize: theme.fontSizes.subheader,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.light.accent,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  rewardsDetailItem: {
    ...theme.typography.copyBold,
    color: theme.colors.light.primary,
    marginBottom: theme.spacing.xs,
    paddingLeft: theme.spacing.xs,
  },
  rewardHighlight: {
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.light.accent,
    backgroundColor: '#E8F5E8',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
  },
  rewardsDetailFooter: {
    ...theme.typography.copy,
    color: theme.colors.light.primary,
    textAlign: 'center',
    marginTop: theme.spacing.sm,
    fontStyle: 'italic',
  },
  linksList: {
    marginTop: theme.spacing.md,
  },
  linkItem: {
    borderWidth: 1,
    borderRadius: theme.borderRadius.sm,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  pokemonLink: {
    backgroundColor: theme.colors.light.red,
    // textShadowColor: theme.colors.light.white,
    borderColor: theme.colors.light.brown,
  },
  myLink: {
    backgroundColor: theme.colors.light.secondary,
    borderColor: theme.colors.light.primary,
  },
  outsideLink: {
    backgroundColor: theme.colors.light.accent,
    borderColor: theme.colors.light.primary,
  },
  linkText: {
    ...theme.typography.copyBold,
    // color: theme.colors.light.primary,
  },
});
