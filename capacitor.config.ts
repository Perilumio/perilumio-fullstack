import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'ch.perilumio.app',
  appName: 'Perilumio',
  webDir: 'public',
  server: {
    url: 'https://perilumio-fullstack-ftmf.vercel.app',
    cleartext: false,
    androidScheme: 'https',
    // Lokale Seite aus public/, wenn die Live-Seite nicht geladen werden kann (z. B. offline)
    errorPath: 'offline.html',
  },
  ios: {
    contentInset: 'always',
    backgroundColor: '#0b0f1a',
  },
  android: {
    backgroundColor: '#0b0f1a',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      launchAutoHide: true,
      backgroundColor: '#0b0f1a',
      showSpinner: false,
      androidScaleType: 'CENTER_CROP',
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#0b0f1a',
    },
  },
}

export default config
