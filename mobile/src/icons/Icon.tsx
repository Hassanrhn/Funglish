import { memo, type ReactElement } from 'react';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { color as c } from '../theme';
import { isRTL } from '../utils/rtl';

/**
 * Funglish icon set: original 24×24 artwork, filled and two-tone to match the playful UI.
 * Coloured icons have a default palette from the tokens; pass `color` to recolour the main shape,
 * or `muted` for the locked/unavailable look. Line icons (close, back …) use `color` directly.
 */
type Draw = (main: string, accent: string) => ReactElement;
type Def = { main: string; accent?: string; draw: Draw; mirror?: boolean };

const W = c.neutral[100];
const line = (d: string) => (m: string) => <Path d={d} stroke={m} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" fill="none" />;

const icons = {
  heart: { main: c.gamification.heart, draw: (m) => <G><Path d="M12 21s-8.5-5.2-8.5-11.2A4.8 4.8 0 0 1 12 7a4.8 4.8 0 0 1 8.5 2.8C20.5 15.8 12 21 12 21Z" fill={m} /><Path d="M7.2 8.4a2.2 2.2 0 0 1 2.4-1" stroke={W} strokeOpacity={0.6} strokeWidth={1.8} strokeLinecap="round" /></G> },
  gem: { main: c.gamification.gem, accent: c.blue[300], draw: (m, a) => <G><Path d="M12 2.5 20.5 8 12 21.5 3.5 8Z" fill={m} /><Path d="M12 2.5 16 8H8Z" fill={a} /><Path d="M8 8h8l-4 13.5Z" fill={W} fillOpacity={0.25} /></G> },
  streak: { main: c.gamification.streak, accent: c.yellow[400], draw: (m, a) => <G><Path d="M12 2c1 3.6 6.5 6.2 6.5 12a6.5 6.5 0 0 1-13 0c0-3 1.6-5 3.2-6.3.2 1.8 1 2.9 2 3.3C10 8.6 10.6 5 12 2Z" fill={m} /><Path d="M12 12.5c1.6 1.5 3 2.6 3 4.4a3 3 0 0 1-6 0c0-1.7 1.6-2.8 3-4.4Z" fill={a} /></G> },
  xp: { main: c.gamification.xp, accent: c.amber[600], draw: (m, a) => <G><Path d="M13.5 2 4.5 13.5h6L9.5 22l10-12h-6.3Z" fill={m} /><Path d="M13.5 2 11 10h2.2Z" fill={a} fillOpacity={0.5} /></G> },
  home: { main: c.orange[600], accent: c.yellow[500], draw: (m, a) => <G><Path d="M4 11v9.5h16V11" fill={a} /><Path d="M2.5 11.5 12 3.5l9.5 8" stroke={m} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none" /><Rect x={9.5} y={14} width={5} height={6.5} rx={1.2} fill={m} /></G> },
  practice: { main: c.blue[500], accent: c.blue[700], draw: (m, a) => <G><Rect x={7} y={10.8} width={10} height={2.4} rx={1.2} fill={a} /><Rect x={3.5} y={6.5} width={4.5} height={11} rx={2} fill={m} /><Rect x={16} y={6.5} width={4.5} height={11} rx={2} fill={m} /><Rect x={1.5} y={9.5} width={2.5} height={5} rx={1.2} fill={a} /><Rect x={20} y={9.5} width={2.5} height={5} rx={1.2} fill={a} /></G> },
  league: { main: c.reward.gold, accent: c.reward.goldDepth, draw: (m, a) => <G><Path d="M6 3.5h12v5a6 6 0 0 1-12 0Z" fill={m} /><Path d="M6 5.5H3.5a3 3 0 0 0 3.2 4M18 5.5h2.5a3 3 0 0 1-3.2 4" stroke={m} strokeWidth={2} fill="none" strokeLinecap="round" /><Path d="M10.5 14h3v3.5h-3Z" fill={a} /><Rect x={7} y={17.5} width={10} height={3.5} rx={1.5} fill={m} /></G> },
  pro: { main: c.gamification.pro, accent: c.yellow[500], draw: (m, a) => <G><Path d="m3 7.5 4.5 3.5L12 4l4.5 7L21 7.5l-1.8 11H4.8Z" fill={m} /><Rect x={4.8} y={18.5} width={14.4} height={2.5} rx={1.2} fill={c.gamification.proDepth} /><Circle cx={12} cy={13.5} r={2} fill={a} /></G> },
  more: { main: c.gamification.pro, draw: (m) => <G><Circle cx={12} cy={12} r={10} fill={m} /><Circle cx={7.5} cy={12} r={1.6} fill={W} /><Circle cx={12} cy={12} r={1.6} fill={W} /><Circle cx={16.5} cy={12} r={1.6} fill={W} /></G> },
  volume: { main: c.blue[500], draw: (m) => <G><Path d="M3 9.5h3.5L11 5.5v13l-4.5-4H3Z" fill={m} /><Path d="M14.5 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11" stroke={m} strokeWidth={2.2} strokeLinecap="round" fill="none" /></G> },
  volumeOff: { main: c.neutral[600], draw: (m) => <G><Path d="M3 9.5h3.5L11 5.5v13l-4.5-4H3Z" fill={m} /><Path d="m15 9.5 5 5m0-5-5 5" stroke={m} strokeWidth={2.2} strokeLinecap="round" /></G> },
  check: { main: c.feedback.correct, draw: (m) => <G><Circle cx={12} cy={12} r={10} fill={m} /><Path d="m7.5 12.3 3 3 6-6.3" stroke={W} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" fill="none" /></G> },
  cross: { main: c.feedback.incorrect, draw: (m) => <G><Circle cx={12} cy={12} r={10} fill={m} /><Path d="m8.5 8.5 7 7m0-7-7 7" stroke={W} strokeWidth={2.6} strokeLinecap="round" /></G> },
  timer: { main: c.blue[500], draw: (m) => <G><Rect x={9.5} y={1.5} width={5} height={2.5} rx={1.2} fill={m} /><Circle cx={12} cy={13.5} r={8} fill={m} /><Circle cx={12} cy={13.5} r={5.6} fill={W} /><Path d="M12 13.5V10" stroke={m} strokeWidth={2.2} strokeLinecap="round" /></G> },
  target: { main: c.feedback.correct, draw: (m) => <G><Circle cx={12} cy={12} r={10} fill={m} /><Circle cx={12} cy={12} r={6.5} fill={W} /><Circle cx={12} cy={12} r={3.5} fill={m} /></G> },
  mic: { main: c.blue[500], draw: (m) => <G><Rect x={8.5} y={2.5} width={7} height={12} rx={3.5} fill={m} /><Path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v3.5" stroke={m} strokeWidth={2.2} strokeLinecap="round" fill="none" /></G> },
  bell: { main: c.yellow[600], accent: c.amber[700], draw: (m, a) => <G><Path d="M12 3a6 6 0 0 1 6 6v4.5l2 3.5H4l2-3.5V9a6 6 0 0 1 6-6Z" fill={m} /><Path d="M9.5 19a2.5 2.5 0 0 0 5 0Z" fill={a} /></G> },
  profile: { main: c.orange[600], accent: c.orange[200], draw: (m, a) => <G><Circle cx={12} cy={12} r={10} fill={a} /><Circle cx={12} cy={9.5} r={3.6} fill={m} /><Path d="M5.5 18.5a7.5 5.5 0 0 1 13 0A9.9 9.9 0 0 1 12 22a9.9 9.9 0 0 1-6.5-3.5Z" fill={m} /></G> },
  invite: { main: c.blue[500], draw: (m) => <G><Circle cx={9} cy={8} r={4} fill={m} /><Path d="M1.5 20a7.5 6 0 0 1 15 0Z" fill={m} /><Path d="M19.5 7v6M16.5 10h6" stroke={m} strokeWidth={2.2} strokeLinecap="round" /></G> },
  book: { main: W, accent: c.neutral[300], draw: (m, a) => <G><Path d="M12 6.5C9.5 4.8 6 4.5 2.5 5v13.5c3.5-.5 7 0 9.5 1.7Z" fill={m} /><Path d="M12 6.5c2.5-1.7 6-2 9.5-1.5v13.5c-3.5-.5-7 0-9.5 1.7Z" fill={m} /><Path d="M12 6.5v13.7" stroke={a} strokeWidth={1.4} /></G> },
  headphones: { main: W, draw: (m) => <G><Path d="M4 15v-3a8 8 0 0 1 16 0v3" stroke={m} strokeWidth={2.4} fill="none" /><Rect x={2.5} y={13} width={5} height={8} rx={2} fill={m} /><Rect x={16.5} y={13} width={5} height={8} rx={2} fill={m} /></G> },
  star: { main: W, draw: (m) => <Path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.4 6.3-.9Z" fill={m} strokeLinejoin="round" /> },
  video: { main: W, draw: (m) => <G><Rect x={2} y={6} width={13.5} height={12} rx={3} fill={m} /><Path d="m16.5 10.5 5.5-3.5v10l-5.5-3.5Z" fill={m} /></G> },
  lock: { main: c.neutral[500], draw: (m) => <G><Path d="M7.5 10.5V8a4.5 4.5 0 0 1 9 0v2.5" stroke={m} strokeWidth={2.4} fill="none" /><Rect x={4.5} y={10} width={15} height={11} rx={3} fill={m} /><Circle cx={12} cy={15.5} r={1.8} fill={W} /></G> },
  guidebook: { main: W, draw: (m) => <G><Rect x={4} y={3} width={16} height={18} rx={3} fill={m} fillOpacity={0.25} /><Path d="M8 8h8M8 12h8M8 16h5" stroke={m} strokeWidth={2.2} strokeLinecap="round" /></G>, mirror: true },
  close: { main: c.neutral[600], draw: line('M6 6l12 12M18 6 6 18') },
  tick: { main: c.neutral[600], draw: (m) => <Path d="m4.5 12.5 5 5L19.5 7" stroke={m} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" fill="none" /> },
  back: { main: c.neutral[600], draw: line('M14.5 5.5 8 12l6.5 6.5'), mirror: true },
  plus: { main: c.neutral[600], draw: line('M12 5v14M5 12h14') },
  share: { main: c.neutral[600], draw: line('M12 3.5V15M7.5 8 12 3.5 16.5 8M5 12.5v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6') },
  report: { main: c.neutral[600], draw: line('M5.5 21V4M5.5 4.5h11l-2.5 4 2.5 4h-11') },
  trash: { main: c.neutral[600], draw: line('M4 6.5h16M9.5 6.5V4h5v2.5M6.5 6.5l1 14h9l1-14M10.5 10.5v6M13.5 10.5v6') },
  settings: { main: c.neutral[600], draw: (m) => <G><Circle cx={12} cy={12} r={3} stroke={m} strokeWidth={2.4} fill="none" /><Path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" stroke={m} strokeWidth={2.4} strokeLinecap="round" /></G> },
  talk: { main: c.blue[500], accent: c.orange[500], draw: (m, a) => <G><Path d="M3 4.5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H8l-3.5 3v-3H3a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2Z" fill={m} /><Path d="M18 9h3a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-3.5-3H12a2 2 0 0 1-2-2v-.5h4a4 4 0 0 0 4-4Z" fill={a} /></G> },
  mission: { main: c.gamification.xp, accent: c.amber[600], draw: (m, a) => <G><Path d="M12 2 20 5v6.5c0 5-3.4 8.6-8 10.5-4.6-1.9-8-5.5-8-10.5V5Z" fill={m} /><Path d="M12 2v20c4.6-1.9 8-5.5 8-10.5V5Z" fill={a} fillOpacity={0.35} /><Path d="m8.5 11.8 2.4 2.4 4.6-4.7" stroke={W} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" fill="none" /></G> },
  chest: { main: c.reward.wood, accent: c.reward.gold, draw: (m, a) => <G><Path d="M3 10a6 6 0 0 1 6-6h6a6 6 0 0 1 6 6Z" fill={m} /><Rect x={3} y={10} width={18} height={10} rx={2} fill={m} /><Path d="M3 10h18" stroke={c.reward.woodDepth} strokeWidth={1.6} /><Rect x={9.5} y={8} width={5} height={6} rx={1.4} fill={a} /><Path d="M3 15.5h18" stroke={c.reward.woodDepth} strokeWidth={1.2} strokeOpacity={0.6} /></G> },
  face: { main: c.yellow[500], accent: c.character.ink, draw: (m, a) => <G><Circle cx={12} cy={12} r={10} fill={m} /><Circle cx={8.8} cy={10} r={1.4} fill={a} /><Circle cx={15.2} cy={10} r={1.4} fill={a} /><Path d="M8 14.2a4.6 4.6 0 0 0 8 0" stroke={a} strokeWidth={1.8} strokeLinecap="round" fill="none" /></G> },
  calendar: { main: c.gamification.pro, accent: c.gamification.proDepth, draw: (m, a) => <G><Rect x={3} y={4.5} width={18} height={16.5} rx={3.5} fill={m} /><Path d="M3 9.5h18V8a3.5 3.5 0 0 0-3.5-3.5h-11A3.5 3.5 0 0 0 3 8Z" fill={a} /><Path d="M8 2.5v4M16 2.5v4" stroke={a} strokeWidth={2.2} strokeLinecap="round" /><Path d="m12 11.5 1.3 2.6 2.9.4-2.1 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4Z" fill={W} /></G> },
} satisfies Record<string, Def>;

export type IconName = keyof typeof icons;
export const iconNames = Object.keys(icons) as IconName[];

export type IconProps = {
  name: IconName;
  size?: number;
  /** Recolours the main shape (line icons: the stroke). */
  color?: string;
  /** Grey "unavailable" look for coloured icons. */
  muted?: boolean;
  accessibilityLabel?: string;
};

export const Icon = memo(function Icon({ name, size = 24, color, muted, accessibilityLabel }: IconProps) {
  const def: Def = icons[name];
  const main = muted ? c.text.disabled : color ?? def.main;
  const accent = muted ? c.gamification.locked : def.accent ?? main;
  const flip = def.mirror && isRTL;
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      style={flip ? { transform: [{ scaleX: -1 }] } : undefined}
      accessible={!!accessibilityLabel}
      accessibilityLabel={accessibilityLabel}
    >
      {def.draw(main, accent)}
    </Svg>
  );
});
