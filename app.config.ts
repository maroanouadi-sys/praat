import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * Las versiones que se instalan o publican no llevan permiso de internet en Android:
 * la app no puede enviar datos aunque quisiera. En desarrollo hace falta para cargar el código.
 */
const OFFLINE = ['production', 'preview'].includes(process.env.EAS_BUILD_PROFILE ?? '');

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...(config as ExpoConfig),
  android: {
    ...config.android,
    blockedPermissions: [
      ...(config.android?.blockedPermissions ?? []),
      ...(OFFLINE ? ['android.permission.INTERNET', 'android.permission.ACCESS_NETWORK_STATE'] : []),
    ],
  },
});
