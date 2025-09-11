import { ScreenContent } from '@/src/components/ui/ScreenContent';
import Auth from '@/src/components/Auth/SignIn';


export default function SignInScreen() {
  return (
    <ScreenContent path="app/sign-in.tsx" title="Welcome to TemplateApp">
      <Auth />
    </ScreenContent>
  );
}
