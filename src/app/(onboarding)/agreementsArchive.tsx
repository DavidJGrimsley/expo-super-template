import { Stack, Link } from 'expo-router';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';

import { Button } from '~/components/Button';
import { ShowAgreement } from '@/src/components/dox/ShowAgreement';
import { useOnboardingStore } from '~/store/onboardingStore';
import { PageShell } from '@/src/components/PageShell';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';

export default function OnboardingAgreementsScreen() {
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  
  const { 
    hasAcceptedTerms, 
    hasAcceptedPrivacy, 
    acceptTerms, 
    acceptPrivacy 
  } = useOnboardingStore();

  const canContinue = hasAcceptedTerms && hasAcceptedPrivacy;

  const handleAcceptTerms = () => {
    acceptTerms();
    setShowTermsModal(false);
  };

  const handleAcceptPrivacy = () => {
    acceptPrivacy();
    setShowPrivacyModal(false);
  };

  return (
    <PageShell title="Legal Agreements" subtitle="Before we begin, please review and accept our terms.">
      <Stack.Screen options={{ title: '' }} />
      <StatusBar style="auto" />

      <View className="gap-4">
        <View className="bg-white rounded-2xl p-4 border border-accent">
          <View className="flex-row items-center justify-between mb-2">
            <ThemedText className="text-themed font-semibold">📄 Terms of Service</ThemedText>
            <ThemedText className={hasAcceptedTerms ? 'text-success' : 'text-secondary'}>
              {hasAcceptedTerms ? '✓' : '○'}
            </ThemedText>
          </View>
          <ThemedText className="text-secondary mb-3">
            Understand how to use Template App responsibly and what we expect from our community.
          </ThemedText>
          <Button
            title={hasAcceptedTerms ? "Accepted" : "Review & Accept"}
            onPress={() => setShowTermsModal(true)}
            style={{ backgroundColor: hasAcceptedTerms ? '#38a169' : '#723B80' }}
          />
        </View>

        <View className="bg-white rounded-2xl p-4 border border-accent">
          <View className="flex-row items-center justify-between mb-2">
            <ThemedText className="text-themed font-semibold">🔒 Privacy Policy</ThemedText>
            <ThemedText className={hasAcceptedPrivacy ? 'text-success' : 'text-secondary'}>
              {hasAcceptedPrivacy ? '✓' : '○'}
            </ThemedText>
          </View>
          <ThemedText className="text-secondary mb-3">
            Learn how we protect your data and respect your privacy while using our app.
          </ThemedText>
          <Button
            title={hasAcceptedPrivacy ? "Accepted" : "Review & Accept"}
            onPress={() => setShowPrivacyModal(true)}
            style={{ backgroundColor: hasAcceptedPrivacy ? '#38a169' : '#723B80' }}
          />
        </View>

        {canContinue && (
          <View className="bg-success rounded-xl p-4 items-center">
            <ThemedText className="text-white font-semibold">
              🎉 Great! You&apos;re all set to continue
            </ThemedText>
          </View>
        )}

        <Link href="./final" asChild push>
          <Button
            title="Continue"
            disabled={!canContinue}
            style={{ backgroundColor: canContinue ? '#0E668B' : '#687076' }}
          />
        </Link>
      </View>

      <ShowAgreement
        visible={showTermsModal}
        onClose={hasAcceptedTerms ? () => setShowTermsModal(false) : handleAcceptTerms}
        agreementType="termsOfService"
      />

      <ShowAgreement
        visible={showPrivacyModal}
        onClose={hasAcceptedPrivacy ? () => setShowPrivacyModal(false) : handleAcceptPrivacy}
        agreementType="privacyPolicy"
      />
    </PageShell>
  );
}
