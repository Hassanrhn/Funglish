import { memo } from 'react';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { color } from '../theme';

const r = color.reward;
const W = color.neutral[100];
const tiers = {
  bronze: { band: r.bronze, bandDark: r.bronzeDepth },
  silver: { band: r.silver, bandDark: r.silverDepth },
  gold: { band: r.gold, bandDark: r.goldDepth },
} as const;

export type ChestTier = keyof typeof tiers;
export type ChestProps = { tier?: ChestTier; open?: boolean; size?: number; accessibilityLabel?: string };

/**
 * Reward chest (quests, path milestones): square box with a metal frame in the tier colour,
 * wooden inside and a lock; open chests show the lid standing up. White outline keeps it readable on any background.
 */
export const Chest = memo(function Chest({ tier = 'gold', open = false, size = 40, accessibilityLabel }: ChestProps) {
  const t = tiers[tier];
  const box = open ? 17 : 7; // top of the box body
  const h = open ? 19 : 27;
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40" accessible={!!accessibilityLabel} accessibilityLabel={accessibilityLabel}>
      {open && (
        <G>
          <Rect x={4} y={1} width={32} height={17} rx={5} fill={W} />
          <Rect x={6} y={3} width={28} height={13} rx={3.5} fill={t.band} />
          <Rect x={9.5} y={5.5} width={21} height={8.5} rx={1.5} fill={r.woodDepth} />
        </G>
      )}
      <Rect x={3} y={box - 2} width={34} height={h + 4} rx={5} fill={W} />
      <Rect x={5} y={box} width={30} height={h} rx={4} fill={t.band} />
      <Rect x={5} y={box + h - 4} width={30} height={4} rx={2} fill={t.bandDark} />
      <Rect x={9} y={box + 3.5} width={22} height={h - 9} rx={2} fill={r.wood} />
      {!open && <Path d={`M9 ${box + 11}h22`} stroke={r.woodDepth} strokeWidth={1.4} />}
      <Rect x={16} y={box + (open ? 3 : 7)} width={8} height={open ? 7.5 : 9} rx={1.6} fill={t.band} />
      <Circle cx={20} cy={box + (open ? 5.8 : 10.6)} r={1.4} fill={t.bandDark} />
      <Rect x={19.3} y={box + (open ? 6.4 : 11.4)} width={1.4} height={2.2} rx={0.6} fill={t.bandDark} />
      <Path d={`M7.5 ${box + 2.5}l2.5-1.2`} stroke={W} strokeOpacity={0.7} strokeWidth={1.4} strokeLinecap="round" />
    </Svg>
  );
});
