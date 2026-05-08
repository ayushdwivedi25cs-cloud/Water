import type { Config } from 'tailwindcss'

export const EcoPulseTheme = {
  colors: {
    primary: '#00d9ff',
    'primary-dark': '#0099cc',
    'primary-light': '#33e9ff',
    navy: '#0f172a',
    'navy-light': '#1e293b',
    'navy-lighter': '#334155',
    accent: '#00d9ff',
    'accent-purple': '#a855f7',
    'accent-emerald': '#10b981',
  },
  gradients: {
    mesh: 'linear-gradient(135deg, #0f172a 0%, #00d9ff 50%, #1e293b 100%)',
    aurora: 'linear-gradient(90deg, #00d9ff 0%, #a855f7 50%, #10b981 100%)',
    cyber: 'linear-gradient(135deg, #00d9ff 0%, #1e293b 100%)',
  },
}

export const appConfig = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  appName: 'EcoPulse',
  mapboxToken: process.env.NEXT_PUBLIC_MAPBOX_TOKEN,
}
