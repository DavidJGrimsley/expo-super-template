import React from 'react';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { Link, usePathname, type Href } from 'expo-router';
import { Pressable, View } from 'react-native';

import { ThemedText } from '@/src/components/TextTheme/ThemedText';
import { cn } from '@/src/utils/cn';

const navItems: { href: Href; label: string; icon: (color: string) => React.ReactNode }[] = [
  { href: '/', label: 'Home', icon: (color: string) => <Ionicons name="home-outline" size={22} color={color} /> },
  { href: '/social', label: 'Social', icon: (color: string) => <MaterialIcons name="person-outline" size={22} color={color} /> },
  { href: '/parallax', label: 'Parallax', icon: (color: string) => <Ionicons name="layers-outline" size={22} color={color} /> },
  { href: '/events', label: 'Events', icon: (color: string) => <Ionicons name="trophy-outline" size={22} color={color} /> },
  { href: '/resources', label: 'Resources', icon: (color: string) => <MaterialIcons name="build" size={22} color={color} /> },
];

export function VerticalDrawerBar() {
  const pathname = usePathname();

  return (
    <View className="w-56 bg-white border-l border-accent px-4 py-8">
      <ThemedText type="subtitle" className="mb-6 text-themed">
        TemplateApp
      </ThemedText>
      <View className="gap-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link key={item.label} href={item.href} asChild>
              <Pressable
                className={cn(
                  'flex-row items-center gap-3 rounded-xl px-3 py-3',
                  isActive ? 'bg-secondary' : 'bg-transparent'
                )}
              >
                {item.icon(isActive ? '#11181C' : '#687076')}
                <ThemedText
                  type="defaultSemiBold"
                  className={cn(isActive ? 'text-white-or-black' : 'text-themed')}
                >
                  {item.label}
                </ThemedText>
              </Pressable>
            </Link>
          );
        })}
      </View>
    </View>
  );
}
