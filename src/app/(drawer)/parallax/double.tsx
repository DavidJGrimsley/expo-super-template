import { Image } from 'expo-image';
import { Platform, View, Text } from 'react-native';
import { useState, useEffect, useRef } from 'react';

import { HelloWave } from '@/src/components/animation/HelloWave';
import MultiLayerParallaxScrollView from '@/src/components/parallax/MultiLayerParallaxScrollView';
import { ThemedView } from '@/src/components/TextTheme/ThemedView';
import Colors from '~/constants/style/colors';
import { useColorScheme } from '~/hooks/useColorScheme';
import ParallaxScrollView from '@/src/components/parallax/ParallaxScrollView';
import { Button } from '~/components/Button';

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
        <div
          onMouseEnter={handleIframeMouseEnter}
          onMouseLeave={handleIframeMouseLeave}
          onClick={handleIframeClick}
          style={{ position: 'relative', width: '100%', cursor: allowScroll ? 'pointer' : 'default' }}
          className="rounded-2xl overflow-hidden shadow-lg mb-4"
        >
          <iframe
            title="Echoes of Light Game"
            src="/godot_web/index.html"
            style={{
              width: '100%',
              height: 600,
              borderRadius: 16,
              border: 'none',
              overflow: 'hidden',
              pointerEvents: allowScroll ? 'none' : 'auto',
              transition: 'opacity 0.2s ease',
              opacity: allowScroll ? 0.8 : 1,
            }}
            allowFullScreen
            id="godot-iframe"
          />
          {allowScroll && (
            <div style={{
              position: 'absolute',
              top: 12,
              left: 12,
              background: Colors[colorScheme].background,
              color: 'white',
              padding: '6px 10px',
              borderRadius: '8px',
              fontSize: '11px',
              pointerEvents: 'none',
              zIndex: 10,
              boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
            }}>
              🖱️ Click game to play • Hover for 1s • Press ESC to scroll
            </div>
          )}
          {!allowScroll && (
            <div style={{
              position: 'absolute',
              top: 12,
              right: 12,
              background: Colors[colorScheme].accent,
              color: Colors[colorScheme].text,
              padding: '6px 10px',
              borderRadius: '8px',
              fontSize: '11px',
              pointerEvents: 'none',
              zIndex: 10,
              boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
            }}>
              🎮 Game active • Press ESC to scroll page
            </div>
          )}
        </div>
        <button
          onClick={() => {
            const iframe = document.getElementById('godot-iframe');
            if (iframe && iframe.requestFullscreen) {
              iframe.requestFullscreen();
            }
          }}
          className="mx-auto block px-6 py-3 text-base rounded-xl shadow-md transition-all hover:shadow-lg"
          style={{ 
            margin: '12px auto', 
            display: 'block', 
            padding: '10px 20px', 
            fontSize: '16px', 
            borderRadius: '12px', 
            background: Colors[colorScheme].primary, 
            color: Colors[colorScheme].background, 
            border: 'none', 
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
          }}
        >
          🖥️ Fullscreen Game
        </button>
      </ThemedView>
      {/* Contained Parallax Box */}
      <ThemedView className="mx-4 my-6 h-96 rounded-2xl overflow-hidden border border-gray-300 shadow-lg">
        <ParallaxScrollView 
          className="flex-1"
          headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
          titleElement={<Button title="Contained Parallax Demo" />}
          headerImage={require('../../../../assets/images/HUD_GridBackground.png')}
          headerHeight={150}
        >
          <View className="p-6 bg-white">
            <View className="mb-6">
              <Text className="text-2xl font-bold text-gray-800 mb-4">Parallax Demo Content</Text>
              <Text className="text-base text-gray-600 mb-4">
                This is a contained parallax scroll view. Scroll within this box to see the parallax effect with the grid background header.
              </Text>
            </View>
            
            <View className="rounded-2xl overflow-hidden shadow-lg bg-gray-100 p-4 mb-6">
              <Image
                source={require('@/assets/images/HUD_GridBackground.png')}
                className="h-48 w-full rounded-xl mb-4"
              />
              <Text className="text-lg font-semibold text-gray-800 mb-2">Grid Background Demo</Text>
              <Text className="text-gray-600">
                This demonstrates the HUD Grid Background image within the parallax container.
              </Text>
            </View>

            <View className="rounded-2xl overflow-hidden shadow-lg bg-blue-50 p-4 mb-6">
              <Text className="text-lg font-semibold text-blue-800 mb-2">Scrollable Content</Text>
              <Text className="text-blue-600 mb-3">
                Keep scrolling to see more content and observe how the header parallax effect works.
              </Text>
              <Text className="text-sm text-blue-500">
                The header image will move at a different speed than this content, creating the parallax effect.
              </Text>
            </View>

            <View className="rounded-2xl overflow-hidden shadow-lg bg-green-50 p-4 mb-6">
              <Text className="text-lg font-semibold text-green-800 mb-2">More Content</Text>
              <Text className="text-green-600">
                This container has enough content to make scrolling meaningful. The parallax effect is most noticeable when you have substantial content to scroll through.
              </Text>
            </View>

            <View className="rounded-2xl overflow-hidden shadow-lg bg-purple-50 p-4">
              <Text className="text-lg font-semibold text-purple-800 mb-2">End of Demo</Text>
              <Text className="text-purple-600">
                This is the bottom of the parallax demo content. You can now scroll back up to see the reverse parallax effect.
              </Text>
            </View>
          </View>
        </ParallaxScrollView>
      </ThemedView>

    </MultiLayerParallaxScrollView>
  );
}
