import { Stack } from 'expo-router';
import { FontShowcase } from '@/src/components/meta/FontShowcase';

import { Container } from '@/src/components/ui/Container';

export default function Home() {
  return (
    <>
      <Stack.Screen options={{ title: 'Font Showcase' }} />
      <Container>
        <FontShowcase />
        {/* <DigitalClock /> */}
      </Container>
    </>
  );
}
