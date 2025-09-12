import { Platform } from 'react-native';
import WebConfetti from '~components/Confetti/web';
import NativeConfetti, { ConfettiMethods } from './native';

// Select implementation based on platform
const Confetti = Platform.OS === 'web' ? WebConfetti : NativeConfetti;

// Export the component and types
export { ConfettiMethods };
export default Confetti;