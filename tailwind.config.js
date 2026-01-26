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
        text: 'var(--color-text)',
        background: 'var(--color-background)',
        secondary: 'var(--color-secondary)',
        accent: 'var(--color-accent)',
        tint: 'var(--color-tint)',
        icon: 'var(--color-icon)',
        'tab-icon-default': 'var(--color-tab-icon-default)',
        'tab-icon-selected': 'var(--color-tab-icon-selected)',
        'white-or-black': 'var(--color-white-or-black)',
        white: 'var(--color-white)',
        success: 'var(--color-success)',
        error: 'var(--color-error)',
        warning: 'var(--color-warning)',
        info: 'var(--color-info)',
        'code-bg': 'var(--color-code-bg)',
        'code-text': 'var(--color-code-text)',
        'code-border': 'var(--color-code-border)',
      },
      fontFamily: {
        sans: ['"Noto Sans"', 'system-ui', 'sans-serif'],
        display: ['"Noto Sans Display"', '"Noto Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Noto Serif"', 'Georgia', 'serif'],
        mono: ['"Noto Sans Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        decorative: ['"Londrina Shadow"', 'cursive'],
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
}
