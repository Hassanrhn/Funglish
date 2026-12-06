import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { color } from '../theme';

const LABELS = ['تازه‌کار', 'مقدماتی', 'متوسط', 'خوب', 'پیشرفته'];

export type ProficiencyBarsProps = { level: 0 | 1 | 2 | 3 | 4; size?: number };

/** Signal-style level indicator (0–4), used when choosing a starting level. */
export const ProficiencyBars = memo(function ProficiencyBars({ level, size = 24 }: ProficiencyBarsProps) {
  const bar = size / 5;
  return (
    <View style={[styles.row, { height: size, gap: bar / 2 }]} accessible accessibilityLabel={`سطح: ${LABELS[level]}`}>
      {[1, 2, 3, 4].map((i) => (
        <View key={i} style={{ width: bar, height: (size * (i + 1)) / 5, borderRadius: bar / 2, backgroundColor: i <= level ? color.feedback.info : color.bg.muted }} />
      ))}
    </View>
  );
});

const styles = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'flex-end', direction: 'ltr' } });
