import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { color, component } from '../theme';
import { Icon } from '../icons/Icon';
import { toPersianDigits } from '../utils/persian';
import { IconButton } from './IconButton';
import { Text } from './Text';

const cl = component.calendar;
const WEEK = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];

export type StreakCalendarProps = {
  /** Month title, e.g. «آذر ۱۴۰۵». */
  title: string;
  /** Column of day 1 (0 = Saturday). */
  startWeekday: number;
  days: number;
  streakDays: number[];
  today?: number;
  onPrev?: () => void;
  onNext?: () => void;
};

/** Month grid (week starts Saturday). Streak days: amber with a flame; today: orange ring; future: faded. */
export const StreakCalendar = memo(function StreakCalendar({ title, startWeekday, days, streakDays, today, onPrev, onNext }: StreakCalendarProps) {
  const cells: (number | null)[] = [...Array(startWeekday).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  return (
    <View style={styles.box}>
      <View style={styles.head}>
        <IconButton icon="chevron" label="ماه قبل" onPress={onPrev} color={color.text.tertiary} size={20} />
        <Text style={cl.titleTypography}>{title}</Text>
        <View style={styles.flip}><IconButton icon="chevron" label="ماه بعد" onPress={onNext} color={color.text.tertiary} size={20} /></View>
      </View>
      <View style={styles.week}>
        {WEEK.map((w) => <Text key={w} variant="caption1" weight="bold" color={cl.weekday} align="center" style={styles.cell}>{w}</Text>)}
      </View>
      {Array.from({ length: cells.length / 7 }, (_, r) => (
        <View key={r} style={styles.week}>
          {cells.slice(r * 7, r * 7 + 7).map((d, i) => {
            if (d == null) return <View key={`b${i}`} style={styles.cell} />;
            const streak = streakDays.includes(d);
            const isToday = d === today;
            const future = today != null && d > today;
            return (
              <View key={d} accessibilityLabel={`روز ${toPersianDigits(d)}${streak ? '، زنجیره' : ''}`}
                style={[styles.cell, styles.day, { backgroundColor: streak ? cl.streakBg : future ? 'transparent' : cl.dayBg },
                  (streak || isToday) && { borderWidth: 2, borderColor: isToday ? cl.todayBorder : cl.streakBorder }]}>
                {streak ? <Icon name="streak" size={20} /> : <Text variant="bodySub" weight="bold" color={future ? cl.mutedText : isToday ? color.text.brand : cl.dayText}>{toPersianDigits(d)}</Text>}
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  box: { gap: 8, padding: 16, borderWidth: 2, borderColor: color.border.default, borderRadius: 16, backgroundColor: color.bg.surface },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  flip: { transform: [{ scaleX: -1 }] },
  week: { flexDirection: 'row', justifyContent: 'space-between' },
  cell: { width: cl.cellSize, height: cl.cellSize },
  day: { borderRadius: cl.cellSize / 2, alignItems: 'center', justifyContent: 'center' },
});
