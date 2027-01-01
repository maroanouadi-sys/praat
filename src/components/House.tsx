import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { info } from '../data/info';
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

type Props = { index: number; lit: boolean; width: number };

/** Casa de canal neerlandesa. */
function CanalHouse({ index, lit, width }: Props) {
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

const PLASTER = ['#F6E7C8', '#F3D3B4', '#E9E2D0', '#F7DFA6'];
const ROOFS = ['#A8432F', '#8A3A3A', '#7B4B34'];

/** Casa alemana de entramado de madera. */
function TimberHouse({ index, lit, width }: Props) {
  const wall = PLASTER[(index + Math.floor(index / 3)) % PLASTER.length];
  const beam = index % 2 ? '#5B3420' : '#40281C';
  const glass = lit ? C.lamp : '#1B2540';
  const top = [62, 52, 58][index % 3];
  const slope = (y: number) => 42 * ((y - 10) / (top - 10));
  const braces = index % 3 === 0 ? 'M12 100L30 72M88 100L70 72' : index % 3 === 1 ? 'M12 72L30 100M88 72L70 100' : 'M12 72L30 100M30 72L12 100M70 72L88 100M88 72L70 100';
  return (
    <Svg width={width} height={width * 1.8} viewBox="0 0 100 180">
      <Path d={`M50 10L92 ${top}V180H8V${top}Z`} fill={wall} />
      <Path d={`M8 72H92M8 104H92M8 136H92M10 72V180M90 72V180M31 72V136M69 72V136M50 104V136M${50 - slope(44)} 44H${50 + slope(44)}`} stroke={beam} strokeWidth={4} />
      <Path d={braces} stroke={beam} strokeWidth={3.5} />
      <Path d="M12 134L29 106M88 134L71 106" stroke={beam} strokeWidth={3.5} />
      <Path d={`M4 ${top + 5}L50 9L96 ${top + 5}`} fill="none" stroke={ROOFS[index % ROOFS.length]} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
      {[[50, 48, 14, 18], [40, 77, 13, 22], [60, 77, 13, 22], [40.5, 109, 13, 22], [59.5, 109, 13, 22], [23, 145, 16, 20], [77, 145, 16, 20]].map(([cx, y, w, h]) => (
        <Rect key={`${cx}-${y}`} x={cx - w / 2} y={y} width={w} height={h} fill={glass} stroke="#FFFFFF" strokeWidth={2.5} />
      ))}
      <Path d="M14 167H32M68 167H86" stroke="#C8402F" strokeWidth={4} strokeDasharray="3 1.5" />
      <Rect x={41} y={142} width={18} height={38} rx={2} fill="#2F5D3A" stroke={beam} strokeWidth={2.5} />
      <Circle cx={55} cy={162} r={1.6} fill={C.lamp} />
      <Rect x={36} y={175} width={28} height={5} fill="#C9CEDA" />
    </Svg>
  );
}

const TILES = [['#DDEBF7', '#2E67B1'], ['#FBE7A8', '#D08A1E'], ['#DDF0E4', '#2F8A68'], ['#F9D9CF', '#C4563C']];

/** Casa portuguesa con fachada de azulejos y balcón de hierro. */
function TileHouse({ index, lit, width }: Props) {
  const [wall, mark] = TILES[(index + Math.floor(index / 4)) % TILES.length];
  const glass = lit ? C.lamp : '#1B2540';
  const top = [40, 30, 48][index % 3];
  const tiles: string[] = [];
  for (let y = top + 8, i = 0; y < 136; y += 8, i++) for (let x = 14 + (i % 2) * 4; x < 90; x += 8) tiles.push(`M${x} ${y - 2.2}l2.2 2.2l-2.2 2.2l-2.2 -2.2Z`);
  const rows = [top + 14, 98];
  return (
    <Svg width={width} height={width * 1.8} viewBox="0 0 100 180">
      <Path d={`M4 ${top}L16 ${top - 16}H84L96 ${top}Z`} fill="#C65A38" />
      <Path d={`M20 ${top - 14}L12 ${top}M35 ${top - 14}L31 ${top}M50 ${top - 14}V${top}M65 ${top - 14}L69 ${top}M80 ${top - 14}L88 ${top}`} stroke="#9C4025" strokeWidth={2} />
      <Rect x={8} y={top} width={84} height={180 - top} fill={wall} />
      <Path d={tiles.join('')} fill={mark} />
      <Rect x={8} y={138} width={84} height={42} fill="#F4F1EA" />
      <Path d={`M5 ${top + 2}H95M8 138H92`} stroke="#FFFFFF" strokeWidth={5} />
      <Path d={`M10 ${top + 4}V180M90 ${top + 4}V180`} stroke="#FFFFFF" strokeWidth={4} />
      {rows.flatMap((y) => [26, 50, 74].map((x) => (
        <Path key={`${x}-${y}`} d={`M${x - 7} ${y + 30}V${y + 6}Q${x} ${y - 3} ${x + 7} ${y + 6}V${y + 30}Z`} fill={glass} stroke="#FFFFFF" strokeWidth={3} />
      )))}
      <Path d={`M15 122H85M15 132H85${[17, 23, 29, 35, 41, 47, 53, 59, 65, 71, 77, 83].map((x) => `M${x} 122V132`).join('')}`} stroke="#23313A" strokeWidth={1.8} />
      {[24, 76].map((x) => <Rect key={x} x={x - 8} y={148} width={16} height={18} fill={glass} stroke={mark} strokeWidth={2.5} />)}
      <Path d="M41 180V152Q50 141 59 152V180Z" fill="#1F6B57" stroke={mark} strokeWidth={2.5} />
      <Circle cx={55} cy={165} r={1.6} fill={C.lamp} />
      <Rect x={36} y={175} width={28} height={5} fill="#C9CEDA" />
    </Svg>
  );
}

const BRICKS = ['#B5553C', '#8F4336', '#C98A5A', '#A8483F'];
const DOORS = ['#1F3B6E', '#C2362B', '#1F5B45', '#2A2A33', '#E0A526'];

/** Casa inglesa de ladrillo, con mirador y puerta de color. */
function BrickHouse({ index, lit, width }: Props) {
  const wall = BRICKS[(index + Math.floor(index / 4)) % BRICKS.length];
  const door = DOORS[index % DOORS.length];
  const glass = lit ? C.lamp : '#1B2540';
  const top = [58, 50, 64][index % 3];
  const flip = index % 2 === 1;
  const x = (n: number) => (flip ? 100 - n : n);
  const box = (cx: number, y: number, w: number, h: number) => `M${x(cx) - w / 2} ${y}h${w}v${h}h${-w}Z`;
  const courses: string[] = [];
  for (let y = top + 7, i = 0; y < 176; y += 7, i++) for (let b = 12 + (i % 2) * 7; b < 86; b += 14) courses.push(`M${b} ${y}h6`);
  const panes = [box(24, top + 14, 15, 24), box(44, top + 14, 15, 24), box(76, top + 14, 15, 24), box(22, 134, 11, 30), box(34, 134, 13, 30), box(46, 134, 11, 30)];
  return (
    <Svg width={width} height={width * 1.8} viewBox="0 0 100 180">
      <Rect x={x(78) - 8} y={top - 44} width={16} height={40} fill={wall} />
      <Path d={`M${x(78) - 10} ${top - 44}h20M${x(74)} ${top - 46}v-7M${x(82)} ${top - 46}v-7`} stroke="#E8D9C0" strokeWidth={4} />
      <Path d={`M4 ${top}L18 ${top - 30}H82L96 ${top}Z`} fill="#4B5563" />
      <Rect x={8} y={top} width={84} height={180 - top} fill={wall} />
      <Path d={courses.join('')} stroke="#FFFFFF" strokeOpacity={0.28} strokeWidth={1.4} />
      <Path d={`M4 ${top}H96M8 122H92`} stroke="#FFFFFF" strokeWidth={4} />
      <Path d={`M${x(12)} 128H${x(56)}V180H${x(12)}Z`} fill="#F3EDE0" />
      <Path d={`M${x(9)} 128H${x(59)}`} stroke="#4B5563" strokeWidth={6} />
      <Path d={panes.join('')} fill={glass} stroke="#FFFFFF" strokeWidth={2.5} />
      <Path d={[24, 44, 76].map((c) => `M${x(c) - 7.5} ${top + 26}h15`).join('')} stroke="#FFFFFF" strokeWidth={2} />
      <Path d={`M${x(76) - 9} 180V146Q${x(76)} 134 ${x(76) + 9} 146V180Z`} fill={door} stroke="#FFFFFF" strokeWidth={2.5} />
      <Path d={`M${x(76) - 6} 147Q${x(76)} 139 ${x(76) + 6} 147Z`} fill={glass} />
      <Circle cx={x(76) + 5} cy={164} r={1.6} fill={C.lamp} />
      <Rect x={x(76) - 14} y={175} width={28} height={5} fill="#C9CEDA" />
    </Svg>
  );
}

const PASTELS = ['#F2C14E', '#E98A6B', '#9CC7A2', '#8FB7D9', '#EBA9B4', '#F3E3C2'];

/** Casa polaca de plaza mayor, con remate de volutas y arcos abajo. */
function MarketHouse({ index, lit, width }: Props) {
  const wall = PASTELS[(index + Math.floor(index / 6)) % PASTELS.length];
  const glass = lit ? C.lamp : '#1B2540';
  const shape = index % 3;
  const top = [
    'M8 62H22C22 50 32 48 32 36C32 26 40 24 50 12C60 24 68 26 68 36C68 48 78 50 78 62H92',
    'M8 62V50H24V34H38V22H62V34H76V50H92V62',
    'M8 62C26 60 22 40 34 32C40 28 42 20 50 20C58 20 60 28 66 32C78 40 74 60 92 62',
  ][shape];
  const windows = [[50, 38, 13, 17], ...[24, 50, 76].map((x) => [x, 72, 14, 22]), ...[24, 50, 76].map((x) => [x, 104, 14, 22])];
  return (
    <Svg width={width} height={width * 1.8} viewBox="0 0 100 180">
      <Path d={`${top}V180H8Z`} fill={wall} />
      <Path d={top} fill="none" stroke="#FFFFFF" strokeWidth={4.5} strokeLinejoin="round" />
      <Path d="M8 64H92M8 99H92M10 64V180M90 64V180" stroke="#FFFFFF" strokeWidth={4} />
      <Circle cx={50} cy={[12, 22, 20][shape]} r={4.5} fill="#FFFFFF" />
      {windows.map(([cx, y, w, h]) => <Rect key={`${cx}-${y}`} x={cx - w / 2} y={y} width={w} height={h} fill={glass} stroke="#FFFFFF" strokeWidth={2.5} />)}
      <Path d={windows.slice(1).map(([cx, y]) => `M${cx - 9} ${y - 3}L${cx} ${y - 7}L${cx + 9} ${y - 3}Z`).join('')} fill="#FFFFFF" />
      <Path d={windows.slice(4).map(([cx]) => `M${cx - 8} 129h16`).join('')} stroke="#C8402F" strokeWidth={4} strokeDasharray="3 1.5" />
      <Path d="M8 134H92V180H8Z" fill="#EFE7DA" />
      <Path d="M14 180V154Q24 138 34 154V180ZM66 180V154Q76 138 86 154V180Z" fill={glass} stroke="#B9AB95" strokeWidth={2.5} />
      <Path d="M40 180V152Q50 138 60 152V180Z" fill="#5A2A3F" stroke="#B9AB95" strokeWidth={2.5} />
      <Circle cx={56} cy={166} r={1.6} fill={C.lamp} />
      <Rect x={36} y={175} width={28} height={5} fill="#C9CEDA" />
    </Svg>
  );
}

const LOGS = ['#B97A45', '#9C6238', '#C98F57', '#7F8F5A', '#5F8FA8'];
const TRIM = ['#2E6FB0', '#2F8A68', '#C23B3B'];

/** Casa rusa de troncos, con marcos tallados en las ventanas. */
function LogHouse({ index, lit, width }: Props) {
  const wall = LOGS[(index + Math.floor(index / 5)) % LOGS.length];
  const trim = TRIM[index % TRIM.length];
  const glass = lit ? C.lamp : '#1B2540';
  const top = [72, 64, 78][index % 3];
  const logs: string[] = [];
  for (let y = top + 8; y < 180; y += 9) logs.push(`M8 ${y}H92`);
  const carved = (cx: number, y: number) => `M${cx - 11} ${y}V${y - 3}Q${cx - 6} ${y - 4} ${cx - 5} ${y - 9}Q${cx} ${y - 14} ${cx + 5} ${y - 9}Q${cx + 6} ${y - 4} ${cx + 11} ${y - 3}V${y}ZM${cx - 10} ${y}h20v24h-20ZM${cx - 11} ${y + 24}h22l-3 5h-16Z`;
  const spots = [[26, top + 18], [50, top + 18], [74, top + 18], [24, 144]];
  return (
    <Svg width={width} height={width * 1.8} viewBox="0 0 100 180">
      <Path d={`M8 ${top}H92V180H8Z`} fill={wall} />
      <Path d={`M12 ${top}L50 14L88 ${top}Z`} fill={wall} />
      <Path d={logs.join('')} stroke="#3B2415" strokeOpacity={0.35} strokeWidth={1.6} />
      <Path d={`M4 ${top + 6}L50 12L96 ${top + 6}`} fill="none" stroke="#3F4A5E" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
      <Path d={`M12 ${top + 6}L50 22L88 ${top + 6}`} fill="none" stroke="#FFFFFF" strokeWidth={4} strokeDasharray="4 2.5" />
      <Path d={`M8 ${top + 1}H92`} stroke="#FFFFFF" strokeWidth={4} strokeDasharray="5 2" />
      <Path d={`M50 12V3M46 7L50 2L54 7`} stroke="#FFFFFF" strokeWidth={3} fill="none" />
      <Path d={`M43 ${top - 8}V${top - 21}Q50 ${top - 30} 57 ${top - 21}V${top - 8}Z`} fill={glass} stroke="#FFFFFF" strokeWidth={3} />
      <Path d={spots.map(([x, y]) => carved(x, y)).join('')} fill="#FFFFFF" />
      <Path d={spots.map(([x, y]) => `M${x - 14} ${y}h4v24h-4ZM${x + 10} ${y}h4v24h-4Z`).join('')} fill={trim} />
      {spots.map(([x, y]) => <Rect key={`${x}-${y}`} x={x - 7} y={y + 2.5} width={14} height={19} fill={glass} />)}
      <Path d={spots.map(([x, y]) => `M${x} ${y + 2}v20M${x - 7} ${y + 9}h14`).join('')} stroke="#FFFFFF" strokeWidth={1.8} />
      <Path d="M54 180V136H84V180Z" fill="#FFFFFF" />
      <Path d="M50 138L69 124L88 138Z" fill="#3F4A5E" />
      <Rect x={59} y={141} width={20} height={39} fill={trim} />
      <Circle cx={75} cy={162} r={1.6} fill={C.lamp} />
      <Rect x={52} y={175} width={34} height={5} fill="#C9CEDA" />
    </Svg>
  );
}

/** Una casa típica del país por lección. Las ventanas se encienden al completarla. */
export const House = { nl: CanalHouse, de: TimberHouse, pt: TileHouse, en: BrickHouse, pl: MarketHouse, ru: LogHouse }[info.base as 'nl' | 'de' | 'pt' | 'en' | 'pl' | 'ru'];
