
/**
 * Color constants for the app template.
 * 
 * These colors provide a consistent design system across light and dark themes.
 * You can customize these values to match your app's branding.
 */

const tintColorLight = '#007AFF'; // iOS blue
const tintColorDark = '#0A84FF';  // iOS blue (dark mode)
const accentColorLight = '#34C759'; // iOS green
const accentColorDark = '#32D74B';  // iOS green (dark mode)

export default {
  light: {
    // Core UI colors
    text: '#11181C',
    background: '#FFFFFF',
    white: '#FFFFFF',
    
    // Primary brand colors
    primary: tintColorLight,      // Main brand color
    secondary: '#5856D6',         // iOS purple
    accent: accentColorLight,     // Accent/success color
    tint: tintColorLight,
    
    // Status colors
    success: '#34C759',
    warning: '#FF9500',
    error: '#FF3B30',
    info: '#007AFF',
    
    // Surface colors
    surface: '#F2F2F7',
    surfaceSecondary: '#E5E5EA',
    
    // Interactive elements
    icon: '#687076',
    tabActive: '#687076',
    tabInactive: tintColorLight,
    
    // Borders and dividers
    border: '#E1E1E1',
    divider: '#C6C6C8',
    
    // Component-specific colors
    card: '#FFFFFF',
    notification: '#FF3B30',
    
    // Additional semantic colors
    muted: '#8E8E93',
    disabled: '#C7C7CC',
    
    // Legacy/compatibility colors
    brown: '#8d6346ff',
    flag: '#FF9800',
    
    // Build card colors (can be used for different categories)
    red: '#FF3B30',
    lightRed: '#FFEBEE',
    purple: '#5856D6',
    purpleBackground: '#F3F2FF',
    blue: '#007AFF',
    blueBackground: '#EBF4FF',
    green: accentColorLight,
    greenBackground: '#F0FFF4',
  },
  dark: {
    // Core UI colors
    text: '#ECEDEE',
    background: '#151718',
    
    // Primary brand colors
    primary: tintColorDark,       // Main brand color
    secondary: '#5E5CE6',         // iOS purple (dark mode)
    accent: accentColorDark,      // Accent/success color
    tint: tintColorDark,
    
    // Status colors
    success: '#32D74B',
    warning: '#FF9F0A',
    error: '#FF453A',
    info: '#0A84FF',
    
    // Surface colors
    surface: '#1C1C1E',
    surfaceSecondary: '#2C2C2E',
    
    // Interactive elements
    icon: '#9BA1A6',
    tabActive: tintColorDark,
    tabInactive: '#9BA1A6',
    
    // Borders and dividers
    border: '#38383A',
    divider: '#48484A',
    
    // Component-specific colors
    card: '#1C1C1E',
    notification: '#FF453A',
    
    // Additional semantic colors
    muted: '#8E8E93',
    disabled: '#48484A',
    
    // Legacy/compatibility colors (adjusted for dark mode)
    brown: '#CD853F',
    flag: '#FFA726',
    
    // Build card colors (dark mode variants)
    red: '#FF453A',
    lightRed: '#2D1B1B',
    purple: '#5E5CE6',
    purpleBackground: '#211F2E',
    blue: '#0A84FF',
    blueBackground: '#1B252E',
    green: accentColorDark,
    greenBackground: '#1B2E1F',
  },
};

/**
 * Extended color palette for more specific use cases.
 * These can be used when you need more nuanced color variations.
 */
export const ExtendedColors = {
  light: {
    // Gradient colors
    gradientStart: '#007AFF',
    gradientEnd: '#5856D6',
    
    // Shadow colors
    shadowPrimary: 'rgba(0, 0, 0, 0.1)',
    shadowSecondary: 'rgba(0, 0, 0, 0.05)',
    
    // Overlay colors
    overlay: 'rgba(0, 0, 0, 0.4)',
    backdrop: 'rgba(0, 0, 0, 0.25)',
    
    // Highlight colors
    highlight: 'rgba(0, 122, 255, 0.1)',
    selection: 'rgba(0, 122, 255, 0.2)',
  },
  dark: {
    // Gradient colors
    gradientStart: '#0A84FF',
    gradientEnd: '#5E5CE6',
    
    // Shadow colors
    shadowPrimary: 'rgba(0, 0, 0, 0.3)',
    shadowSecondary: 'rgba(0, 0, 0, 0.15)',
    
    // Overlay colors
    overlay: 'rgba(0, 0, 0, 0.6)',
    backdrop: 'rgba(0, 0, 0, 0.45)',
    
    // Highlight colors
    highlight: 'rgba(10, 132, 255, 0.15)',
    selection: 'rgba(10, 132, 255, 0.25)',
  },
};

