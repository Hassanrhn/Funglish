import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { component } from '../theme';
import { Icon } from '../icons/Icon';
import { formatNumber } from '../utils/persian';
import { Text } from './Text';

const tones = {
  streak: { icon: 'streak', color: component.statChip.streak, label: 'روز پیاپی' },
  xp: { icon: 'xp', color: component.statChip.xp, label: 'امتیاز' },
  heart: { icon: 'heart', color: component.statChip.heart, label: 'جان' },
  gem: { icon: 'gem', color: component.statChip.gem, label: 'الماس' },
} as const;

export type StatChipProps = {
  type: keyof typeof tones;
  value: number;
  /** Grey look, e.g. no streak today yet. */
  inactive?: boolean;
};

/** Icon + count for the top bar (streak, XP, hearts, gems). Numbers are formatted in Persian. */
export const StatChip = memo(function StatChip({ type, value, inactive }: StatChipProps) {
  const t = tones[type];
  return (
    <View style={styles.row} accessible accessibilityLabel={`${formatNumber(value)} ${t.label}`}>
      <Icon name={t.icon} size={22} muted={inactive} />
      <Text variant="number" color={inactive ? component.statChip.inactive : t.color}>{formatNumber(value)}</Text>
    </View>
  );
});

const styles = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center', gap: component.statChip.gap } });
