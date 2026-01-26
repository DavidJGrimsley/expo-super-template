import { View, ScrollView } from 'react-native';

import { ThemedText } from '@/src/components/TextTheme/ThemedText';

type ScreenContentProps = {
  title: string;
  path: string;
  children?: React.ReactNode;
};

export const ScreenContent = ({ title, path, children }: ScreenContentProps) => {
  return (
    <ScrollView className="flex-1">
      <View className="items-center bg-themed grow justify-center py-6">
        <ThemedText type="subtitle" className="text-themed">
          {title}
        </ThemedText>
        <View className="bg-accent h-px my-6 w-4/5" />
        {children}
      </View>
    </ScrollView>
  );
};
