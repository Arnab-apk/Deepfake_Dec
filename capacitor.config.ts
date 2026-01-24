import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.securecaller.pro',
  appName: 'SecureCaller Pro',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
