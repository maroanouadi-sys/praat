// Elige el paquete de idioma (src/packs/xx) según APP_LANG: nl (por defecto), de o pt.
const LANG = process.env.APP_LANG || 'nl';
if (!['nl', 'de', 'pt'].includes(LANG)) throw new Error(`APP_LANG no válido: ${LANG}`);
module.exports = { LANG, swap: (from, name) => (/[\\/]src[\\/]data[\\/][^\\/]+$/.test(from) ? name.replace('../packs/nl/', `../packs/${LANG}/`) : name) };
