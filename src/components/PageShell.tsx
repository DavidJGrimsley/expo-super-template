import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { cn } from '@/src/utils/cn';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';

export type PageShellProps = {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  scroll?: boolean;
  className?: string;
  contentClassName?: string;
};

export function PageShell({
  title,
  subtitle,
  children,
  scroll = true,
  className,
  contentClassName,
}: PageShellProps) {
  const content = (
    <View className={cn('w-full max-w-content px-6 py-8 mx-auto', contentClassName)}>
      {title ? (
        <View className="mb-6 gap-2">
          <ThemedText headingLevel={1} visualHeadingLevel={1} type="title">
            {title}
          </ThemedText>
          {subtitle ? (
            <ThemedText type="subtitle" className="text-secondary">
              {subtitle}
            </ThemedText>
          ) : null}
        </View>
      ) : null}
      {children}
    </View>
  );

  if (!scroll) {
    return (
      <SafeAreaView className={cn('flex-1 bg-themed', className)}>
        <View className="flex-1 items-center">{content}</View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className={cn('flex-1 bg-themed', className)}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="items-center">{content}</View>
      </ScrollView>
    </SafeAreaView>
  );
}
