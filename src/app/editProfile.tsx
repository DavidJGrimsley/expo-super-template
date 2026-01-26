import { StatusBar } from 'expo-status-bar';
import { Platform } from 'react-native';

import { useAuthStore } from '~/store/authStore';
import Account from '../components/Auth/Account';
import { PageShell } from '@/src/components/PageShell';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';

export default function EditProfile() {
  const { user, session, isLoggedIn } = useAuthStore();

  return (
    <>
      <PageShell title="Edit Profile" subtitle="Update your profile details.">
        <ThemedText className="text-secondary text-center">
          Edit your profile information below. Soon we will have more information on your profile such as your gamertag in certain games.
        </ThemedText>
        {isLoggedIn && user && session && <Account session={session} />}
      </PageShell>
      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </>
  );
}
