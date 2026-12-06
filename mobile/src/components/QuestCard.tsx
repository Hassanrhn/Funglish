import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { color, component, space } from '../theme';
import { Icon, type IconName } from '../icons/Icon';
import { Chest, type ChestTier } from './Chest';
import { ProgressBar } from './ProgressBar';
import { Text } from './Text';

const q = component.questCard;

export type QuestPlacement = 'solo' | 'top' | 'middle' | 'bottom';

export type QuestCardProps = {
  icon: IconName;
  title: string;
  value: number;
  max: number;
  reward?: ChestTier;
  /** In a grouped list, cards share borders and only the outer corners are rounded. */
  placement?: QuestPlacement;
};

/** Daily quest: icon, goal, progress and the chest you get. Turns blue when complete. */
export const QuestCard = memo(function QuestCard({ icon, title, value, max, reward = 'gold', placement = 'solo' }: QuestCardProps) {
  const done = value >= max;
  const top = placement === 'solo' || placement === 'top';
  const bottom = placement === 'solo' || placement === 'bottom';
  return (
    <View
      accessible
      accessibilityLabel={`${title}، ${done ? 'انجام شد' : `${value} از ${max}`}`}
      style={[styles.card, {
        backgroundColor: done ? q.doneBg : q.bg,
        borderColor: done ? q.doneBorder : q.border,
        borderTopLeftRadius: top ? q.radius : 0, borderTopRightRadius: top ? q.radius : 0,
        borderBottomLeftRadius: bottom ? q.radius : 0, borderBottomRightRadius: bottom ? q.radius : 0,
        borderTopWidth: top ? 2 : 0,
      }]}
    >
      <Icon name={icon} size={36} />
      <View style={styles.body}>
        <Text variant="subheading" weight="bold" color={done ? q.doneTitle : q.title} numberOfLines={2}>{title}</Text>
        <View style={styles.progressRow}>
          <ProgressBar value={Math.min(value, max)} max={max} showLabel fill={color.gamification.xp} style={styles.flex} />
          <Chest tier={reward} open={done} size={36} />
        </View>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: q.gap, padding: q.padding, borderWidth: 2 },
  body: { flex: 1, gap: space[8] },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: space[8] },
  flex: { flex: 1 },
});
