import { memo, type ReactElement } from 'react';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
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
  heartBroken: { main: c.gamification.heart, draw: (m) => <G><Path d="M11.2 6.3 9.9 10l2.3 2.6-2 3.1 1 4.6C8 18.6 2.8 15 2.8 9.2a4.9 4.9 0 0 1 8.4-2.9Z" fill={m} /><Path d="M12.8 6.3a4.9 4.9 0 0 1 8.4 2.9c0 5.8-5.2 9.4-8.6 11.2l-1-4.7 2-3.1-2.3-2.6Z" fill={m} /><Circle cx={6.8} cy={9.4} r={1.5} fill={W} fillOpacity={0.85} /></G> },
  streakFrozen: { main: c.gamification.freeze, accent: c.blue[100], draw: (m, a) => <G><Path d="M13.3 1.8c.4 2.5 2.1 4 3.9 5.9A9.2 9.2 0 0 1 20 14.3a8 8 0 0 1-16 0c0-2.7 1.1-4.8 2.8-6.5.3 1.7 1.1 2.7 2.1 3.2.3-3.8 2-7 4.4-9.2Z" fill={m} /><Path d="M12 11.6c2 2 3.4 3.4 3.4 5.4a3.4 3.4 0 0 1-6.8 0c0-2 1.4-3.4 3.4-5.4Z" fill={a} /></G> },
  gem: { main: c.gamification.gem, accent: c.blue[300], draw: (m, a) => <G><Path d="M12 1.4 21.2 6.7v10.6L12 22.6l-9.2-5.3V6.7Z" fill={W} strokeLinejoin="round" stroke={W} strokeWidth={0.6} /><Path d="M12 3.7 19.2 7.9v8.2L12 20.3l-7.2-4.2V7.9Z" fill={m} /><Path d="M4.8 7.9 12 3.7l2.6 1.5-7.4 4.3v8l-2.4-1.4Z" fill={a} /><Path d="m14.6 6.4 2.5 1.4-6.9 9.9-1.6-.9Z" fill={W} fillOpacity={0.45} /></G> },
  streak: { main: c.gamification.streak, accent: c.yellow[400], draw: (m, a) => <G><Path d="M13.3 1.8c.4 2.5 2.1 4 3.9 5.9A9.2 9.2 0 0 1 20 14.3a8 8 0 0 1-16 0c0-2.7 1.1-4.8 2.8-6.5.3 1.7 1.1 2.7 2.1 3.2.3-3.8 2-7 4.4-9.2Z" fill={m} /><Path d="M12 11.6c2 2 3.4 3.4 3.4 5.4a3.4 3.4 0 0 1-6.8 0c0-2 1.4-3.4 3.4-5.4Z" fill={a} /></G> },
  xp: { main: c.gamification.xp, accent: c.amber[600], draw: (m, a) => <G><Path d="M14.2 1.8 4.6 13.6h6.6l-1.6 8.6 9.8-12.4h-6.8Z" fill={m} stroke={m} strokeWidth={1.2} strokeLinejoin="round" /><Path d="M14.2 1.8 11.4 10h2.2Z" fill={W} fillOpacity={0.4} /></G> },
  home: { main: c.gamification.heart, accent: c.yellow[500], draw: (m, a) => <G><Path d="M4.8 11.2 12 5l7.2 6.2v9.3a1 1 0 0 1-1 1H5.8a1 1 0 0 1-1-1Z" fill={a} /><Path d="M2 12 12 3.4 22 12" stroke={m} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" fill="none" /><Circle cx={12} cy={13.4} r={2.3} fill={c.reward.woodDepth} /><Rect x={10.9} y={16.3} width={2.2} height={2.6} rx={0.8} fill={c.reward.woodDepth} /></G> },
  practice: { main: c.orange[600], accent: c.neutral[400], draw: (m, a) => <G transform="rotate(-35 12 12)"><Rect x={6} y={11} width={12} height={2} rx={1} fill={a} /><Rect x={4.2} y={6} width={4} height={12} rx={1.8} fill={m} /><Rect x={15.8} y={6} width={4} height={12} rx={1.8} fill={m} /><Rect x={1.2} y={7.8} width={3.6} height={8.4} rx={1.6} fill={m} /><Rect x={19.2} y={7.8} width={3.6} height={8.4} rx={1.6} fill={m} /><Rect x={5.2} y={7.2} width={1.2} height={4} rx={0.6} fill={W} fillOpacity={0.5} /><Rect x={16.8} y={7.2} width={1.2} height={4} rx={0.6} fill={W} fillOpacity={0.5} /></G> },
  league: { main: c.reward.gold, accent: c.reward.goldDepth, draw: (m, a) => <G><Path d="M3.5 3.5h17v3.2a8.5 8.5 0 0 1-17 0Z" fill={m} /><Path d="M6.5 5.5h3v2.8a3 3 0 0 1-3-2.8Z" fill={W} fillOpacity={0.45} /><Path d="M10.4 14.8h3.2v3.4h-3.2Z" fill={a} /><Rect x={7} y={18} width={10} height={3.6} rx={1.6} fill={m} /></G> },
  pro: { main: c.gamification.pro, accent: c.yellow[500], draw: (m, a) => <G><Path d="m3 7.5 4.5 3.5L12 4l4.5 7L21 7.5l-1.8 11H4.8Z" fill={m} /><Rect x={4.8} y={18.5} width={14.4} height={2.5} rx={1.2} fill={c.gamification.proDepth} /><Circle cx={12} cy={13.5} r={2} fill={a} /></G> },
  more: { main: c.gamification.pro, draw: (m) => <G><Circle cx={12} cy={12} r={10} fill={m} /><Circle cx={7.5} cy={12} r={1.6} fill={W} /><Circle cx={12} cy={12} r={1.6} fill={W} /><Circle cx={16.5} cy={12} r={1.6} fill={W} /></G> },
  volume: { main: c.blue[500], draw: (m) => <G><Path d="M3 9.5h3.5L11 5.5v13l-4.5-4H3Z" fill={m} /><Path d="M14.5 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11" stroke={m} strokeWidth={2.2} strokeLinecap="round" fill="none" /></G> },
  volumeOff: { main: c.neutral[600], draw: (m) => <G><Path d="M3 9.5h3.5L11 5.5v13l-4.5-4H3Z" fill={m} /><Path d="m15 9.5 5 5m0-5-5 5" stroke={m} strokeWidth={2.2} strokeLinecap="round" /></G> },
  check: { main: c.feedback.correct, draw: (m) => <G><Circle cx={12} cy={12} r={10} fill={m} /><Path d="m7.5 12.3 3 3 6-6.3" stroke={W} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" fill="none" /></G> },
  alert: { main: c.feedback.warningStrong, draw: (m) => <G><Circle cx={12} cy={12} r={10} fill={m} /><Path d="M12 7v6" stroke={W} strokeWidth={2.8} strokeLinecap="round" /><Circle cx={12} cy={16.8} r={1.6} fill={W} /></G> },
  cross: { main: c.feedback.incorrect, draw: (m) => <G><Circle cx={12} cy={12} r={10} fill={m} /><Path d="m8.5 8.5 7 7m0-7-7 7" stroke={W} strokeWidth={2.6} strokeLinecap="round" /></G> },
  timer: { main: c.blue[500], accent: c.feedback.infoSubtle, draw: (m, a) => <G><Rect x={9.6} y={1.2} width={4.8} height={2.6} rx={1.3} fill={m} /><Rect x={11} y={3.4} width={2} height={2.4} fill={m} /><Circle cx={12} cy={14} r={8.6} fill={m} /><Circle cx={12} cy={14} r={6.6} fill={a} /><Path d="M12 14V7.4a6.6 6.6 0 0 1 6.6 6.6Z" fill={W} /><Path d="m12 14-2.8-2.8" stroke={m} strokeWidth={2.2} strokeLinecap="round" /><Circle cx={12} cy={14} r={1.3} fill={m} /></G> },
  target: { main: c.feedback.correct, accent: c.feedback.correctDepth, draw: (m, a) => <G><Circle cx={11} cy={13} r={9.5} fill={m} /><Circle cx={11} cy={13} r={6.8} fill={W} /><Circle cx={11} cy={13} r={4.3} fill={m} /><Circle cx={11} cy={13} r={1.9} fill={W} /><Path d="m11 13 8.2-8.2" stroke={a} strokeWidth={2} strokeLinecap="round" /><Path d="m17.6 2.6.8 2.9 2.9.8 1.9-1.9-2.7-1-1-2.7Z" fill={a} /></G> },
  mic: { main: c.orange[600], draw: (m) => <G><Rect x={8.5} y={2.5} width={7} height={12} rx={3.5} fill={m} /><Path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v3.5" stroke={m} strokeWidth={2.2} strokeLinecap="round" fill="none" /></G> },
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
  chevron: { main: c.neutral[500], draw: line('M9 5.5 15.5 12 9 18.5'), mirror: true },
  chevronDown: { main: c.neutral[500], draw: line('M5.5 9 12 15.5 18.5 9') },
  chevronUp: { main: c.neutral[500], draw: line('M5.5 15 12 8.5l6.5 6.5') },
  eye: { main: c.neutral[500], draw: (m) => <G><Path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" stroke={m} strokeWidth={2.2} strokeLinejoin="round" fill="none" /><Circle cx={12} cy={12} r={3} fill={m} /></G> },
  eyeOff: { main: c.neutral[500], draw: (m) => <G><Path d="M4.6 8.1C2.9 9.9 2 12 2 12s3.6 6.5 10 6.5c1.7 0 3.2-.5 4.5-1.2M9.2 5.9c.9-.2 1.8-.4 2.8-.4 6.4 0 10 6.5 10 6.5s-.8 1.5-2.3 3.1" stroke={m} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none" /><Path d="M3.5 3.5l17 17" stroke={m} strokeWidth={2.4} strokeLinecap="round" /></G> },
  mail: { main: c.neutral[500], draw: line('M3.5 6.5h17v11h-17ZM4 7l8 6.2L20 7') },
  edit: { main: c.neutral[500], draw: line('M14.5 5.5l4 4M4 20l1-5L15.5 4.5a2.1 2.1 0 0 1 3 0l1 1a2.1 2.1 0 0 1 0 3L9 19Z') },
  trash: { main: c.neutral[600], draw: line('M4 6.5h16M9.5 6.5V4h5v2.5M6.5 6.5l1 14h9l1-14M10.5 10.5v6M13.5 10.5v6') },
  settings: { main: c.neutral[600], draw: (m) => <G><Circle cx={12} cy={12} r={3} stroke={m} strokeWidth={2.4} fill="none" /><Path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" stroke={m} strokeWidth={2.4} strokeLinecap="round" /></G> },
  talk: { main: c.blue[500], accent: c.orange[500], draw: (m, a) => <G><Path d="M3 4.5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H8l-3.5 3v-3H3a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2Z" fill={m} /><Path d="M18 9h3a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-3.5-3H12a2 2 0 0 1-2-2v-.5h4a4 4 0 0 0 4-4Z" fill={a} /></G> },
  mission: { main: c.gamification.xp, accent: c.amber[600], draw: (m, a) => <G><Path d="M12 2 20 5v6.5c0 5-3.4 8.6-8 10.5-4.6-1.9-8-5.5-8-10.5V5Z" fill={m} /><Path d="M12 2v20c4.6-1.9 8-5.5 8-10.5V5Z" fill={a} fillOpacity={0.35} /><Path d="m8.5 11.8 2.4 2.4 4.6-4.7" stroke={W} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" fill="none" /></G> },
  chest: { main: c.reward.gold, accent: c.reward.wood, draw: (m, a) => <G><Rect x={2.5} y={3.5} width={19} height={17} rx={2.6} fill={m} /><Rect x={5} y={6} width={14} height={12} rx={1.2} fill={a} /><Path d="M5 11h14" stroke={c.reward.woodDepth} strokeWidth={1.2} /><Rect x={9.4} y={8.6} width={5.2} height={5.6} rx={1.1} fill={m} /><Circle cx={12} cy={10.8} r={1} fill={c.reward.woodDepth} /><Rect x={11.4} y={11.2} width={1.2} height={1.8} rx={0.5} fill={c.reward.woodDepth} /><Path d="M3.6 5.4 5.6 4" stroke={W} strokeOpacity={0.7} strokeWidth={1.2} strokeLinecap="round" /></G> },
  face: { main: c.gamification.pro, accent: c.character.peach, draw: (m, a) => <G><Path d="M2.8 13.2a9.2 9.2 0 0 1 18.4 0v5.6a2.2 2.2 0 0 1-2.2 2.2H5a2.2 2.2 0 0 1-2.2-2.2Z" fill={m} /><Circle cx={12} cy={14} r={6.2} fill={a} /><Path d="M5.6 12.2C7 8.4 10 7 12.6 7.2c3 .2 5.3 2.2 5.9 5-2.7.2-5.6-.8-7.5-2.7-.9 1.4-2.8 2.5-5.4 2.7Z" fill={m} /><Circle cx={9.6} cy={13.8} r={1} fill={c.character.ink} /><Circle cx={14.4} cy={13.8} r={1} fill={c.character.ink} /><Path d="M9.6 16.2a2.6 2.6 0 0 0 4.8 0Z" fill={c.character.ink} /></G> },
  challenge: { main: c.gamification.challenge, accent: c.gamification.challengeDepth, draw: (m, a) => <G><Circle cx={12} cy={14.2} r={8.6} fill={c.gamification.challengeLight} /><Circle cx={12} cy={10.6} r={8.6} fill={m} /><Circle cx={12} cy={10.6} r={6.2} fill={a} /><Path d="M7.6 6.2a6.2 6.2 0 0 1 8.8 8.8Z" fill={W} fillOpacity={0.2} /></G> },

  // ── Emoji replacements (illustrations for options, feedback and docs) ──
  celebrate: { main: c.orange[600], accent: c.yellow[400], draw: (m, a) => <G><Path d="M2.5 21.5 7.2 8.6l8.2 8.2Z" fill={m} strokeLinejoin="round" /><Path d="M5.7 12.9l5.4 5.4M4.3 16.8l2.9 2.9" stroke={a} strokeWidth={1.8} strokeLinecap="round" /><Circle cx={17.2} cy={4.4} r={1.6} fill={c.blue[500]} /><Circle cx={20.6} cy={11.4} r={1.4} fill={c.pink[500]} /><Rect x={11.4} y={1.6} width={2.4} height={4.2} rx={1.2} fill={c.green[500]} transform="rotate(20 12.6 3.7)" /><Path d="M13.6 10.4c1.6-2.6 4.1-3.6 6.7-3.1" stroke={c.purple[500]} strokeWidth={2} strokeLinecap="round" fill="none" /></G> },
  smile: { main: c.yellow[500], accent: c.character.ink, draw: (m, a) => <G><Circle cx={12} cy={12} r={10} fill={m} /><Circle cx={8.6} cy={10} r={1.4} fill={a} /><Circle cx={15.4} cy={10} r={1.4} fill={a} /><Path d="M8.2 14.4a4.6 4.6 0 0 0 7.6 0" stroke={a} strokeWidth={1.8} strokeLinecap="round" fill="none" /></G> },
  grin: { main: c.yellow[500], accent: c.character.ink, draw: (m, a) => <G><Circle cx={12} cy={12} r={10} fill={m} /><Path d="M7.4 10.2c.4-1.2 2-1.2 2.4 0M14.2 10.2c.4-1.2 2-1.2 2.4 0" stroke={a} strokeWidth={1.6} strokeLinecap="round" fill="none" /><Path d="M6.8 13h10.4a5.2 5.2 0 0 1-10.4 0Z" fill={a} /><Path d="M8.6 16.2a5 5 0 0 0 6.8 0 3.6 2 0 0 0-6.8 0Z" fill={c.red[400]} /></G> },
  love: { main: c.yellow[500], accent: c.character.ink, draw: (m, a) => <G><Circle cx={12} cy={12} r={10} fill={m} /><Path d="M8.6 12s-2.6-1.5-2.6-3.3a1.4 1.4 0 0 1 2.6-.7 1.4 1.4 0 0 1 2.6.7c0 1.8-2.6 3.3-2.6 3.3ZM15.4 12s-2.6-1.5-2.6-3.3a1.4 1.4 0 0 1 2.6-.7 1.4 1.4 0 0 1 2.6.7c0 1.8-2.6 3.3-2.6 3.3Z" fill={c.feedback.incorrect} /><Path d="M8.2 15a4.6 4.6 0 0 0 7.6 0" stroke={a} strokeWidth={1.8} strokeLinecap="round" fill="none" /></G> },
  starEyes: { main: c.yellow[500], accent: c.character.ink, draw: (m, a) => <G><Circle cx={12} cy={12} r={10} fill={m} /><Path d="m8.4 6.6.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3ZM15.6 6.6l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3Z" fill={c.orange[600]} /><Path d="M7.4 14h9.2a4.6 4.6 0 0 1-9.2 0Z" fill={a} /></G> },
  suitcase: { main: c.orange[700], accent: c.orange[300], draw: (m, a) => <G><Path d="M9 6.5V4.8A1.8 1.8 0 0 1 10.8 3h2.4A1.8 1.8 0 0 1 15 4.8v1.7" stroke={c.neutral[600]} strokeWidth={2} fill="none" /><Rect x={2.5} y={6.5} width={19} height={14} rx={2.8} fill={m} /><Rect x={6.5} y={6.5} width={2.2} height={14} fill={a} /><Rect x={15.3} y={6.5} width={2.2} height={14} fill={a} /></G> },
  family: { main: c.orange[600], accent: c.purple[500], draw: (m, a) => <G><Circle cx={6.5} cy={6} r={3} fill={c.character.peach} /><Path d="M1.5 20.5v-5a5 5 0 0 1 10 0v5Z" fill={m} /><Circle cx={17.5} cy={6} r={3} fill={c.character.peach} /><Path d="M12.5 20.5v-5a5 5 0 0 1 10 0v5Z" fill={a} /><Circle cx={12} cy={12.4} r={2.4} fill={c.character.peach} /><Path d="M8.5 21.5v-2.8a3.5 3.5 0 0 1 7 0v2.8Z" fill={c.green[500]} /></G> },
  coffee: { main: c.purple[500], accent: c.reward.wood, draw: (m, a) => <G><Path d="M8 2.5c-1 1.2 1 2.2 0 3.5M12 2.5c-1 1.2 1 2.2 0 3.5" stroke={c.neutral[400]} strokeWidth={1.6} strokeLinecap="round" fill="none" /><Path d="M3 8h15v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6Z" fill={m} /><Path d="M18 9.5h1a2.5 2.5 0 0 1 0 5h-1.4" stroke={m} strokeWidth={2.2} fill="none" /><Ellipse cx={10.5} cy={8} rx={7.5} ry={1.4} fill={a} /><Rect x={2} y={20.5} width={17} height={2} rx={1} fill={c.neutral[400]} /></G> },
  tea: { main: c.green[500], accent: c.green[700], draw: (m, a) => <G><Path d="M3 9h15v4.5a7.5 7.5 0 0 1-15 0Z" fill={m} /><Path d="M18 10.5h1.2a2.5 2.5 0 0 1 0 5H17" stroke={m} strokeWidth={2.2} fill="none" /><Path d="M12 9V5.5" stroke={c.neutral[500]} strokeWidth={1.2} /><Rect x={10.6} y={2.5} width={2.8} height={3.4} rx={0.6} fill={c.yellow[500]} /><Path d="M8 13.5c2-2.6 4.4-2.6 5.4-2.2-.4 2.2-3 3.6-5.4 2.2Z" fill={a} /></G> },
  moon: { main: c.yellow[500], accent: c.amber[600], draw: (m, a) => <G><Path d="M15.5 3.2A9.5 9.5 0 1 0 20.8 15 7.6 7.6 0 0 1 15.5 3.2Z" fill={m} /><Circle cx={9} cy={14} r={1.3} fill={a} /><Circle cx={12.5} cy={18} r={0.9} fill={a} /><Path d="m19 4 .6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4L17 6l1.4-.6Z" fill={m} /></G> },
  bus: { main: c.yellow[500], accent: c.blue[200], draw: (m, a) => <G><Rect x={3} y={2.5} width={18} height={16.5} rx={3.2} fill={m} /><Rect x={5} y={5} width={14} height={6} rx={1.4} fill={a} /><Circle cx={7.2} cy={15} r={1.4} fill={W} /><Circle cx={16.8} cy={15} r={1.4} fill={W} /><Rect x={5} y={18.5} width={3.4} height={3} rx={1.2} fill={c.character.ink} /><Rect x={15.6} y={18.5} width={3.4} height={3} rx={1.2} fill={c.character.ink} /></G> },
  train: { main: c.red[500], accent: c.blue[200], draw: (m, a) => <G><Rect x={4} y={2} width={16} height={16.5} rx={4} fill={m} /><Rect x={6.2} y={5} width={11.6} height={5.6} rx={1.4} fill={a} /><Circle cx={8.4} cy={14.4} r={1.4} fill={W} /><Circle cx={15.6} cy={14.4} r={1.4} fill={W} /><Path d="m7.5 18.5-3 3.5M16.5 18.5l3 3.5" stroke={c.neutral[600]} strokeWidth={2} strokeLinecap="round" /></G> },
  plane: { main: c.blue[500], accent: c.blue[700], draw: (m, a) => <G transform="rotate(-45 12 12)"><Path d="M12 1.5c1.2 0 2 1.2 2 2.6v5.4l8 4.6v2.4l-8-2.4v4.6l2.6 2v1.8L12 21l-4.6 1.5v-1.8l2.6-2v-4.6l-8 2.4v-2.4l8-4.6V4.1c0-1.4.8-2.6 2-2.6Z" fill={m} /><Path d="M14 9.5l8 4.6v2.4l-8-2.4Z" fill={a} /></G> },
  woman: { main: c.purple[500], accent: c.orange[800], draw: (m, a) => <G><Path d="M5.5 12.5V9a6.5 6.5 0 0 1 13 0v3.5c0 2-1 3.5-1 3.5h-11s-1-1.5-1-3.5Z" fill={a} /><Circle cx={12} cy={9.5} r={4.4} fill={c.character.peach} /><Path d="M3.5 22a8.5 6.5 0 0 1 17 0Z" fill={m} /></G> },
  man: { main: c.blue[500], accent: c.character.ink, draw: (m, a) => <G><Circle cx={12} cy={9} r={4.6} fill={c.character.peach} /><Path d="M7.4 8.4a4.6 4.6 0 0 1 9.2 0c-1.6-.3-3.6-1.4-4.6-2.6-1 1.2-3 2.3-4.6 2.6Z" fill={a} /><Path d="M3.5 22a8.5 6.5 0 0 1 17 0Z" fill={m} /></G> },
  girl: { main: c.pink[500], accent: c.orange[800], draw: (m, a) => <G><Circle cx={5.4} cy={9.4} r={2.4} fill={a} /><Circle cx={18.6} cy={9.4} r={2.4} fill={a} /><Circle cx={12} cy={10} r={4.6} fill={c.character.peach} /><Path d="M7.4 9.4a4.6 4.6 0 0 1 9.2 0c-2.4 0-4-1-4.6-2.4-.6 1.4-2.2 2.4-4.6 2.4Z" fill={a} /><Path d="M5 22a7 6 0 0 1 14 0Z" fill={m} /></G> },
  notebook: { main: c.red[500], accent: c.red[700], draw: (m, a) => <G><Rect x={4} y={2.5} width={16} height={19} rx={2.4} fill={m} /><Rect x={4} y={2.5} width={3.6} height={19} rx={1.6} fill={a} /><Rect x={10} y={6} width={7} height={3} rx={1} fill={W} /></G> },
  bookOpen: { main: c.orange[600], accent: c.neutral[300], draw: (m, a) => <G><Path d="M1.5 6.5v13c3.8-.6 7.4-.2 10.5 1.6 3.1-1.8 6.7-2.2 10.5-1.6v-13Z" fill={m} /><Path d="M12 6.4C9.5 4.7 6.5 4.4 3.5 4.9v12.6c3-.4 6 0 8.5 1.6Z" fill={W} /><Path d="M12 6.4c2.5-1.7 5.5-2 8.5-1.5v12.6c-3-.4-6 0-8.5 1.6Z" fill={a} /><Path d="M6 8.5h3.5M6 11h3.5M14.5 8.5H18M14.5 11H18" stroke={c.neutral[400]} strokeWidth={1.2} strokeLinecap="round" /></G> },
  books: { main: c.blue[500], accent: c.green[500], draw: (m, a) => <G><Rect x={2.5} y={4} width={4.6} height={17} rx={1.2} fill={m} /><Rect x={8} y={2} width={4.6} height={19} rx={1.2} fill={c.red[500]} /><Rect x={14.1} y={4.6} width={4.6} height={16.6} rx={1.2} fill={a} transform="rotate(-14 16.4 12.9)" /><Path d="M3.5 8h2.6M9 6h2.6" stroke={W} strokeWidth={1.4} strokeLinecap="round" /><Rect x={1.5} y={20.5} width={21} height={2} rx={1} fill={c.neutral[500]} /></G> },
  letters: { main: c.orange[600], draw: (m) => <G><Rect x={2} y={3} width={20} height={18} rx={4} fill={m} /><Path d="M5.5 16.5 8.6 7.5h1L12.7 16.5M6.6 13.4h5.1" stroke={W} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" /><Path d="M15 8v8.5M15 13.6a2.2 2.2 0 1 0 0-.2" stroke={W} strokeWidth={2} strokeLinecap="round" fill="none" /></G> },
  gamepad: { main: c.purple[500], accent: c.purple[700], draw: (m, a) => <G><Path d="M7 6.5h10a5 5 0 0 1 4.9 6l-.8 4.3a2.6 2.6 0 0 1-4.5 1.2l-2.1-2.5H9.5l-2.1 2.5a2.6 2.6 0 0 1-4.5-1.2l-.8-4.3A5 5 0 0 1 7 6.5Z" fill={m} /><Path d="M7.5 9.5v4M5.5 11.5h4" stroke={W} strokeWidth={1.8} strokeLinecap="round" /><Circle cx={16} cy={10.4} r={1.2} fill={c.yellow[500]} /><Circle cx={18} cy={12.6} r={1.2} fill={c.green[500]} /><Rect x={10.5} y={8.6} width={3} height={1.4} rx={0.7} fill={a} /></G> },
  trafficLight: { main: c.character.ink, draw: (m) => <G><Rect x={7} y={1.5} width={10} height={21} rx={3.2} fill={m} /><Circle cx={12} cy={6.4} r={2.3} fill={c.feedback.incorrect} /><Circle cx={12} cy={12} r={2.3} fill={c.yellow[500]} /><Circle cx={12} cy={17.6} r={2.3} fill={c.feedback.correct} /></G> },
  puzzle: { main: c.green[500], accent: c.green[700], draw: (m, a) => <G><Path d="M4 7.5h4a2.8 2.8 0 1 1 5.6 0h4.4v4.4a2.8 2.8 0 1 1 0 5.6V21H4v-4.2a2.6 2.6 0 1 0 0-5.2Z" fill={m} /><Path d="M18 17.5V21h-4.2" stroke={a} strokeWidth={1.6} strokeLinecap="round" fill="none" /></G> },
  phone: { main: c.character.ink, accent: W, draw: (m, a) => <G><Rect x={5.5} y={1.5} width={13} height={21} rx={3} fill={m} /><Rect x={7.2} y={4.4} width={9.6} height={14} rx={1.2} fill={a} /><Rect x={10.2} y={2.6} width={3.6} height={1} rx={0.5} fill={c.neutral[500]} /><Circle cx={12} cy={20.4} r={0.9} fill={c.neutral[500]} /></G> },
  // ── Social sign-in: brand marks in their own colours (main/colour props are ignored for Google) ──
  google: { main: '#4285F4', draw: () => <G><Path d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.87h5.38a4.6 4.6 0 0 1-2 3.02v2.5h3.24c1.9-1.75 2.98-4.32 2.98-7.34Z" fill="#4285F4" /><Path d="M12 22c2.7 0 4.96-.9 6.62-2.43l-3.24-2.51c-.9.6-2.04.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.07v2.59A10 10 0 0 0 12 22Z" fill="#34A853" /><Path d="M6.41 13.9A6 6 0 0 1 6.1 12c0-.66.11-1.3.31-1.9V7.51H3.07A10 10 0 0 0 2 12c0 1.61.39 3.14 1.07 4.49l3.34-2.59Z" fill="#FBBC05" /><Path d="M12 5.98c1.47 0 2.79.5 3.82 1.5l2.87-2.87C16.96 2.99 14.7 2 12 2a10 10 0 0 0-8.93 5.51l3.34 2.59C7.2 7.74 9.4 5.98 12 5.98Z" fill="#EA4335" /></G> },
  apple: { main: c.character.ink, draw: () => <Path d="M16.4 12.6c0-2.5 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.1 2.5-1.8 3.1-.5 7.6 1.2 10.1.8 1.2 1.8 2.6 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.6-1-2.6-4ZM14 5.3c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4Z" fill={c.character.ink} /> },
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
