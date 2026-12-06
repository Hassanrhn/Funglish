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
  heart: { main: c.gamification.heart, draw: (m) => <G><Path d="M12 20.8S2.8 15.5 2.8 9.2A4.9 4.9 0 0 1 12 6.8a4.9 4.9 0 0 1 9.2 2.4c0 6.3-9.2 11.6-9.2 11.6Z" fill={m} /><Circle cx={7.6} cy={9.6} r={1.7} fill={W} fillOpacity={0.85} /></G> },
  gem: { main: c.gamification.gem, accent: c.blue[300], draw: (m, a) => <G><Path d="M12 1.4 21.2 6.7v10.6L12 22.6l-9.2-5.3V6.7Z" fill={W} strokeLinejoin="round" stroke={W} strokeWidth={0.6} /><Path d="M12 3.7 19.2 7.9v8.2L12 20.3l-7.2-4.2V7.9Z" fill={m} /><Path d="M4.8 7.9 12 3.7l2.6 1.5-7.4 4.3v8l-2.4-1.4Z" fill={a} /><Path d="m14.6 6.4 2.5 1.4-6.9 9.9-1.6-.9Z" fill={W} fillOpacity={0.45} /></G> },
  streak: { main: c.gamification.streak, accent: c.yellow[400], draw: (m, a) => <G><Path d="M13.3 1.8c.4 2.5 2.1 4 3.9 5.9A9.2 9.2 0 0 1 20 14.3a8 8 0 0 1-16 0c0-2.7 1.1-4.8 2.8-6.5.3 1.7 1.1 2.7 2.1 3.2.3-3.8 2-7 4.4-9.2Z" fill={m} /><Path d="M12 11.6c2 2 3.4 3.4 3.4 5.4a3.4 3.4 0 0 1-6.8 0c0-2 1.4-3.4 3.4-5.4Z" fill={a} /></G> },
  xp: { main: c.gamification.xp, accent: c.amber[600], draw: (m, a) => <G><Path d="M14.2 1.8 4.6 13.6h6.6l-1.6 8.6 9.8-12.4h-6.8Z" fill={m} stroke={m} strokeWidth={1.2} strokeLinejoin="round" /><Path d="M14.2 1.8 11.4 10h2.2Z" fill={W} fillOpacity={0.4} /></G> },
  home: { main: c.gamification.heart, accent: c.yellow[500], draw: (m, a) => <G><Path d="M4.8 11.2 12 5l7.2 6.2v9.3a1 1 0 0 1-1 1H5.8a1 1 0 0 1-1-1Z" fill={a} /><Path d="M2 12 12 3.4 22 12" stroke={m} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" fill="none" /><Circle cx={12} cy={13.4} r={2.3} fill={c.reward.woodDepth} /><Rect x={10.9} y={16.3} width={2.2} height={2.6} rx={0.8} fill={c.reward.woodDepth} /></G> },
  practice: { main: c.blue[500], accent: c.neutral[400], draw: (m, a) => <G transform="rotate(-35 12 12)"><Rect x={6} y={11} width={12} height={2} rx={1} fill={a} /><Rect x={4.2} y={6} width={4} height={12} rx={1.8} fill={m} /><Rect x={15.8} y={6} width={4} height={12} rx={1.8} fill={m} /><Rect x={1.2} y={7.8} width={3.6} height={8.4} rx={1.6} fill={m} /><Rect x={19.2} y={7.8} width={3.6} height={8.4} rx={1.6} fill={m} /><Rect x={5.2} y={7.2} width={1.2} height={4} rx={0.6} fill={W} fillOpacity={0.5} /><Rect x={16.8} y={7.2} width={1.2} height={4} rx={0.6} fill={W} fillOpacity={0.5} /></G> },
  league: { main: c.reward.gold, accent: c.reward.goldDepth, draw: (m, a) => <G><Path d="M3.5 3.5h17v3.2a8.5 8.5 0 0 1-17 0Z" fill={m} /><Path d="M6.5 5.5h3v2.8a3 3 0 0 1-3-2.8Z" fill={W} fillOpacity={0.45} /><Path d="M10.4 14.8h3.2v3.4h-3.2Z" fill={a} /><Rect x={7} y={18} width={10} height={3.6} rx={1.6} fill={m} /></G> },
  pro: { main: c.gamification.pro, accent: c.yellow[500], draw: (m, a) => <G><Path d="m3 7.5 4.5 3.5L12 4l4.5 7L21 7.5l-1.8 11H4.8Z" fill={m} /><Rect x={4.8} y={18.5} width={14.4} height={2.5} rx={1.2} fill={c.gamification.proDepth} /><Circle cx={12} cy={13.5} r={2} fill={a} /></G> },
  more: { main: c.gamification.pro, draw: (m) => <G><Circle cx={12} cy={12} r={10} fill={m} /><Circle cx={7.5} cy={12} r={1.6} fill={W} /><Circle cx={12} cy={12} r={1.6} fill={W} /><Circle cx={16.5} cy={12} r={1.6} fill={W} /></G> },
  volume: { main: c.blue[500], draw: (m) => <G><Path d="M3 9.5h3.5L11 5.5v13l-4.5-4H3Z" fill={m} /><Path d="M14.5 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11" stroke={m} strokeWidth={2.2} strokeLinecap="round" fill="none" /></G> },
  volumeOff: { main: c.neutral[600], draw: (m) => <G><Path d="M3 9.5h3.5L11 5.5v13l-4.5-4H3Z" fill={m} /><Path d="m15 9.5 5 5m0-5-5 5" stroke={m} strokeWidth={2.2} strokeLinecap="round" /></G> },
  check: { main: c.feedback.correct, draw: (m) => <G><Circle cx={12} cy={12} r={10} fill={m} /><Path d="m7.5 12.3 3 3 6-6.3" stroke={W} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" fill="none" /></G> },
  cross: { main: c.feedback.incorrect, draw: (m) => <G><Circle cx={12} cy={12} r={10} fill={m} /><Path d="m8.5 8.5 7 7m0-7-7 7" stroke={W} strokeWidth={2.6} strokeLinecap="round" /></G> },
  timer: { main: c.blue[500], accent: c.feedback.infoSubtle, draw: (m, a) => <G><Rect x={9.6} y={1.2} width={4.8} height={2.6} rx={1.3} fill={m} /><Rect x={11} y={3.4} width={2} height={2.4} fill={m} /><Circle cx={12} cy={14} r={8.6} fill={m} /><Circle cx={12} cy={14} r={6.6} fill={a} /><Path d="M12 14V7.4a6.6 6.6 0 0 1 6.6 6.6Z" fill={W} /><Path d="m12 14-2.8-2.8" stroke={m} strokeWidth={2.2} strokeLinecap="round" /><Circle cx={12} cy={14} r={1.3} fill={m} /></G> },
  target: { main: c.feedback.correct, accent: c.feedback.correctDepth, draw: (m, a) => <G><Circle cx={11} cy={13} r={9.5} fill={m} /><Circle cx={11} cy={13} r={6.8} fill={W} /><Circle cx={11} cy={13} r={4.3} fill={m} /><Circle cx={11} cy={13} r={1.9} fill={W} /><Path d="m11 13 8.2-8.2" stroke={a} strokeWidth={2} strokeLinecap="round" /><Path d="m17.6 2.6.8 2.9 2.9.8 1.9-1.9-2.7-1-1-2.7Z" fill={a} /></G> },
  mic: { main: c.blue[500], draw: (m) => <G><Rect x={8.5} y={2.5} width={7} height={12} rx={3.5} fill={m} /><Path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v3.5" stroke={m} strokeWidth={2.2} strokeLinecap="round" fill="none" /></G> },
  bell: { main: c.yellow[500], accent: c.amber[600], draw: (m, a) => <G transform="rotate(14 12 12)"><Path d="M12 2.8a6.2 6.2 0 0 1 6.2 6.2v4.6l2.1 3.6H3.7l2.1-3.6V9A6.2 6.2 0 0 1 12 2.8Z" fill={m} /><Path d="M8.6 6.4A4 4 0 0 1 11 4.9" stroke={W} strokeOpacity={0.6} strokeWidth={1.6} strokeLinecap="round" /><Path d="M9.4 19a2.6 2.6 0 0 0 5.2 0Z" fill={a} /></G> },
  profile: { main: c.orange[600], accent: c.orange[200], draw: (m, a) => <G><Circle cx={12} cy={12} r={10} fill={a} /><Circle cx={12} cy={9.5} r={3.6} fill={m} /><Path d="M5.5 18.5a7.5 5.5 0 0 1 13 0A9.9 9.9 0 0 1 12 22a9.9 9.9 0 0 1-6.5-3.5Z" fill={m} /></G> },
  invite: { main: c.blue[500], draw: (m) => <G><Circle cx={9} cy={8} r={4} fill={m} /><Path d="M1.5 20a7.5 6 0 0 1 15 0Z" fill={m} /><Path d="M19.5 7v6M16.5 10h6" stroke={m} strokeWidth={2.2} strokeLinecap="round" /></G> },
  book: { main: W, accent: c.neutral[300], draw: (m, a) => <G><Path d="M12 6.5C9.5 4.8 6 4.5 2.5 5v13.5c3.5-.5 7 0 9.5 1.7Z" fill={m} /><Path d="M12 6.5c2.5-1.7 6-2 9.5-1.5v13.5c-3.5-.5-7 0-9.5 1.7Z" fill={m} /><Path d="M12 6.5v13.7" stroke={a} strokeWidth={1.4} /></G> },
  headphones: { main: W, draw: (m) => <G><Path d="M4 15v-3a8 8 0 0 1 16 0v3" stroke={m} strokeWidth={2.4} fill="none" /><Rect x={2.5} y={13} width={5} height={8} rx={2} fill={m} /><Rect x={16.5} y={13} width={5} height={8} rx={2} fill={m} /></G> },
  star: { main: W, draw: (m) => <Path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.4 6.3-.9Z" fill={m} strokeLinejoin="round" /> },
  video: { main: W, draw: (m) => <G><Rect x={2} y={6} width={13.5} height={12} rx={3} fill={m} /><Path d="m16.5 10.5 5.5-3.5v10l-5.5-3.5Z" fill={m} /></G> },
  lock: { main: c.neutral[500], draw: (m) => <G><Path d="M7.5 10.5V8a4.5 4.5 0 0 1 9 0v2.5" stroke={m} strokeWidth={2.4} fill="none" /><Rect x={4.5} y={10} width={15} height={11} rx={3} fill={m} /><Circle cx={12} cy={15.5} r={1.8} fill={W} /></G> },
  guidebook: { main: W, accent: c.neutral[500], draw: (m, a) => <G><Rect x={6} y={2.5} width={14.5} height={19} rx={2.6} fill={m} /><Path d="M3.5 6.5h4.5M3.5 10.5h4.5M3.5 14.5h4.5M3.5 18.5h4.5" stroke={m} strokeWidth={2.2} strokeLinecap="round" /><Path d="M10.5 8h6.5M10.5 12h6.5M10.5 16h4.5" stroke={a} strokeWidth={1.8} strokeLinecap="round" /></G>, mirror: true },
  close: { main: c.neutral[600], draw: line('M6 6l12 12M18 6 6 18') },
  tick: { main: c.neutral[600], draw: (m) => <Path d="m4.5 12.5 5 5L19.5 7" stroke={m} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" fill="none" /> },
  back: { main: c.neutral[600], draw: line('M19.5 12H5M11 5.5 4.5 12l6.5 6.5'), mirror: true },
  plus: { main: c.neutral[600], draw: line('M12 5v14M5 12h14') },
  share: { main: c.blue[500], draw: line('M12 3.5V15M7.5 8 12 3.5 16.5 8M5 12.5v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6') },
  report: { main: c.neutral[600], draw: line('M5.5 21V4M5.5 4.5h11l-2.5 4 2.5 4h-11') },
  trash: { main: c.neutral[600], draw: line('M4 6.5h16M9.5 6.5V4h5v2.5M6.5 6.5l1 14h9l1-14M10.5 10.5v6M13.5 10.5v6') },
  settings: { main: c.neutral[600], draw: (m) => <G><Circle cx={12} cy={12} r={3} stroke={m} strokeWidth={2.4} fill="none" /><Path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" stroke={m} strokeWidth={2.4} strokeLinecap="round" /></G> },
  talk: { main: c.blue[500], accent: c.orange[500], draw: (m, a) => <G><Path d="M3 4.5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H8l-3.5 3v-3H3a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2Z" fill={m} /><Path d="M18 9h3a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-3.5-3H12a2 2 0 0 1-2-2v-.5h4a4 4 0 0 0 4-4Z" fill={a} /></G> },
  mission: { main: c.gamification.xp, accent: c.amber[600], draw: (m, a) => <G><Path d="M12 2 20 5v6.5c0 5-3.4 8.6-8 10.5-4.6-1.9-8-5.5-8-10.5V5Z" fill={m} /><Path d="M12 2v20c4.6-1.9 8-5.5 8-10.5V5Z" fill={a} fillOpacity={0.35} /><Path d="m8.5 11.8 2.4 2.4 4.6-4.7" stroke={W} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" fill="none" /></G> },
  chest: { main: c.reward.gold, accent: c.reward.wood, draw: (m, a) => <G><Rect x={2.5} y={3.5} width={19} height={17} rx={2.6} fill={m} /><Rect x={5} y={6} width={14} height={12} rx={1.2} fill={a} /><Path d="M5 11h14" stroke={c.reward.woodDepth} strokeWidth={1.2} /><Rect x={9.4} y={8.6} width={5.2} height={5.6} rx={1.1} fill={m} /><Circle cx={12} cy={10.8} r={1} fill={c.reward.woodDepth} /><Rect x={11.4} y={11.2} width={1.2} height={1.8} rx={0.5} fill={c.reward.woodDepth} /><Path d="M3.6 5.4 5.6 4" stroke={W} strokeOpacity={0.7} strokeWidth={1.2} strokeLinecap="round" /></G> },
  face: { main: c.gamification.pro, accent: c.character.peach, draw: (m, a) => <G><Path d="M2.8 13.2a9.2 9.2 0 0 1 18.4 0v5.6a2.2 2.2 0 0 1-2.2 2.2H5a2.2 2.2 0 0 1-2.2-2.2Z" fill={m} /><Circle cx={12} cy={14} r={6.2} fill={a} /><Path d="M5.6 12.2C7 8.4 10 7 12.6 7.2c3 .2 5.3 2.2 5.9 5-2.7.2-5.6-.8-7.5-2.7-.9 1.4-2.8 2.5-5.4 2.7Z" fill={m} /><Circle cx={9.6} cy={13.8} r={1} fill={c.character.ink} /><Circle cx={14.4} cy={13.8} r={1} fill={c.character.ink} /><Path d="M9.6 16.2a2.6 2.6 0 0 0 4.8 0Z" fill={c.character.ink} /></G> },
  challenge: { main: c.gamification.challenge, accent: c.gamification.challengeDepth, draw: (m, a) => <G><Circle cx={12} cy={14.2} r={8.6} fill={c.gamification.challengeLight} /><Circle cx={12} cy={10.6} r={8.6} fill={m} /><Circle cx={12} cy={10.6} r={6.2} fill={a} /><Path d="M7.6 6.2a6.2 6.2 0 0 1 8.8 8.8Z" fill={W} fillOpacity={0.2} /></G> },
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
