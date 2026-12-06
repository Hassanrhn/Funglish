import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { color, component, space } from '../theme';
import { Text } from './Text';

const dt = component.dayTracker;

export type DayState = 'done' | 'frozen' | 'empty';

/** One day: orange check (practised), blue ice (streak freeze used) or an empty dot. */
export const DayDot = memo(function DayDot({ state, size = dt.dot }: { state: DayState; size?: number }) {
  const bg = state === 'done' ? dt.done : state === 'frozen' ? dt.frozen : dt.empty;
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
      {state === 'done' && (
        <Svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24"><Path d="m5 12.5 4.5 4.5L19 7.5" stroke={color.text.onBrand} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" fill="none" /></Svg>
      )}
      {state === 'frozen' && (
        <Svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24"><Path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" stroke={color.text.onBrand} strokeWidth={2.6} strokeLinecap="round" /></Svg>
      )}
    </View>
  );
});

export type DayTrackerProps = {
  /** Usually the week starting on شنبه: [{ label: 'ش', state: 'done' }, …]. */
  days: readonly { label: string; state: DayState }[];
  /** Index of today: its label is highlighted. */
  today?: number;
};

export const DayTracker = memo(function DayTracker({ days, today }: DayTrackerProps) {
  return (
    <View style={styles.row}>
      {days.map((d, i) => (
        <View key={i} style={styles.day} accessible accessibilityLabel={`${d.label}: ${d.state === 'done' ? 'تمرین شد' : d.state === 'frozen' ? 'یخ‌زده' : 'بدون تمرین'}`}>
          <Text variant="caption1" weight="bold" color={i === today ? dt.todayText : color.text.tertiary}>{d.label}</Text>
          <DayDot state={d.state} />
        </View>
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  day: { alignItems: 'center', gap: space[4] },
});
