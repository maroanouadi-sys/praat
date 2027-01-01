# Seguridad

## Avisar de un fallo

Si crees que has encontrado un fallo de seguridad, usa «Report a vulnerability» en la pestaña *Security* del repositorio. Si no aparece, abre una incidencia que diga solo que quieres avisar de uno, sin detalles.

## Medidas

- Sin llamadas de red en el código de la app; un test lo comprueba.
- En Android, `app.config.ts` retira el permiso de internet de las versiones `preview` y `production`.
- Los datos guardados se validan al abrir la app (`src/lib/storage.ts`, `kids/lib/storage.ts`); lo que no encaja se descarta.
- No hay claves ni contraseñas en el proyecto. No añadas ninguna: todo lo que va en una app se puede extraer.
- Activa la verificación en dos pasos en Google Play, Apple, Expo y GitHub: quien controle esas cuentas controla la app.
- GitHub ejecuta `npm audit` y las pruebas en cada cambio y cada lunes (`.github/workflows/revision.yml`), con permisos de solo lectura y acciones fijadas por su huella.
- El micrófono se cierra al salir de la app y no se usa en modo silencio.
- `allowBackup: false`: el progreso no se sube a la copia automática de Google. A cambio, Ajustes permite sacar una copia a mano, que se valida al recuperarla.

- El código se analiza con CodeQL en cada cambio y cada miércoles (`.github/workflows/codeql.yml`).
- Un test impide subir claves, correos personales, archivos de firma o acciones de GitHub sin fijar (`tests/comun.test.ts`).

- La web lleva una política de seguridad de contenido (CSP): solo ejecuta sus propios archivos y no puede conectarse a otros sitios (`scripts/web.mjs`).
- Una dirección desconocida lleva al inicio. El mapa interno de pantallas de Expo está desactivado.
- Los enlaces externos son fijos y usan HTTPS; un test lo comprueba. Palabros no tiene ninguno, ni micrófono, ni IA.

## Autorreparación

- **Progreso** (`src/lib/vault.ts`): se guardan dos copias con una huella. Al abrir, la app usa la sana y arregla la otra. Si no puede leer nada, no escribe encima. Ajustes dice en qué estado está.
- **Pantallas** (`src/lib/guard.tsx`): si una falla al dibujarse, se monta de nuevo sola. Si falla otra vez en menos de 10 segundos, ofrece probar o volver al inicio.
- **Piezas ajenas** (`.github/dependabot.yml`): GitHub propone la versión corregida y las pruebas la comprueban. Nunca se aplica sola.

Límites: la huella detecta daños, no manipulaciones. Si se pierde todo el almacenamiento de la app, solo sirve una copia sacada desde Ajustes. Un error al pulsar un botón no lo recoge la red de seguridad de pantallas. Y ninguna app puede corregir sola su propio código: para eso hace falta una versión nueva.

## Pendiente: firma propia

Los siete APK están firmados con la clave de pruebas de Android, que es pública. Otra persona podría crear una «actualización» que tu móvil aceptase, así que instala solo archivos que vengan de aquí. La versión de las tiendas llevará una clave propia. Al cambiar de firma hay que desinstalar: guarda antes una copia desde Ajustes.

## Versiones forzadas

`overrides` en `package.json` fija versiones corregidas de `css-select`, `css-what`, `domutils` y `minimatch`, que `react-native-svg` y Expo piden en versiones con avisos conocidos. Ninguna acaba dentro de la app: Praat no usa el módulo CSS de `react-native-svg`, y `minimatch` solo se usa al compilar. Quita cada una cuando la librería que la pide se actualice.

No uses `npm audit fix --force`: baja Expo y `react-native-svg` a versiones antiguas e incompatibles.
