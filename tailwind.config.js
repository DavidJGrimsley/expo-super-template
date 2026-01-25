/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./constants/**/*.{js,jsx,ts,tsx}", // In case you add React components to constants later
    "./app.json", // Expo configuration that might reference classes
  ],
  theme: {
    extend: {
      colors: {
        // Main app theme colors (light mode defaults aligned to global.css tokens)
        'app-primary': '#723B80',
        'app-secondary': '#17A9E8',
        'app-background': '#E9DDEE',
        'app-surface': '#F8F8F8',
        'app-accent': '#723B80',
        'app-text': '#11181C',
        'app-muted': '#687076',
        'app-border': 'rgba(114, 59, 128, 0.2)',
        
        // Status colors
        'app-success': '#0d9668',
        'app-warning': '#b7791f',
        'app-error': '#c53030',
        'app-info': '#2b6cb0',
        
        // Interactive elements
        'app-icon': '#687076',
        'app-disabled': '#9BA1A6',
        
        // Legacy/compatibility colors (for existing components)
        'app-brown': '#723B80',
        'app-white': '#F8F8F8',
        'app-flag': '#17A9E8',
        'app-red': '#c53030',
        'app-purple': '#723B80',
        'app-blue': '#0E668B',
        'app-green': '#0d9668',
        
        // Dark mode variants (can be used with dark: prefix)
        dark: {
          'app-primary': '#321E3B',
          'app-secondary': '#A96710',
          'app-background': '#20182D',
          'app-surface': '#11181C',
          'app-accent': '#321E3B',
          'app-text': '#F8F8F8',
          'app-muted': '#9BA1A6',
          'app-border': 'rgba(50, 30, 59, 0.3)',
          
          'app-success': '#38a169',
          'app-warning': '#f6ad55',
          'app-error': '#fc8181',
          'app-info': '#63b3ed',
          
          'app-icon': '#9BA1A6',
          'app-disabled': '#687076',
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
        'noto-sans': ['"Noto Sans"'],
        'noto-sans-display': ['"Noto Sans Display"'],
        'noto-serif': ['"Noto Serif"'],
        'noto-serif-display': ['"Noto Serif Display"'],
        'noto-sans-mono': ['"Noto Sans Mono"'],
        'londrina-shadow': ['"Londrina Shadow"'],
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
