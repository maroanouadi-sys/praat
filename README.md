# Praat: neerlandés hablado para hispanohablantes

App móvil para Android e iOS hecha con Expo (React Native) y TypeScript. «Praat» significa «habla».

## Qué hace

- **Niveles**: A0, A1, A2, B1 y B2, con una prueba de nivel orientativa.
- **Curso**: 28 temas y 84 lecciones: 60 de conversación, con 420 frases, y 24 de vocabulario, con 288 palabras (comida, casa, ropa, cuerpo…). Cada lección es una casa de canal que se ilumina al terminarla.
- **Hablar**: escuchas la frase, la dices y la app marca qué palabras se han entendido.
- **Exámenes**: un simulacro propio de 20 preguntas al final de cada nivel y enlaces a los exámenes oficiales. Las preguntas oficiales no se copian porque tienen derechos de autor.
- **Tarjetas**: colección de las palabras y frases que ya has aprendido.
- **Modo silencio**: escribes en vez de hablar y nada suena solo.
- **Consulta**: las nueve clases de palabras, vocabulario por temas, 56 modismos, 16 tiempos, 35 estructuras y 23 fichas de palabras, más 120 frases por bloques comparados con el español, 458 verbos conjugados y clasificados de A0 a B2, y práctica.
- **Diálogos**: cada lección acaba con una conversación real.
- **Sonidos**: 9 grupos de sonidos explicados desde el español.
- **Repaso**: las frases vuelven a los 1, 3, 7, 14 y 30 días; las que fallas, el mismo día.

No hay servidor ni cuentas: el progreso vive en el móvil.

Es gratis y libre (licencia MIT). Ver [PRIVACY.md](PRIVACY.md) y [SECURITY.md](SECURITY.md).

## Probarla en tu móvil

Necesitas [Node.js](https://nodejs.org) 22 o posterior.

```bash
npm install
```

```bash
npx expo start
```

Escanea el código QR con la app **Expo Go**. Ahí funciona todo menos la corrección por voz: Expo Go no incluye ese
módulo, así que la app te pide que te puntúes tú.

Para probar el micrófono en Android, crea un APK instalable (requiere una cuenta de Expo):

```bash
npx eas-cli@latest build --profile preview --platform android
```

## Publicarla

1. Decide el nombre y el identificador (`com.praatapp.neerlandes` en `app.json`). **No se puede cambiar después de publicar.**
2. Abre cuenta de desarrollador en Google Play (pago único) y en Apple (cuota anual).
3. Publica una política de privacidad en una web; ambas tiendas la piden. Usa `PRIVACY.md`.
4. Haz que una persona nativa revise las frases de `src/data/`.
5. Compila y envía:

```bash
npx eas-cli@latest build --profile production --platform all
```

```bash
npx eas-cli@latest submit --platform all
```

## Dónde está cada cosa

| Ruta | Contenido |
| --- | --- |
| `src/data/course.ts` | Lecciones, frases y diálogos |
| `src/data/vocab.ts` | Casas de vocabulario |
| `src/data/exams.ts` | Simulacros y enlaces oficiales |
| `src/data/classes.ts` | Tipos de palabras |
| `src/data/idioms.ts` | Modismos |
| `src/data/verbs.ts` | Lista de verbos |
| `src/data/grammar.ts` | Tiempos y estructuras comparados |
| `src/data/sounds.ts` | Guía de sonidos |
| `src/lib/score.ts` | Compara lo dicho con la frase |
| `src/lib/speech.ts` | Voz y micrófono |
| `src/lib/srs.ts` | Repaso espaciado y racha |
| `src/app/` | Pantallas |

Comprobaciones: `npm test` y `npm run typecheck`.

## Conversación con IA (prototipo)

La pantalla `src/app/conversar.tsx` solo aparece cuando hay una IA disponible. Hoy eso ocurre únicamente en la vista previa de Claude (`src/lib/brain.ts`).
Las situaciones, las instrucciones y la comprobación de respuestas están en `src/lib/tutor.ts`.

Para llevarla a la app instalable faltan un servidor propio que guarde la clave y limite el gasto, el permiso de internet en Android y un botón para denunciar respuestas, que Google Play exige. La clave nunca debe ir dentro de la app.
