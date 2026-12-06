import { memo, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { color, component, space } from '../theme';
import { Icon, type IconName } from '../icons/Icon';
import { formatNumber } from '../utils/persian';
import { Text } from './Text';

const sc = component.statCard;

export type StatCardProps = { icon: IconName; value: string | number; label: string };

/** Profile statistic: icon + value + caption ("روز پیاپی", "کل امتیاز", "لیگ" …). Lay out two per row. */
export const StatCard = memo(function StatCard({ icon, value, label }: StatCardProps) {
  return (
    <View style={styles.card} accessible accessibilityLabel={`${label}: ${value}`}>
      <Icon name={icon} size={24} />
      <View style={styles.text}>
        <Text style={sc.value} numberOfLines={1}>{typeof value === 'number' ? formatNumber(value) : value}</Text>
        <Text variant="caption1" color={sc.label} numberOfLines={1}>{label}</Text>
      </View>
    </View>
  );
});

/** Two-column grid for StatCards. */
export const StatGrid = memo(function StatGrid({ children }: { children: ReactNode }) {
  return <View style={styles.grid}>{children}</View>;
});

const styles = StyleSheet.create({
  card: { flexBasis: '47%', flexGrow: 1, flexDirection: 'row', alignItems: 'flex-start', gap: space[8], padding: sc.padding, borderRadius: sc.radius, borderWidth: 2, borderColor: sc.border, backgroundColor: color.bg.surface },
  text: { flex: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space[12] },
});
