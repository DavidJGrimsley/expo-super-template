import React, { useRef, useEffect } from 'react';
import { Dimensions, View, StyleSheet } from 'react-native';

// Mock ConfettiMethods interface to match the native implementation
export interface ConfettiMethods {
  restart: (config?: any) => void;
  start: () => void;
  stop: () => void;
}

// Props matching native implementation
export interface ConfettiProps {
  autoplay?: boolean;
  ref?: React.RefObject<ConfettiMethods>;
  blastDuration?: number;
  fallDuration?: number;
  containerStyle?: any;
}

// Web implementation using a simple DOM-based confetti approach
const WebConfetti: React.FC<ConfettiProps> = ({
  autoplay = false,
  ref,
  containerStyle,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const methodsRef = useRef<ConfettiMethods>({
    restart: (config?: any) => {
      // Web implementation for restart
      console.log('Web confetti restart called with config:', config);
      // No actual confetti on web for now - just a mock
    },
    start: () => {
      // Web implementation for start
      console.log('Web confetti start called');
    },
    stop: () => {
      // Web implementation for stop
      console.log('Web confetti stop called');
    },
  });

  // Set up ref forwarding
  useEffect(() => {
    if (ref && 'current' in ref) {
      ref.current = methodsRef.current;
    }
  }, [ref]);

  // Auto-play if enabled
  useEffect(() => {
    if (autoplay) {
      methodsRef.current.start();
    }
  }, [autoplay]);

  return (
    <View style={[styles.container, containerStyle]} pointerEvents="none">
      {/* For now, we're just creating an empty placeholder */}
      <canvas ref={canvasRef} style={styles.canvas} />
    </View>
  );
};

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

export default WebConfetti;