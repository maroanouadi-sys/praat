import { router, type Href } from 'expo-router';

/** Vuelve atrás o, si se entró directamente por un enlace, a la pantalla indicada. */
export const leave = (home: Href = '/') => (router.canGoBack() ? router.back() : router.replace(home));

/** Al inicio desde cualquier sitio, sin dejar debajo la pantalla de la que se sale. */
export const toStart = () => (router.canDismiss() ? router.dismissTo('/') : router.replace('/'));
