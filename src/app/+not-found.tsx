import { Link, Stack } from 'expo-router';
import { PageShell } from '@/src/components/PageShell';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <PageShell title="Oops!" subtitle="This screen doesn't exist.">
        <Link href="/" className="mt-4 py-4">
          <ThemedText type="link" className="text-tint">
            Go to home screen!
          </ThemedText>
        </Link>
      </PageShell>
    </>
  );
}
