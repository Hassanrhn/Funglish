import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { color, space } from '../theme';
import { Avatar } from './Avatar';
import { Text } from './Text';

export type FriendStreaksProps = {
  title?: string;
  friends: readonly { id: string; name: string; uri?: string }[];
  /** Total slots; the rest are empty "add" circles. */
  slots?: number;
  onAdd?: () => void;
  onFriendPress?: (id: string) => void;
};

/** Card listing friends you keep a streak with, plus empty slots to invite more. */
export const FriendStreaks = memo(function FriendStreaks({ title = 'رفقای پیاپی', friends, slots = 5, onAdd, onFriendPress }: FriendStreaksProps) {
  const empties = Math.max(0, slots - friends.length);
  return (
    <View style={styles.card}>
      <Text variant="subheading" weight="bold">{title}</Text>
      <View style={styles.row}>
        {friends.slice(0, slots).map((f) => (
          <Avatar key={f.id} name={f.name} uri={f.uri} badge={color.gamification.streak} onPress={onFriendPress && (() => onFriendPress(f.id))} />
        ))}
        {Array.from({ length: empties }, (_, i) => <Avatar key={`e${i}`} empty onPress={onAdd} />)}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: { gap: space[12], padding: space[16], borderRadius: 16, borderWidth: 2, borderColor: color.border.default, backgroundColor: color.bg.surface },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
});
