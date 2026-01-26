import { Link, Stack } from 'expo-router';
import { View } from 'react-native';

import { PageShell } from '@/src/components/PageShell';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';
import { Button } from '~/components/Button';

export default function CheckSignin() {
  return (
    <>
      <Stack.Screen options={{ title: 'Tab One' }} />
      <PageShell title="Community" subtitle="Sign in to unlock social features.">
        <View className="gap-4">
          <ThemedText className="text-secondary">
            In order to use the social features, you need to be signed in. Click the
            button below to sign in or create an account. You can still explore the
            rest of the app from the navigation menu, but signing in unlocks more.
          </ThemedText>
          <Link href="/sign-in" asChild push>
            <Button title="Sign In / Create Account" />
          </Link>
        </View>
      </PageShell>
    </>
  );
}
