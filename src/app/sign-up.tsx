import { View } from 'react-native';
import { PageShell } from '@/src/components/PageShell';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';
import Account from '@/src/components/Auth/Account';
import { useAuthStore } from '~/store/authStore';

export default function SignUpScreen() {
  const { session } = useAuthStore();
  
  // This screen should only be accessible when logged in but profile incomplete
  if (!session) {
    return (
      <PageShell title="Welcome to TemplateApp" subtitle="Complete your profile.">
        <View>
          <ThemedText className="text-secondary text-center">
            Please sign in first to complete your profile.
          </ThemedText>
        </View>
      </PageShell>
    );
  }

  return (
    <PageShell title="Complete Your Profile">
      <Account session={session} isSignUp={true} />
    </PageShell>
  );
}
