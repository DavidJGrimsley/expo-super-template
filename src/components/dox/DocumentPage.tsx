import React from 'react';
import { 
  View, 
  ScrollView, 
  SafeAreaView 
} from 'react-native';

import documentsData from '~/constants/documents.json';
import ErrorMessage from '~/components/meta/Error';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';

type DocumentType = 'termsOfService' | 'privacyPolicy';

interface DocumentPageProps {
  documentType: DocumentType;
}

export const DocumentPage: React.FC<DocumentPageProps> = ({ documentType }) => {
  const document = documentsData[documentType];
  const isValidDocument = document && document.sections && Array.isArray(document.sections);
  
  // Get the title based on document type
  const getTitle = () => {
    if (documentType === 'termsOfService') {
      return 'Terms of Service';
    } else {
      return 'Privacy Policy';
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      {!isValidDocument ? (
        <ErrorMessage
          title="Document Error"
          description={`Could not load the ${getTitle()} document.`}
          error={`Document data for '${documentType}' is missing or invalid.`}
        />
      ) : (
        <ScrollView className="flex-1" showsVerticalScrollIndicator={true}>
          <View className="p-6">
            <ThemedText headingLevel={2} visualHeadingLevel={2} className="text-themed text-center mb-2">
              {getTitle()}
            </ThemedText>
            <ThemedText className="text-secondary text-center mb-8">
              Last Updated: {(document as any).lastUpdated || (document as any).effectiveDate}
            </ThemedText>
            {document.sections.map((section, index) => (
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
      )}
    </SafeAreaView>
  );
};
