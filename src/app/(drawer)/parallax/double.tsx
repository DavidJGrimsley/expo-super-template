import React, { useState, useEffect, useRef } from 'react';
import { Image } from 'expo-image';
import { Platform, View } from 'react-native';

import { HelloWave } from '@/src/components/animation/HelloWave';
import MultiLayerParallaxScrollView from '@/src/components/parallax/MultiLayerParallaxScrollView';
import { ThemedView } from '@/src/components/TextTheme/ThemedView';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';
import Colors from '~/constants/style/colors';
import { useColorScheme } from '~/hooks/useColorScheme';
import ParallaxScrollView from '@/src/components/parallax/ParallaxScrollView';
import { Button } from '~/components/Button';
import { Frame, requestFullscreen } from '@/src/components/Frame';

export default function HomeScreen() {
  const [allowScroll, setAllowScroll] = useState(true); // Start with scroll enabled
  const hoverTimeoutRef = useRef<number | null>(null);
  const unhoverTimeoutRef = useRef<number | null>(null);
  const colorScheme = useColorScheme() ?? 'light';


  useEffect(() => {
    // ESC key listener
    const handleEscKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !allowScroll) {
        setAllowScroll(true);
        console.log('ESC pressed - Scroll mode enabled, game disabled');
        
        // Clear any active timeouts
        if (hoverTimeoutRef.current) {
          clearTimeout(hoverTimeoutRef.current);
          hoverTimeoutRef.current = null;
        }
        if (unhoverTimeoutRef.current) {
          clearTimeout(unhoverTimeoutRef.current);
          unhoverTimeoutRef.current = null;
        }
      }
    };

    if (Platform.OS === 'web') {
      document.addEventListener('keydown', handleEscKey);
      return () => document.removeEventListener('keydown', handleEscKey);
    }
  }, [allowScroll]);

  const handleIframeClick = () => {
    console.log('Iframe clicked - Game mode enabled immediately');
    setAllowScroll(false);
    
    // Clear any active timeouts
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    if (unhoverTimeoutRef.current) {
      clearTimeout(unhoverTimeoutRef.current);
      unhoverTimeoutRef.current = null;
    }
  };

  const handleIframeMouseEnter = () => {
    console.log('Mouse entered iframe');
    
    // Clear any existing unhover timeout
    if (unhoverTimeoutRef.current) {
      clearTimeout(unhoverTimeoutRef.current);
      unhoverTimeoutRef.current = null;
    }

    // Start 1-second countdown to enable game mode (disable scroll)
    if (allowScroll && !hoverTimeoutRef.current) {
      console.log('Starting 1-second countdown to enable game mode...');
      hoverTimeoutRef.current = setTimeout(() => {
        setAllowScroll(false);
        console.log('Game mode enabled - Scroll disabled');
        hoverTimeoutRef.current = null;
      }, 1000);
    }
  };

  const handleIframeMouseLeave = () => {
    console.log('Mouse left iframe');
    
    // Clear hover timeout if still counting
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
      console.log('Hover countdown cancelled');
    }

    // Start 1.5-second countdown to re-enable scroll mode
    if (!allowScroll) {
      console.log('Starting 1.5-second countdown to re-enable scroll mode...');
      unhoverTimeoutRef.current = setTimeout(() => {
        setAllowScroll(true);
        console.log('Scroll mode re-enabled - Game disabled');
        unhoverTimeoutRef.current = null;
      }, 1500);
    }
  };

  return (
    <MultiLayerParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      titleElement={<Button title="Multi-Layer Parallax Demo" />}
    >
      <ThemedView className="flex-row items-center justify-center gap-2 mb-4 p-4 rounded-xl">
        <HelloWave />
      </ThemedView>
      <ThemedView className="flex-col items-center gap-3 py-5 px-4 rounded-2xl">
        <ThemedView style={{ position: 'relative', width: '100%' }} className="rounded-2xl overflow-hidden shadow-lg mb-4">
          <Frame
            title="Test Web Content"
            src="https://www.apple.com"
            height={600}
            style={{
              borderRadius: 16,
              transition: 'opacity 0.2s ease',
            }}
            className="rounded-2xl overflow-hidden shadow-lg mb-4"
            onMouseEnter={handleIframeMouseEnter}
            onMouseLeave={handleIframeMouseLeave}
            onClick={handleIframeClick}
            allowFullScreen={true}
            id="webview-iframe"
            pointerEvents={allowScroll ? 'none' : 'auto'}
            opacity={allowScroll ? 0.8 : 1}
          />
          {allowScroll && Platform.OS === 'web' && (
            <ThemedView style={{
              position: 'absolute',
              top: 12,
              left: 12,
              backgroundColor: Colors[colorScheme].background,
              padding: 6,
              borderRadius: 8,
              zIndex: 10,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
            }}>
              <ThemedText style={{
                color: 'white',
                fontSize: 11,
              }}>
                🖱️ Click game to play • Hover for 1s • Press ESC to scroll
              </ThemedText>
            </ThemedView>
          )}
          {!allowScroll && Platform.OS === 'web' && (
            <ThemedView style={{
              position: 'absolute',
              top: 12,
              right: 12,
              backgroundColor: Colors[colorScheme].accent,
              padding: 6,
              borderRadius: 8,
              zIndex: 10,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
            }}>
              <ThemedText style={{
                color: Colors[colorScheme].text,
                fontSize: 11,
              }}>
                🎮 Game active • Press ESC to scroll page
              </ThemedText>
            </ThemedView>
          )}
        </ThemedView>
        {Platform.OS === 'web' && (
          <ThemedView style={{
            alignItems: 'center',
            marginTop: 12,
          }}>
            <Button
              title="🖥️ Fullscreen Test"
              onPress={() => requestFullscreen('webview-iframe')}
              style={{
                backgroundColor: Colors[colorScheme].primary,
                paddingVertical: 10,
                paddingHorizontal: 20,
                borderRadius: 12,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.2,
                shadowRadius: 12,
              }}
            />
          </ThemedView>
        )}
      </ThemedView>
      {/* Contained Parallax Box */}
      <ThemedView className="mx-4 my-6 h-192 rounded-2xl overflow-hidden border border-gray-300 shadow-lg">
        <ParallaxScrollView 
          className="flex-1"
          headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
          titleElement={<Button title="Contained Parallax Demo" />}
          headerImage={require('../../../../assets/images/HUD_GridBackground.png')}
          headerHeight={350}
        >
          <View className="p-6 bg-white">
            <View className="mb-6">
              <ThemedText className="text-2xl font-bold text-themed mb-4">Parallax Demo Content</ThemedText>
              <ThemedText className="text-base text-secondary mb-4">
                This is a contained parallax scroll view. Scroll within this box to see the parallax effect with the grid background header.
              </ThemedText>
            </View>
            
            <View className="rounded-2xl overflow-hidden shadow-lg bg-gray-100 p-4 mb-6">
              <Image
                source={require('@/assets/images/HUD_GridBackground.png')}
                className="h-48 w-full rounded-xl mb-4"
              />
              <ThemedText className="text-lg font-semibold text-themed mb-2">Grid Background Demo</ThemedText>
              <ThemedText className="text-secondary">
                This demonstrates the HUD Grid Background image within the parallax container.
              </ThemedText>
            </View>

            <View className="rounded-2xl overflow-hidden shadow-lg bg-blue-50 p-4 mb-6">
              <ThemedText className="text-lg font-semibold text-themed mb-2">Scrollable Content</ThemedText>
              <ThemedText className="text-secondary mb-3">
                Keep scrolling to see more content and observe how the header parallax effect works.
              </ThemedText>
              <ThemedText className="text-sm text-secondary">
                The header image will move at a different speed than this content, creating the parallax effect.
              </ThemedText>
            </View>

            <View className="rounded-2xl overflow-hidden shadow-lg bg-green-50 p-4 mb-6">
              <ThemedText className="text-lg font-semibold text-themed mb-2">More Content</ThemedText>
              <ThemedText className="text-secondary">
                This container has enough content to make scrolling meaningful. The parallax effect is most noticeable when you have substantial content to scroll through.
              </ThemedText>
            </View>

            <View className="rounded-2xl overflow-hidden shadow-lg bg-purple-50 p-4">
              <ThemedText className="text-lg font-semibold text-themed mb-2">End of Demo</ThemedText>
              <ThemedText className="text-secondary">
                This is the bottom of the parallax demo content. You can now scroll back up to see the reverse parallax effect.
              </ThemedText>
            </View>
          </View>
        </ParallaxScrollView>
      </ThemedView>

    </MultiLayerParallaxScrollView>
  );
}
