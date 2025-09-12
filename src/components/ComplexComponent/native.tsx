import React from 'react';
import { Confetti as FastConfetti, ConfettiMethods } from 'react-native-fast-confetti';
import { Dimensions, StyleSheet } from 'react-native';

// Types
export interface ConfettiProps {
  autoplay?: boolean;
  ref?: React.RefObject<ConfettiMethods>;
  blastDuration?: number;
  fallDuration?: number;
  containerStyle?: any;
}

// Native implementation using the actual confetti library
const NativeConfetti: React.FC<ConfettiProps> = ({
  autoplay = false,
  ref,
  blastDuration = 400,
  fallDuration = 4000,
  containerStyle,
}) => {
  return (
    <FastConfetti
      autoplay={autoplay}
      ref={ref}
      blastDuration={blastDuration}
      fallDuration={fallDuration}
      containerStyle={[
        styles.container,
        containerStyle
      ]}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
    position: 'absolute',
    top: 0,
    left: 0,
  },
});

export { ConfettiMethods };
export default NativeConfetti;