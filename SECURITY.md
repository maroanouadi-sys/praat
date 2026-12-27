# Seguridad

- Sin llamadas de red en el código de la app; un test lo comprueba.
- En Android, `app.config.ts` retira el permiso de internet de las versiones `preview` y `production`.
- Los datos guardados se validan al abrir la app (`src/lib/storage.ts`); lo que no encaja se descarta.
- No hay claves ni contraseñas en el proyecto. No añadas ninguna: todo lo que va en una app se puede extraer.
- Activa la verificación en dos pasos en Google Play, Apple, Expo y GitHub: quien controle esas cuentas controla la app.
- Antes de cada publicación, ejecuta `npm audit`.
