import React, { useState, useEffect, useRef } from 'react';
import { Platform } from 'react-native';

import { HelloWave } from '@/src/components/animation/HelloWave';
import MultiLayerParallaxScrollView from '@/src/components/parallax/MultiLayerParallaxScrollView';
import { ThemedView } from '@/src/components/TextTheme/ThemedView';
import { ThemedText } from '@/src/components/TextTheme/ThemedText';
import Colors from '~/constants/style/colors';
import { useColorScheme } from '~/hooks/useColorScheme';
import { PrettyText } from '@/src/components/TextTheme/PrettyText';
import { ServerLink } from '@/src/components/TextTheme/ServerLink';
import { Button } from '@/src/components/Button';
import { Frame, requestFullscreen } from '@/src/components/Frame';
import { getServerConfig } from '~/constants/server';

export default function HomeScreen() {
  const [allowScroll, setAllowScroll] = useState(true); // Start with scroll enabled
  const hoverTimeoutRef = useRef<number | null>(null);
  const unhoverTimeoutRef = useRef<number | null>(null);
  const colorScheme = useColorScheme() ?? 'light';
  const serverConfig = getServerConfig();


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
      titleElement={<PrettyText text="Echoes of Light" />}
      subTitles={['Subtitle 1', 'Subtitle 2', 'Subtitle 3']}
      spinningElement={<ServerLink />}
    >
      <ThemedView className="flex-row items-center justify-center gap-2 mb-4 p-4 rounded-xl">
        <HelloWave />
      </ThemedView>
      <ThemedView className="flex-col items-center gap-3 py-5 px-4 rounded-2xl">
        <ThemedView style={{ position: 'relative', width: '100%' }} className="rounded-2xl overflow-hidden shadow-lg mb-4">
          <Frame
            title="Echoes of Light Game"
            src="/godot_web/index.html"
            serverUrl={serverConfig.serverUrl || undefined}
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
            id="godot-iframe"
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
              title="🖥️ Fullscreen Game"
              onPress={() => requestFullscreen('godot-iframe')}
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
    </MultiLayerParallaxScrollView>
  );
}
