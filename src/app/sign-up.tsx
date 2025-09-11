import { View, Text } from 'react-native';
import { ScreenContent } from '@/src/components/ui/ScreenContent';
import Account from '@/src/components/Auth/Account';
import { useAuthStore } from '~/store/authStore';

export default function SignUpScreen() {
  const { session } = useAuthStore();
  
  // This screen should only be accessible when logged in but profile incomplete
  if (!session) {
    return (
      <ScreenContent path="app/sign-up.tsx" title="Welcome to TemplateApp">
        <View>
          <Text className="text-base text-black text-center">Please sign in first to complete your profile.</Text>
        </View>
      </ScreenContent>
    );
  }

  return (
    <ScreenContent path="app/sign-up.tsx" title="Complete Your Profile">
      <Account session={session} isSignUp={true} />
    </ScreenContent>
  );
}
