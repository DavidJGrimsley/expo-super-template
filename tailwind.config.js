/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./constants/**/*.{js,jsx,ts,tsx}", // In case you add React components to constants later
    "./app.json", // Expo configuration that might reference classes
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Main app theme colors (light mode defaults)
        'app-primary': '#007AFF',        // iOS blue
        'app-secondary': '#5856D6',      // iOS purple
        'app-background': '#FFFFFF',     // white
        'app-surface': '#F2F2F7',        // light gray surface
        'app-accent': '#34C759',         // iOS green
        'app-text': '#11181C',           // dark text
        'app-muted': '#8E8E93',          // muted text
        'app-border': '#E1E1E1',         // light border
        
        // Status colors
        'app-success': '#34C759',        // green
        'app-warning': '#FF9500',        // orange
        'app-error': '#FF3B30',          // red
        'app-info': '#007AFF',           // blue
        
        // Interactive elements
        'app-icon': '#687076',           // icon color
        'app-disabled': '#C7C7CC',       // disabled state
        
        // Legacy/compatibility colors (for existing components)
        'app-brown': '#8d6346ff',        // raw umber (brown)
        'app-white': '#fbfbfbff',        // white
        'app-flag': '#FF9800',           // flag orange
        'app-red': '#FF3B30',            // red
        'app-purple': '#5856D6',         // purple
        'app-blue': '#007AFF',           // blue
        'app-green': '#34C759',          // green
        
        // Dark mode variants (can be used with dark: prefix)
        dark: {
          'app-primary': '#0A84FF',      // iOS blue (dark)
          'app-secondary': '#5E5CE6',    // iOS purple (dark)
          'app-background': '#151718',   // dark background
          'app-surface': '#1C1C1E',      // dark surface
          'app-accent': '#32D74B',       // iOS green (dark)
          'app-text': '#ECEDEE',         // light text
          'app-muted': '#8E8E93',        // muted text (same)
          'app-border': '#38383A',       // dark border
          
          'app-success': '#32D74B',      // green (dark)
          'app-warning': '#FF9F0A',      // orange (dark)
          'app-error': '#FF453A',        // red (dark)
          'app-info': '#0A84FF',         // blue (dark)
          
          'app-icon': '#9BA1A6',         // icon color (dark)
          'app-disabled': '#48484A',     // disabled state (dark)
        }
      },
      fontFamily: {
        'modak': ['Modak'],
        'press-start': ['PressStart2P'],
        'roboto-slab': ['RobotoSlab'],
        'roboto-condensed': ['RobotoCondensed'],
        'roboto': ['Roboto'],
        'roboto-mono': ['RobotoMono'],
        'molle': ['Molle'],
        'knewave': ['Knewave'],
      },
      spacing: {
        '18': '4.5rem',     // Custom spacing
        '88': '22rem',
      },
      borderRadius: {
        'app': '12px',      // Custom border radius
      },
      boxShadow: {
        'app-small': '0 2px 4px rgba(0,0,0,0.1)',
        'app-large': '0 8px 16px rgba(0,0,0,0.2)',
      }
    },
  },
  plugins: [],
}
