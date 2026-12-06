import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { component, space } from '../theme';
import { Icon } from '../icons/Icon';
import { formatFraction } from '../utils/persian';
import { ProgressBar } from './ProgressBar';
import { Text } from './Text';

const cc = component.challengeCard;

export type ChallengeCardProps = {
  /** "چالش آذر" */
  title: string;
  value: number;
  max: number;
  /** "۱۰ روز مانده" */
  timeLeft: string;
};

/** Monthly challenge banner: special colour, countdown and progress. */
export const ChallengeCard = memo(function ChallengeCard({ title, value, max, timeLeft }: ChallengeCardProps) {
  return (
    <View style={styles.card} accessible accessibilityLabel={`${title}، ${formatFraction(value, max)}، ${timeLeft}`}>
      <Icon name="target" size={48} color={cc.text} />
      <View style={styles.body}>
        <View style={styles.row}>
          <Text variant="subheading" weight="bold" color={cc.text} style={styles.flex}>{title}</Text>
          <Text variant="label" color={cc.text}>{formatFraction(value, max)}</Text>
        </View>
        <View style={styles.row}>
          <Icon name="timer" size={16} color={cc.text} />
          <Text variant="caption1" color={cc.text}>{timeLeft}</Text>
        </View>
        <ProgressBar value={value} max={max} fill={cc.border} height={12} />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: space[12], padding: space[16], borderRadius: component.questCard.radius, borderWidth: 2, borderColor: cc.border, backgroundColor: cc.bg },
  body: { flex: 1, gap: space[4] },
  row: { flexDirection: 'row', alignItems: 'center', gap: space[4] },
  flex: { flex: 1 },
});
