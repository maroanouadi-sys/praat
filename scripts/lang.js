// Elige el paquete de idioma (src/packs/xx) según APP_LANG: nl (por defecto), de, pt, gb (inglés), pl o ru. Con en se crea Palabros, la app infantil de kids/.
const LANG = process.env.APP_LANG || 'nl';
if (!['nl', 'de', 'pt', 'gb', 'pl', 'ru', 'en'].includes(LANG)) throw new Error(`APP_LANG no válido: ${LANG}`);
module.exports = { LANG, swap: (from, name) => (/[\\/]src[\\/]data[\\/][^\\/]+$/.test(from) ? name.replace('../packs/nl/', `../packs/${LANG}/`) : name) };
