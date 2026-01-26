import React, { useRef, useEffect } from 'react';
import { useWindowDimensions, View } from 'react-native';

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
  const { width, height } = useWindowDimensions();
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
    <View
      className="absolute inset-0 z-50"
      style={[{ width, height }, containerStyle]}
      pointerEvents="none"
    >
      {/* For now, we're just creating an empty placeholder */}
      <canvas ref={canvasRef} className="w-full h-full" />
    </View>
  );
};

export default WebConfetti;