import type { Cls } from '../lib/parse.ts';

const INK = '#1B1B3A';
const eye = (x: number, y: number, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x + r * 0.15}" cy="${y + r * 0.1}" r="${r * 0.58}" fill="${INK}"/><circle cx="${x - r * 0.12}" cy="${y - r * 0.25}" r="${r * 0.2}" fill="#fff"/>`;
const smile = (x: number, y: number, w = 12) => `<path d="M${x - w} ${y}Q${x} ${y + w * 1.5} ${x + w} ${y}Z" fill="${INK}"/><path d="M${x - w * 0.5} ${y + w * 0.52}Q${x} ${y + w * 0.2} ${x + w * 0.5} ${y + w * 0.52}Q${x} ${y + w} ${x - w * 0.5} ${y + w * 0.52}Z" fill="#FF6F7D"/>`;
const foot = (x: number, c: string) => `<ellipse cx="${x}" cy="110" rx="11" ry="6" fill="${c}"/>`;
const limb = (d: string, c: string) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;

/** Dibujos en un lienzo de 120 × 120. La luz llega de arriba a la izquierda. */
export const ART: Record<Cls, string> = {
  n: `${foot(46, '#1F6FC4')}${foot(74, '#1F6FC4')}
    <path d="M60 12C92 12 104 38 104 64C104 94 88 108 60 108C32 108 16 94 16 64C16 38 28 12 60 12Z" fill="#3E97EE"/>
    <path d="M58 12C88 12 98 36 98 60C98 88 80 100 54 100C30 100 16 88 16 64C16 38 28 12 58 12Z" fill="#5AB0FF"/>
    <ellipse cx="40" cy="28" rx="11" ry="6" fill="#A8D6FF" transform="rotate(-35 40 28)"/>
    ${eye(45, 46, 11)}${eye(74, 46, 11)}${smile(59, 62)}
    <path d="M36 82L84 78L86 98L38 102Z" fill="#fff"/><path d="M36 82L84 78L84.6 84L36.6 88Z" fill="#FF7466"/><path d="M46 95L74 92.500" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
  d: `${foot(48, '#C46A00')}${foot(76, '#C46A00')}
    <path d="M36 50V20C36 6 58 6 58 20V44H88C102 44 106 56 104 68L98 96C96 106 90 110 80 110H46C32 110 24 98 24 84V62C24 54 28 50 36 50Z" fill="#EE8D1C"/>
    <path d="M36 50V20C36 6 56 6 56 20V44H84C98 44 100 56 98 66L93 88C91 98 86 102 76 102H44C32 102 24 94 24 80V62C24 54 28 50 36 50Z" fill="#FFA63D"/>
    <path d="M41 14Q47 9 52 14V22Q46 18 41 22Z" fill="#FFE3BD"/>
    ${eye(50, 62, 10)}${eye(76, 62, 10)}${smile(63, 76, 10)}
    <path d="M22 16L12 10M20 28H8M66 14L76 8" stroke="#FFD9A6" stroke-width="5" stroke-linecap="round"/>`,
  a: `${foot(48, '#C93A7E')}${foot(74, '#C93A7E')}
    <path d="M60 18C78 6 90 24 90 32C108 34 110 56 98 64C108 84 92 104 76 100C64 114 44 112 40 100C20 102 12 82 24 68C10 56 16 36 32 36C32 22 48 12 60 18Z" fill="#F0669F"/>
    <path d="M58 18C76 6 86 24 86 32C102 34 104 54 92 62C100 80 86 96 72 92C60 104 42 102 38 92C22 94 14 80 24 68C10 56 16 36 32 36C32 22 46 12 58 18Z" fill="#FF8CC0"/>
    <circle cx="32" cy="52" r="6" fill="#5AB0FF"/><circle cx="88" cy="76" r="7" fill="#FFD23F"/><circle cx="42" cy="88" r="5" fill="#8BD84F"/><circle cx="68" cy="26" r="5" fill="#fff"/>
    ${eye(48, 50, 10)}${eye(74, 50, 10)}${smile(61, 66, 11)}
    <path d="M96 58L112 22" stroke="#B87333" stroke-width="6" stroke-linecap="round"/><path d="M107 26L117 30Q118 12 116 6Q108 12 107 26Z" fill="#FF7466"/>`,
  v: `${limb('M46 84L30 92L36 110', '#BF2F22')}${limb('M72 84L92 86L100 102', '#BF2F22')}${limb('M28 54L12 42', '#BF2F22')}${limb('M92 50L108 38', '#BF2F22')}
    <path d="M62 14C86 12 98 34 96 56C94 82 78 92 58 92C36 92 24 76 26 54C28 32 40 16 62 14Z" fill="#E4503F"/>
    <path d="M60 14C82 12 92 32 90 52C88 74 74 84 56 84C36 84 24 72 26 54C28 32 40 16 60 14Z" fill="#FF7466"/>
    <path d="M27 40Q58 26 93 38L94 48Q58 36 26 50Z" fill="#fff"/><path d="M27 45Q58 31 94 43" stroke="#5AB0FF" stroke-width="3" fill="none"/>
    ${eye(48, 54, 9)}${eye(72, 53, 9)}${smile(60, 66, 10)}
    <path d="M4 66H16M2 78H18M8 90H18" stroke="#FFC2BB" stroke-width="5" stroke-linecap="round"/>`,
  p: `${foot(46, '#6B43CC')}${foot(74, '#6B43CC')}
    <path d="M24 110V52C24 26 40 12 60 12C82 12 98 28 98 52V110Q88 100 79 108Q70 100 61 108Q52 100 42 108Q34 100 24 110Z" fill="#9A75EE"/>
    <path d="M24 102V52C24 26 40 12 60 12C80 12 91 28 91 50V100Q84 94 76 101Q68 94 60 101Q51 94 42 101Q33 95 24 102Z" fill="#B99AFF"/>
    <path d="M28 40Q60 30 92 40Q94 62 78 62Q66 62 60 53Q54 62 42 62Q26 62 28 40Z" fill="${INK}"/>
    ${eye(45, 48, 8.5)}${eye(75, 48, 8.5)}${smile(60, 72, 10)}
    <path d="M92 42L110 34M92 46L108 54" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
  i: `<path d="M36 62C30 30 44 14 62 14C80 14 92 32 86 62Z" fill="#8CF0E4"/><path d="M36 62C30 30 44 14 58 14C72 14 80 32 76 62Z" fill="#B4FAF1"/>
    ${eye(50, 38, 9)}${eye(72, 38, 9)}${smile(61, 50, 8)}
    <path d="M16 60H104V104Q104 110 98 110H22Q16 110 16 104Z" fill="#3CCFC0"/><path d="M88 60H104V104Q104 110 98 110H88Z" fill="#17A496"/>
    <path d="M16 60L4 46L38 42L46 60Z" fill="#17A496"/><path d="M104 60L116 46L84 42L76 60Z" fill="#6FE3D7"/>
    <path d="M48 94V76M48 76L41 83M48 76L55 83M66 76V94M66 94L59 87M66 94L73 87" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  r: `${foot(44, '#A87900')}${foot(76, '#A87900')}
    <path d="M22 30A14 14 0 0 1 44 14ZM98 30A14 14 0 0 0 76 14Z" fill="#FF7466"/><path d="M60 16V8M52 7H68" stroke="#A87900" stroke-width="6" stroke-linecap="round"/>
    <circle cx="60" cy="62" r="47" fill="#EBB51A"/><circle cx="57" cy="60" r="43" fill="#FFD23F"/><circle cx="58" cy="62" r="33" fill="#FFF7DA"/>
    <path d="M58 34V40M58 84V90M30 62H36M80 62H86" stroke="#A87900" stroke-width="4" stroke-linecap="round"/>
    ${eye(46, 56, 9)}${eye(70, 56, 9)}${smile(58, 70, 10)}`,
  c: `${foot(36, '#3F8512')}${foot(86, '#3F8512')}
    <path d="M34 26C52 24 54 50 62 52C70 50 70 24 90 26C110 28 114 52 112 74C110 98 100 108 86 108C70 108 70 88 61 88C52 88 52 108 36 108C18 108 8 96 8 72C8 46 14 28 34 26Z" fill="#69B92F"/>
    <path d="M34 26C52 24 54 50 62 52C70 50 70 24 88 26C104 28 108 50 106 68C104 90 96 100 84 100C70 100 70 81 60 81C50 81 50 100 36 100C20 100 8 92 8 72C8 46 14 28 34 26Z" fill="#8BD84F"/>
    <ellipse cx="24" cy="42" rx="5" ry="9" fill="#D2F7B0" transform="rotate(20 24 42)"/>
    ${eye(28, 56, 8)}${eye(46, 56, 8)}${smile(37, 70, 8)}${eye(76, 56, 8)}${eye(94, 56, 8)}${smile(85, 70, 8)}`,
  x: `${foot(46, '#6B6250')}${foot(74, '#6B6250')}
    <path d="M60 4L70 20L88 10L90 30L110 32L102 50L116 62L100 74L106 94L84 94L76 110L60 100L44 110L36 94L14 94L20 74L4 62L18 50L10 32L30 30L32 10L50 20Z" fill="#CFC5AE"/>
    <path d="M58 10L67 24L83 16L85 33L101 36L94 51L106 61L92 71L97 86L79 87L72 101L58 92L44 102L36 88L18 88L23 72L10 61L22 50L15 36L33 34L35 16L50 24Z" fill="#FFF9EA"/>
    ${eye(45, 46, 10)}${eye(71, 46, 10)}
    <ellipse cx="58" cy="72" rx="15" ry="13" fill="${INK}"/><path d="M46 79Q58 70 70 79Q66 85 58 85Q50 85 46 79Z" fill="#FF6F7D"/><path d="M47 64Q58 58 69 64L67 68H49Z" fill="#fff"/>`,
};
