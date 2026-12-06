import { memo } from 'react';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { color } from '../theme';

const r = color.reward;
const tiers = {
  bronze: { band: r.bronze, bandDark: r.bronzeDepth },
  silver: { band: r.silver, bandDark: r.silverDepth },
  gold: { band: r.gold, bandDark: r.goldDepth },
} as const;

export type ChestTier = keyof typeof tiers;
export type ChestProps = { tier?: ChestTier; open?: boolean; size?: number; accessibilityLabel?: string };

/** Reward chest (quests, path milestones). Original artwork: wooden box, metal bands by tier. */
export const Chest = memo(function Chest({ tier = 'gold', open = false, size = 40, accessibilityLabel }: ChestProps) {
  const t = tiers[tier];
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40" accessible={!!accessibilityLabel} accessibilityLabel={accessibilityLabel}>
      {open ? (
        <G>
          <Path d="M20 2v5M10 5l3 4M30 5l-3 4" stroke={r.gold} strokeWidth={2.4} strokeLinecap="round" />
          <Path d="M6 13 9 6h22l3 7Z" fill={r.woodDepth} />
          <Path d="M6 13 9 6h4l-2 7Z" fill={t.band} />
          <Path d="M34 13 31 6h-4l2 7Z" fill={t.band} />
          <Rect x={8} y={12} width={24} height={4} fill={r.gold} opacity={0.9} />
        </G>
      ) : (
        <G>
          <Path d="M5 17v-3a8 8 0 0 1 8-8h14a8 8 0 0 1 8 8v3Z" fill={r.wood} />
          <Path d="M5 17v-3a8 8 0 0 1 4-7v10ZM35 17v-3a8 8 0 0 0-4-7v10Z" fill={t.band} />
        </G>
      )}
      <Rect x={5} y={16} width={30} height={19} rx={3} fill={r.wood} />
      <Rect x={5} y={30} width={30} height={5} rx={2} fill={r.woodDepth} />
      <Rect x={5} y={16} width={4} height={19} fill={t.band} />
      <Rect x={31} y={16} width={4} height={19} fill={t.band} />
      <Rect x={15.5} y={14} width={9} height={11} rx={2} fill={t.band} />
      <Circle cx={20} cy={19.5} r={2} fill={t.bandDark} />
    </Svg>
  );
});
