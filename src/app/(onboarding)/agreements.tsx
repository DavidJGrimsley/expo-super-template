import { Stack, useRouter } from 'expo-router';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';

import { Button } from "~/components/Button";
import { PrettyText } from '@/src/components/TextTheme/PrettyText';
import { ShowAgreement } from '@/src/components/dox/ShowAgreement';
import { useOnboardingStore } from "~/store/onboardingStore";
import { PageShell } from '@/src/components/PageShell';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';

export default function OnboardingWelcomeScreen() {
  const router = useRouter();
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

      <View className="items-center gap-6">
        <PrettyText text="Template App" />

        <View className="w-full gap-4">
          <View className="flex-row items-center justify-between bg-white rounded-xl p-4 border border-accent">
            <ThemedText className="text-themed font-semibold">Terms of Service</ThemedText>
            <Button
              title={hasAcceptedTerms ? "Accepted" : "Review & Accept"}
              onPress={() => setShowTermsModal(true)}
              style={{ backgroundColor: hasAcceptedTerms ? '#38a169' : '#723B80' }}
            />
          </View>

          <View className="flex-row items-center justify-between bg-white rounded-xl p-4 border border-accent">
            <ThemedText className="text-themed font-semibold">Privacy Policy</ThemedText>
            <Button
              title={hasAcceptedPrivacy ? "Accepted" : "Review & Accept"}
              onPress={() => setShowPrivacyModal(true)}
              style={{ backgroundColor: hasAcceptedPrivacy ? '#38a169' : '#723B80' }}
            />
          </View>
        </View>

        {canContinue && (
          <View className="bg-success rounded-xl p-4 w-full items-center">
            <ThemedText className="text-white font-semibold">
              🎉 Great! You&apos;re all set to continue
            </ThemedText>
          </View>
        )}

        <View className="w-full">
          <Button
            title="Continue"
            disabled={!canContinue}
            onPress={() => router.push('/finalWithCannon')}
            style={{ backgroundColor: canContinue ? '#0E668B' : '#687076' }}
          />
        </View>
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
