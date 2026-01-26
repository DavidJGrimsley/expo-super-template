import React from 'react';
import { 
  View, 
  ScrollView, 
  Modal, 
  Pressable, 
  SafeAreaView 
} from 'react-native';

import documentsData from '@/src/constants/documents.json';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';

type AgreementType = 'termsOfService' | 'privacyPolicy';

interface ShowAgreementProps {
  visible: boolean;
  onClose: () => void;
  agreementType: AgreementType;
}

export const ShowAgreement: React.FC<ShowAgreementProps> = ({ 
  visible, 
  onClose, 
  agreementType 
}) => {
  const agreement = documentsData[agreementType];
  
  // Get the title based on agreement type
  const getTitle = () => {
    if (agreementType === 'termsOfService') {
      return 'Terms of Service';
    } else {
      return 'Privacy Policy';
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      // onRequestClose={onClose}
    >
      <SafeAreaView className="flex-1 bg-background">
        <View className="bg-background border-b border-secondary p-6">
          <ThemedText headingLevel={2} visualHeadingLevel={2} className="text-themed text-center mb-1">
            {getTitle()}
          </ThemedText>
          <ThemedText className="text-secondary text-center mb-2">
            Last Updated: {agreement.lastUpdated}
          </ThemedText>
          <Pressable className="absolute right-6 top-6 h-8 w-8 items-center justify-center rounded-md bg-secondary" onPress={onClose}>
            <ThemedText type="subtitle" className="text-secondary">
              ✕
            </ThemedText>
          </Pressable>
        </View>
        
        <ScrollView className="flex-1" showsVerticalScrollIndicator={true}>
          <View className="p-6">
            {agreement.sections.map((section, index) => (
              <View key={index} className="mb-6">
                <ThemedText type="subtitle" className="text-themed mb-3 border-b border-secondary pb-2">
                  {section.title}
                </ThemedText>
                <ThemedText className="text-secondary">
                  {section.content}
                </ThemedText>
              </View>
            ))}
          </View>
        </ScrollView>
        
        <View className="border-t border-secondary bg-background p-6">
          <Pressable className="items-center rounded-md bg-primary px-4 py-3" onPress={onClose}>
            <ThemedText className="text-white-or-black font-semibold">Done</ThemedText>
          </Pressable>
        </View>
      </SafeAreaView>
    </Modal>
  );
};
