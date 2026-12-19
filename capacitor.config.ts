import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.stockly.inventory',
  appName: 'Stockly',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  }
};

export default config;
