import Auth from '@/src/components/Auth/SignIn';
import { PageShell } from '@/src/components/PageShell';


export default function SignInScreen() {
  return (
    <PageShell title="Welcome to TemplateApp" subtitle="Sign in to continue.">
      <Auth />
    </PageShell>
  );
}
