import type { ConfigContext, ExpoConfig } from 'expo/config';

/** Un mismo código, varias apps. APP_LANG elige cuál: nl (por defecto), de, pt, gb (inglés), pl, ru o en (Palabros, la infantil, con pantallas propias en kids/). */
const APPS = {
  nl: { name: 'Praat', id: 'neerlandes', language: 'neerlandés', assets: './assets', color: '#FF7A1F', version: '1.4.0', versionCode: 6 },
  de: { name: 'Sprich', id: 'aleman', language: 'alemán', assets: './assets/de', color: '#F0B429', version: '1.2.0', versionCode: 3 },
  pt: { name: 'Fala', id: 'portugues', language: 'portugués', assets: './assets/pt', color: '#FF8F6B', version: '1.2.0', versionCode: 3 },
  gb: { name: 'Talk', id: 'ingles', language: 'inglés', assets: './assets/gb', color: '#7CC4EE', version: '1.1.0', versionCode: 2 },
  pl: { name: 'Mów', id: 'polaco', language: 'polaco', assets: './assets/pl', color: '#FF93B4', version: '1.1.0', versionCode: 2 },
  ru: { name: 'Govori', id: 'ruso', language: 'ruso', assets: './assets/ru', color: '#8FE0C4', version: '1.1.0', versionCode: 2 },
  en: { name: 'Palabros', id: 'palabros', language: 'inglés', assets: './assets/en', color: '#FFD23F', version: '1.1.1', versionCode: 4 },
};
const app = APPS[(process.env.APP_LANG || 'nl') as keyof typeof APPS];
/** Sin tildes ni mayúsculas: «Mów» pasa a «mow». */
const slug = app.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const KIDS = process.env.APP_LANG === 'en';

/**
 * Las versiones que se instalan o publican no llevan permiso de internet en Android:
 * la app no puede enviar datos aunque quisiera. En desarrollo hace falta para cargar el código.
 */
const OFFLINE = ['production', 'preview'].includes(process.env.EAS_BUILD_PROFILE ?? '');

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...(config as ExpoConfig),
  name: app.name,
  slug,
  scheme: slug,
  version: app.version,
  icon: `${app.assets}/icon.png`,
  ios: { ...config.ios, bundleIdentifier: `com.praatapp.${app.id}` },
  web: { ...config.web, favicon: `${app.assets}/favicon.png` },
  // Carpeta de la web donde vive cada app. La pone scripts/web.mjs; en las apps instalables no hay ninguna.
  experiments: { ...config.experiments, ...(process.env.WEB_BASE ? { baseUrl: process.env.WEB_BASE } : {}) },
  plugins: [
    ['expo-router', { asyncRoutes: false, sitemap: false, ...(KIDS ? { root: 'kids/app' } : {}) }],
    ...(config.plugins ?? []),
    ['expo-splash-screen', { image: `${app.assets}/splash-icon.png`, imageWidth: 180, backgroundColor: app.color }],
    // La app infantil no lleva micrófono.
    ...(KIDS ? [] : [['expo-speech-recognition', {
      microphonePermission: `${app.name} usa el micrófono para escuchar cómo pronuncias en ${app.language}.`,
      speechRecognitionPermission: `${app.name} usa el reconocimiento de voz para decirte si se te entiende en ${app.language}.`,
    }] as [string, unknown]]),
  ] as ExpoConfig['plugins'],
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
      ...(KIDS ? ['android.permission.RECORD_AUDIO'] : []),
      ...(OFFLINE ? ['android.permission.INTERNET', 'android.permission.ACCESS_NETWORK_STATE'] : []),
    ],
  },
});
