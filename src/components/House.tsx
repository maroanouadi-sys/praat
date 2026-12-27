import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { C } from '../lib/theme';

const WALLS = ['#A63D2B', '#2C4A52', '#D9A066', '#6B2D3E'];

/** Remates típicos de los canales: escalonado, de campana y de cuello. */
const GABLES = [
  'M8 180V62h12V46h12V30h12V16h12V30h12V46h12V62h12V180Z',
  'M8 180V66C24 64 26 48 28 36C31 20 40 14 50 14C60 14 69 20 72 36C74 48 76 64 92 66V180Z',
  'M8 180V68C20 68 28 60 29 48V26H71V48C72 60 80 68 92 68V180Z',
];
const TRIMS = [
  'M8 62h12V46h12V30h12V16h12V30h12V46h12V62h12',
  'M8 66C24 64 26 48 28 36C31 20 40 14 50 14C60 14 69 20 72 36C74 48 76 64 92 66',
  'M8 68C20 68 28 60 29 48V26L50 10L71 26V48C72 60 80 68 92 68M29 26H71',
];

/** Una casa de canal por lección. Las ventanas se encienden al completarla. */
export function House({ index, lit, width }: { index: number; lit: boolean; width: number }) {
  const shape = index % 3;
  const wall = WALLS[(index + 2 * Math.floor(index / 3)) % WALLS.length];
  const glass = lit ? C.lamp : '#1B2540';
  const windows = [
    [50, 40, 14, 18],
    ...[24, 50, 76].map((x) => [x, 74, 15, 22]),
    ...[24, 50, 76].map((x) => [x, 106, 15, 24]),
    [24, 142, 15, 22],
    [76, 142, 15, 22],
  ];
  return (
    <Svg width={width} height={width * 1.8} viewBox="0 0 100 180">
      <Path d={GABLES[shape]} fill={wall} />
      {shape === 2 && <Path d="M29 26L50 10L71 26Z" fill="#FFFFFF" />}
      <Path d={TRIMS[shape]} fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinejoin="round" />
      {windows.map(([cx, y, w, h]) => (
        <Rect key={`${cx}-${y}`} x={cx - w / 2} y={y} width={w} height={h} fill={glass} stroke="#FFFFFF" strokeWidth={2.5} />
      ))}
      {windows.map(([cx, y, w, h]) => (
        <Path key={`c${cx}-${y}`} d={`M${cx} ${y}v${h}M${cx - w / 2} ${y + h / 2}h${w}`} stroke="#FFFFFF" strokeWidth={1.5} />
      ))}
      <Rect x={41} y={140} width={18} height={40} fill="#123B2D" stroke="#FFFFFF" strokeWidth={2.5} />
      <Circle cx={55} cy={162} r={1.6} fill={C.lamp} />
      <Rect x={36} y={175} width={28} height={5} fill="#C9CEDA" />
    </Svg>
  );
}
