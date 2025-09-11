import { Stack } from 'expo-router';
import { ComingSoon } from '@/src/components/meta/ComingSoon';

import { Container } from '@/src/components/ui/Container';
import { ScreenContent } from '@/src/components/ui/ScreenContent';

export default function Home() {
  return (
    <>
      <Stack.Screen options={{ title: 'Tab One' }} />
      <Container>
        <ScreenContent path="app/(drawer)/(tabs)/index.tsx" title="Tab One">
          <ComingSoon />
        </ScreenContent>
      </Container>
    </>
  );
}
