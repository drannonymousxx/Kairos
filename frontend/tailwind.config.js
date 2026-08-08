/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'on-tertiary-container': '#636565',
        'on-error': '#690005',
        'error-container': '#93000a',
        'primary': '#ffffff',
        'surface-container-low': '#1c1b1b',
        'tertiary': '#ffffff',
        'on-background': '#e5e2e1',
        'secondary-fixed': '#e3e2e2',
        'on-tertiary-fixed': '#1a1c1c',
        'on-tertiary': '#2f3131',
        'on-error-container': '#ffdad6',
        'surface-variant': '#353434',
        'on-primary-container': '#636565',
        'inverse-primary': '#5d5f5f',
        'on-secondary-fixed': '#1a1c1c',
        'outline-variant': '#444748',
        'surface': '#141313',
        'primary-fixed-dim': '#c6c6c7',
        'primary-container': '#e2e2e2',
        'on-secondary-fixed-variant': '#464747',
        'surface-container': '#201f1f',
        'on-surface-variant': '#c4c7c8',
        'outline': '#8e9192',
        'surface-tint': '#c6c6c7',
        'surface-container-highest': '#353434',
        'on-primary-fixed-variant': '#454747',
        'background': '#141313',
        'surface-dim': '#141313',
        'error': '#ffb4ab',
        'tertiary-fixed-dim': '#c6c6c7',
        'secondary-container': '#484949',
        'tertiary-fixed': '#e2e2e2',
        'secondary': '#c7c6c6',
        'surface-bright': '#3a3939',
        'surface-container-lowest': '#0e0e0e',
        'primary-fixed': '#e2e2e2',
        'inverse-surface': '#e5e2e1',
        'surface-container-high': '#2a2a2a',
        'tertiary-container': '#e2e2e2',
        'on-secondary-container': '#b8b8b8',
        'on-tertiary-fixed-variant': '#454747',
        'secondary-fixed-dim': '#c7c6c6',
        'inverse-on-surface': '#313030',
        'on-primary-fixed': '#1a1c1c',
        'on-surface': '#e5e2e1',
        'on-secondary': '#2f3131',
        'on-primary': '#2f3131'
      },
      borderRadius: {
        'DEFAULT': '0.125rem',
        'lg': '0.25rem',
        'xl': '0.5rem',
        'full': '0.75rem'
      },
      spacing: {
        'margin-desktop': '40px',
        'margin-mobile': '16px',
        'max-width': '1200px',
        'unit': '4px',
        'gutter': '24px'
      },
      fontFamily: {
        'headline-lg-mobile': ['Geist', 'sans-serif'],
        'display-lg': ['Geist', 'sans-serif'],
        'body-md': ['Geist', 'sans-serif'],
        'label-caps': ['JetBrains Mono', 'monospace'],
        'headline-lg': ['Geist', 'sans-serif'],
        'code-sm': ['JetBrains Mono', 'monospace']
      },
      fontSize: {
        'headline-lg-mobile': ['28px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '600' }],
        'display-lg': ['64px', { lineHeight: '1.1', letterSpacing: '-0.04em', fontWeight: '700' }],
        'body-md': ['16px', { lineHeight: '1.6', letterSpacing: '0', fontWeight: '400' }],
        'label-caps': ['12px', { lineHeight: '1', letterSpacing: '0.1em', fontWeight: '500' }],
        'headline-lg': ['32px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '600' }],
        'code-sm': ['14px', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '400' }]
      }
    }
  }
};
