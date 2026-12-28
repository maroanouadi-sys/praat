import type { ConfigContext, ExpoConfig } from 'expo/config';

/** Un mismo código, tres apps. APP_LANG elige cuál: nl (por defecto), de o pt. */
const APPS = {
  nl: { name: 'Praat', id: 'neerlandes', language: 'neerlandés', assets: './assets', color: '#FF7A1F', version: '1.3.1', versionCode: 5 },
  de: { name: 'Sprich', id: 'aleman', language: 'alemán', assets: './assets/de', color: '#F0B429', version: '1.1.0', versionCode: 2 },
  pt: { name: 'Fala', id: 'portugues', language: 'portugués', assets: './assets/pt', color: '#FF8F6B', version: '1.1.0', versionCode: 2 },
};
const app = APPS[(process.env.APP_LANG || 'nl') as keyof typeof APPS];

/**
 * Las versiones que se instalan o publican no llevan permiso de internet en Android:
 * la app no puede enviar datos aunque quisiera. En desarrollo hace falta para cargar el código.
 */
const OFFLINE = ['production', 'preview'].includes(process.env.EAS_BUILD_PROFILE ?? '');

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...(config as ExpoConfig),
  name: app.name,
  slug: app.name.toLowerCase(),
  scheme: app.name.toLowerCase(),
  version: app.version,
  icon: `${app.assets}/icon.png`,
  ios: { ...config.ios, bundleIdentifier: `com.praatapp.${app.id}` },
  web: { ...config.web, favicon: `${app.assets}/favicon.png` },
  // Carpeta de la web donde vive cada app. La pone scripts/web.mjs; en las apps instalables no hay ninguna.
  experiments: { ...config.experiments, ...(process.env.WEB_BASE ? { baseUrl: process.env.WEB_BASE } : {}) },
  plugins: [
    ...(config.plugins ?? []),
    ['expo-splash-screen', { image: `${app.assets}/splash-icon.png`, imageWidth: 180, backgroundColor: app.color }],
    ['expo-speech-recognition', {
      microphonePermission: `${app.name} usa el micrófono para escuchar cómo pronuncias en ${app.language}.`,
      speechRecognitionPermission: `${app.name} usa el reconocimiento de voz para decirte si se te entiende en ${app.language}.`,
    }],
  ],
  android: {
    ...config.android,
    package: `com.praatapp.${app.id}`,
    versionCode: app.versionCode,
    adaptiveIcon: {
      backgroundColor: app.color,
      foregroundImage: `${app.assets}/android-icon-foreground.png`,
      backgroundImage: `${app.assets}/android-icon-background.png`,
      monochromeImage: `${app.assets}/android-icon-monochrome.png`,
    },
    blockedPermissions: [
      ...(config.android?.blockedPermissions ?? []),
      ...(OFFLINE ? ['android.permission.INTERNET', 'android.permission.ACCESS_NETWORK_STATE'] : []),
    ],
  },
});
