# Praat: neerlandés hablado para hispanohablantes

App móvil para Android e iOS hecha con Expo (React Native) y TypeScript. «Praat» significa «habla».

## Siete apps, un solo repositorio

| App | Idioma | `APP_LANG` | Identificador | Curso |
|---|---|---|---|---|
| **Praat** | neerlandés | `nl` (por defecto) | `com.praatapp.neerlandes` | 84 lecciones, 458 verbos |
| **Sprich** | alemán | `de` | `com.praatapp.aleman` | 84 lecciones, 480 verbos |
| **Fala** | portugués de Portugal | `pt` | `com.praatapp.portugues` | 84 lecciones, 468 verbos |
| **Talk** | inglés británico | `gb` | `com.praatapp.ingles` | 84 lecciones, 536 verbos |
| **Mów** | polaco | `pl` | `com.praatapp.polaco` | introducción, 45 lecciones, 165 parejas de verbos |
| **Govori** | ruso | `ru` | `com.praatapp.ruso` | introducción con el alfabeto, 45 lecciones, 162 parejas de verbos |
| **Palabros** | inglés para niños | `en` | `com.praatapp.palabros` | 45 etapas y 9 retos, con juegos |

Cada idioma vive en `src/packs/xx`: frases, verbos, gramática, exámenes y reglas de conjugación. Las pantallas son comunes.
En esos archivos, el campo `nl` significa siempre «texto en el idioma que se aprende». Para arrancar otra app:

```bash
APP_LANG=de npx expo start --clear
```

En Windows (cmd), escribe antes `set APP_LANG=de`. Con `eas build`, define `APP_LANG` como variable del perfil; cada app necesita su propio proyecto de EAS.

## Mów y Govori, desde cero

Empiezan con una introducción (`src/packs/xx/intro.ts`, pantallas en `src/app/intro/`): paradas cortas con sonidos, letras y primeras palabras.
Como su escritura no se lee a la española, cada frase lleva debajo una pronunciación aproximada que calcula `src/packs/xx/read.ts`.
Comparten motor de conjugación en `src/packs/slavic.ts`. En ruso se puede responder con letras latinas.

Datos lingüísticos: formas polacas contrastadas con [Morfeusz 2 / SGJP](http://morfeusz.sgjp.pl) (BSD), formas rusas con [pymorphy3 y OpenCorpora](https://opencorpora.org) (CC BY-SA)
y acentos rusos con [silero-stress](https://github.com/snakers4/silero-stress), revisados a mano.

## Palabros, la app infantil

Está en `kids/` y tiene pantallas propias. Enseña inglés y, a la vez, los nueve tipos de palabras. Cada tipo es un personaje con su color,
y ese color marca sus palabras en todas las frases, en español y en inglés. El temario está en `kids/data/worlds.ts`.
Sin anuncios, cuentas, enlaces, IA ni micrófono: solo guarda las estrellas en el móvil.

Lo que sigue describe Praat.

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

## Versión web

Las siete apps se publican en GitHub Pages con una portada para elegir idioma: https://maroanouadi-sys.github.io/praat/

La acción `.github/workflows/web.yml` la actualiza con cada cambio en `main`. La primera vez hay que activar
Settings > Pages > Source > «GitHub Actions». Para construirla en tu ordenador, en `web-build/`:

```bash
npm run web:build
```

La portada y la página de error están en `web/`. Si cambias el nombre del repositorio, cambia también `SITE` en `scripts/web.mjs`.

## Publicarla en las tiendas

1. Decide el nombre y el identificador (`com.praatapp.neerlandes` en `app.config.ts`). **No se puede cambiar después de publicar.**
2. Abre cuenta de desarrollador en Google Play (pago único) y en Apple (cuota anual).
3. Publica una política de privacidad en una web; ambas tiendas la piden. Usa `PRIVACY.md`.
4. Haz que una persona nativa revise las frases de `src/packs/`.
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
| `src/packs/xx/course.ts` | Lecciones, frases y diálogos |
| `src/packs/xx/vocab.ts` | Casas de vocabulario |
| `src/packs/xx/exams.ts` | Simulacros y enlaces oficiales |
| `src/packs/xx/classes.ts` | Tipos de palabras |
| `src/packs/xx/idioms.ts` | Modismos |
| `src/packs/xx/verbs.ts` | Lista de verbos |
| `src/packs/xx/grammar.ts` | Tiempos y estructuras comparados |
| `src/packs/xx/sounds.ts` | Guía de sonidos |
| `src/lib/score.ts` | Compara lo dicho con la frase |
| `src/lib/speech.ts` | Voz y micrófono |
| `src/lib/srs.ts` | Repaso espaciado y racha |
| `src/app/` | Pantallas |

Comprobaciones: `npm test` y `npm run typecheck`.

## Conversación con IA (prototipo)

La pantalla `src/app/conversar.tsx` solo aparece cuando hay una IA disponible. Hoy eso ocurre únicamente en la vista previa de Claude (`src/lib/brain.ts`).
Las situaciones, las instrucciones y la comprobación de respuestas están en `src/lib/tutor.ts`.

Para llevarla a la app instalable faltan un servidor propio que guarde la clave y limite el gasto, el permiso de internet en Android y un botón para denunciar respuestas, que Google Play exige. La clave nunca debe ir dentro de la app.
