import { forwardRef } from 'react';
import { Text, TouchableOpacity, TouchableOpacityProps, Pressable, PressableProps, View, ViewStyle } from 'react-native';

type ButtonProps = {
  title?: string;
  variant?: 'touch' | 'press';
  style?: ViewStyle | ViewStyle[] | ((state: { pressed: boolean }) => ViewStyle | ViewStyle[]);
} & Omit<(TouchableOpacityProps | PressableProps), 'style'>;

export const Button = forwardRef<View, ButtonProps>(({ title, variant = 'touch', style, ...touchableProps }, ref) => {
  if (variant === 'press') {
    return (
      <Pressable 
        ref={ref} 
        {...touchableProps as PressableProps} 
        style={({ pressed }) => [
          typeof style === 'function' ? (style as (state: { pressed: boolean }) => ViewStyle | ViewStyle[])({ pressed }) : style
        ]}
        className="items-center bg-purple-900 rounded-lg flex-row justify-center p-4 shadow-lg"
      >
        <Text className="color-white text-center font-mono text-xs">{title}</Text>
      </Pressable>
    );
  }
  
  return (
    <TouchableOpacity 
      ref={ref} 
      {...touchableProps as TouchableOpacityProps} 
      style={typeof style === 'function' ? undefined : style}
      className="items-center bg-purple-900 rounded-lg flex-row justify-center p-4 shadow-lg"
    >
      <Text className="color-white text-center font-mono text-xs">{title}</Text>
    </TouchableOpacity>
  );
});

Button.displayName = 'Button';
