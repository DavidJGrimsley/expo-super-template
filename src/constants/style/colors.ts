
/**
 * Color constants for the app template.
 * 
 * These colors provide a consistent design system across light and dark themes.
 * You can customize these values to match your app's branding.
 */

const tintColorLight = '#0E668B';
const tintColorDark = '#EEA444';
const accentColorLight = '#723B80';
const accentColorDark = '#321E3B';

export default {
  light: {
    // Core UI colors
    text: '#11181C',
    background: '#E9DDEE',
    white: '#F8F8F8',
    
    // Primary brand colors
    primary: tintColorLight,      // Main brand color
    secondary: '#17A9E8',
    accent: accentColorLight,
    tint: tintColorLight,
    
    // Status colors
    success: '#0d9668',
    warning: '#b7791f',
    error: '#c53030',
    info: '#2b6cb0',
    
    // Surface colors
    surface: '#F8F8F8',
    surfaceSecondary: '#F2E9F5',
    
    // Interactive elements
    icon: '#687076',
    tabActive: '#17A9E8',
    tabInactive: accentColorLight,
    
    // Borders and dividers
    border: 'rgba(114, 59, 128, 0.2)',
    divider: 'rgba(114, 59, 128, 0.3)',
    
    // Component-specific colors
    card: '#F8F8F8',
    notification: '#c53030',
    
    // Additional semantic colors
    muted: '#687076',
    disabled: '#9BA1A6',
    
    // Legacy/compatibility colors
    brown: '#723B80',
    flag: '#17A9E8',
    
    // Build card colors (can be used for different categories)
    red: '#c53030',
    lightRed: '#FDEDED',
    purple: '#723B80',
    purpleBackground: '#F1E6F4',
    blue: '#0E668B',
    blueBackground: '#E1F0F6',
    green: '#0d9668',
    greenBackground: '#DDF6ED',
  },
  dark: {
    // Core UI colors
    text: '#F8F8F8',
    background: '#20182D',
    
    // Primary brand colors
    primary: tintColorDark,       // Main brand color
    secondary: '#A96710',
    accent: accentColorDark,
    tint: tintColorDark,
    
    // Status colors
    success: '#38a169',
    warning: '#f6ad55',
    error: '#fc8181',
    info: '#63b3ed',
    
    // Surface colors
    surface: '#11181C',
    surfaceSecondary: '#1A1224',
    
    // Interactive elements
    icon: '#9BA1A6',
    tabActive: '#A96710',
    tabInactive: accentColorDark,
    
    // Borders and dividers
    border: 'rgba(50, 30, 59, 0.3)',
    divider: 'rgba(50, 30, 59, 0.4)',
    
    // Component-specific colors
    card: '#11181C',
    notification: '#fc8181',
    
    // Additional semantic colors
    muted: '#9BA1A6',
    disabled: '#687076',
    
    // Legacy/compatibility colors (adjusted for dark mode)
    brown: '#A96710',
    flag: '#A96710',
    
    // Build card colors (dark mode variants)
    red: '#fc8181',
    lightRed: '#2C1A24',
    purple: '#321E3B',
    purpleBackground: '#24172C',
    blue: '#63b3ed',
    blueBackground: '#1B2A33',
    green: '#38a169',
    greenBackground: '#1A2E24',
  },
};

/**
 * Extended color palette for more specific use cases.
 * These can be used when you need more nuanced color variations.
 */
export const ExtendedColors = {
  light: {
    // Gradient colors
    gradientStart: '#723B80',
    gradientEnd: '#17A9E8',
    
    // Shadow colors
    shadowPrimary: 'rgba(0, 0, 0, 0.1)',
    shadowSecondary: 'rgba(0, 0, 0, 0.05)',
    
    // Overlay colors
    overlay: 'rgba(0, 0, 0, 0.4)',
    backdrop: 'rgba(0, 0, 0, 0.25)',
    
    // Highlight colors
    highlight: 'rgba(14, 102, 139, 0.12)',
    selection: 'rgba(114, 59, 128, 0.2)',
  },
  dark: {
    // Gradient colors
    gradientStart: '#321E3B',
    gradientEnd: '#A96710',
    
    // Shadow colors
    shadowPrimary: 'rgba(0, 0, 0, 0.3)',
    shadowSecondary: 'rgba(0, 0, 0, 0.15)',
    
    // Overlay colors
    overlay: 'rgba(0, 0, 0, 0.6)',
    backdrop: 'rgba(0, 0, 0, 0.45)',
    
    // Highlight colors
    highlight: 'rgba(238, 164, 68, 0.18)',
    selection: 'rgba(50, 30, 59, 0.3)',
  },
};
