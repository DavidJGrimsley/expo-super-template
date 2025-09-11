import { Stack } from 'expo-router';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

import { Container } from '@/src/components/ui/Container';
import { theme } from '@/src/constants/style/theme';

export default function ResourcesScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Resources' }} />
      <Container>
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📚 Available Resources</Text>
            
            <View style={styles.resourceCard}>
              <Text style={styles.resourceTitle}>Sample Resource</Text>
              <Text style={styles.resourceDescription}>
                This is a sample resource. You can add your own resources here.
              </Text>
            </View>
            
            <View style={styles.resourceCard}>
              <Text style={styles.resourceTitle}>Documentation</Text>
              <Text style={styles.resourceDescription}>
                Add links to your documentation, guides, or helpful resources.
              </Text>
            </View>
            
            <View style={styles.resourceCard}>
              <Text style={styles.resourceTitle}>Community</Text>
              <Text style={styles.resourceDescription}>
                Connect with the community through our various channels.
              </Text>
            </View>
          </View>
        </ScrollView>
      </Container>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 0,
  },
  section: {
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.light.white,
  },
  sectionTitle: {
    ...theme.typography.header,
    color: theme.colors.light.text,
    marginBottom: theme.spacing.md,
    textAlign: 'center',
  },
  resourceCard: {
    backgroundColor: theme.colors.light.background,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.light.primary,
  },
  resourceTitle: {
    ...theme.typography.subheader,
    color: theme.colors.light.text,
    marginBottom: theme.spacing.sm,
  },
  resourceDescription: {
    ...theme.typography.copy,
    color: theme.colors.light.brown,
  },
});
