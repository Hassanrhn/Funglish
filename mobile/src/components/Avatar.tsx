import { memo } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { color, component } from '../theme';
import { Icon } from '../icons/Icon';
import { Text } from './Text';

const av = component.avatar;

export type AvatarProps = {
  name?: string;
  uri?: string;
  size?: number;
  /** Empty dashed "add a friend" slot. */
  empty?: boolean;
  onPress?: () => void;
  /** Small coloured badge at the bottom corner (e.g. streak friend). */
  badge?: string;
};

/** Profile picture, initial letter fallback, or an empty "add" slot. */
export const Avatar = memo(function Avatar({ name, uri, size = 48, empty, onPress, badge }: AvatarProps) {
  const box = { width: size, height: size, borderRadius: size / 2 };
  const inner = empty ? (
    <View style={[box, styles.empty]}><Icon name="plus" size={size * 0.45} color={av.emptyBorder} /></View>
  ) : uri ? (
    <Image source={{ uri }} style={[box, styles.ring]} accessibilityIgnoresInvertColors />
  ) : (
    <View style={[box, styles.ring, styles.initial]}>
      <Text weight="bold" color={color.text.brandStrong} style={{ fontSize: size * 0.42, lineHeight: size * 0.6 }}>{name?.trim()[0] ?? '؟'}</Text>
    </View>
  );
  return (
    <Pressable onPress={onPress} disabled={!onPress} accessibilityRole={onPress ? 'button' : 'image'} accessibilityLabel={empty ? 'افزودن دوست' : name}>
      {inner}
      {badge && !empty && <View style={[styles.badge, { backgroundColor: badge, width: size * 0.32, height: size * 0.32, borderRadius: size }]} />}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  ring: { borderWidth: 2, borderColor: av.border, backgroundColor: av.bg },
  initial: { alignItems: 'center', justifyContent: 'center' },
  empty: { borderWidth: 2, borderStyle: 'dashed', borderColor: av.emptyBorder, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', bottom: 0, end: 0, borderWidth: 2, borderColor: av.border },
});
