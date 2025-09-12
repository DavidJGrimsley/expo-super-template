// In React Native, we can't use dynamic imports with ESM
// We need to handle web vs native differently
import { Platform, Dimensions, View, StyleSheet } from 'react-native';
import React, { useRef, useEffect } from 'react';

// Define the ConfettiMethods interface (used by both implementations)
export interface ConfettiMethods {
  restart: (config?: any) => void;
  start: () => void;
  stop: () => void;
}

// Define the props interface
export interface ConfettiProps {
  autoplay?: boolean;
  blastDuration?: number;
  fallDuration?: number;
  containerStyle?: any;
  onAnimationEnd?: () => void;
}

// Import the native library - conditional require for React Native
// eslint-disable-next-line @typescript-eslint/no-require-imports
const NativeConfetti = Platform.OS !== 'web' ? require('react-native-fast-confetti').Confetti : null;

// Create the component with platform-specific implementations
const Confetti = React.forwardRef<ConfettiMethods, ConfettiProps>((props, ref) => {
  const {
    autoplay = false,
    blastDuration = 400,
    fallDuration = 4000,
    containerStyle,
    onAnimationEnd,
  } = props;

  // For web canvas placeholder and a native component ref
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const nativeRef = useRef<any>(null);
  const endTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleEnd = () => {
    if (!onAnimationEnd) return;
    if (endTimerRef.current) clearTimeout(endTimerRef.current);
    const total = blastDuration + fallDuration;
    endTimerRef.current = setTimeout(() => {
      try { onAnimationEnd(); } catch {}
    }, total);
  };

  // Expose a proxy API that works on both web and native
  React.useImperativeHandle(ref, () => ({
    restart: (config?: any) => {
      if (Platform.OS === 'web') {
        console.log('Web confetti restart called with config:', config);
        scheduleEnd();
      } else {
        nativeRef.current?.restart?.(config);
        scheduleEnd();
      }
    },
    start: () => {
      if (Platform.OS === 'web') {
        console.log('Web confetti start called');
      } else {
        nativeRef.current?.start?.();
      }
    },
    stop: () => {
      if (Platform.OS === 'web') {
        console.log('Web confetti stop called');
      } else {
        nativeRef.current?.stop?.();
      }
    },
  }));

  // Cleanup any pending timers
  useEffect(() => () => { if (endTimerRef.current) clearTimeout(endTimerRef.current); }, []);

  // On web, simulate an animation end callback using the provided durations
  useEffect(() => {
    if (Platform.OS !== 'web' || !onAnimationEnd) return;
    // If restart/start is called, the app will likely call again; here we just
    // set up a timer based on blast+fall durations as a fallback end.
    // This keeps behavior close to native where the library triggers end.
    const total = blastDuration + fallDuration;
    const id = setTimeout(() => {
      try { onAnimationEnd(); } catch {}
    }, total);
    return () => clearTimeout(id);
  }, [blastDuration, fallDuration, onAnimationEnd]);

  // Render different components based on platform
  if (Platform.OS === 'web') {
    return (
      <View style={[styles.container, containerStyle]} pointerEvents="none">
        <canvas ref={canvasRef} style={styles.canvas} />
      </View>
    );
  } else if (NativeConfetti) {
    return (
      <NativeConfetti
        autoplay={autoplay}
        ref={nativeRef}
        blastDuration={blastDuration}
        fallDuration={fallDuration}
        containerStyle={[styles.container, containerStyle]}
        onAnimationEnd={onAnimationEnd}
      />
    );
  } else {
    // Fallback in case the library failed to load
    return (
      <View style={[styles.container, containerStyle]} />
    );
  }
});

const styles = StyleSheet.create({
  container: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 999,
  },
  canvas: {
    width: '100%',
    height: '100%',
  },
});

// Set display name for debugging
Confetti.displayName = 'Confetti';

export default Confetti;