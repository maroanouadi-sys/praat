import { info } from '../data/info';

const BASE = {
  ink: '#14213D',
  soft: '#55607A',
  paper: '#FFFFFF',
  mist: '#EEF2FA',
  line: '#D5DCEA',
  lamp: '#FFD24A',
  ok: '#11734B',
  okBg: '#DDF3E6',
  almost: '#8F5200',
  almostBg: '#FFEBCB',
  bad: '#B3261E',
  badBg: '#FCE0DD',
};

/** Cada idioma tiene su color fuerte (delft), el de los botones (orange) y los fondos de cada nivel. */
const LOOKS = {
  nl: { delft: '#16357F', orange: '#FF7A1F', deep: '#26479E', a0: '#FFB27A', a1: '#A9DBF0', a2: '#FFC4CF', b2: '#D9C7F2', head: '#FFD88A' },
  de: { delft: '#7A1E2C', orange: '#F0B429', deep: '#8C2F3D', a0: '#F7D98C', a1: '#BFE0C2', a2: '#F6C7BC', b2: '#D8CDEA', head: '#EFD9B4' },
  pt: { delft: '#0A5A66', orange: '#FF8F6B', deep: '#11707E', a0: '#FFC9B3', a1: '#A9DBE8', a2: '#FFE08A', b2: '#D9C7F2', head: '#BFE6DC' },
  en: { delft: '#1F3B2E', orange: '#7CC4EE', deep: '#2C5442', a0: '#F9C2B0', a1: '#BFE0C8', a2: '#F7DE9A', b2: '#CFCDEB', head: '#E9D9BC' },
};
export const C = { ...BASE, ...LOOKS[info.base as keyof typeof LOOKS] };

export const F = {
  body: 'Rubik_400Regular',
  medium: 'Rubik_500Medium',
  bold: 'Rubik_700Bold',
};

/** Ancho máximo del contenido en tabletas y web. */
export const MAX = 560;
