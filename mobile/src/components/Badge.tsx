import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { component } from '../theme';
import { Text } from './Text';

export type BadgeProps = { label: string; bg?: string; color?: string };

/** Small label ("جدید", "ویژه"). */
export const Badge = memo(function Badge({ label, bg = component.badge.bg, color = component.badge.text }: BadgeProps) {
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text variant="caption1" weight="bold" color={color}>{label}</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', paddingHorizontal: component.badge.paddingX, paddingVertical: 2, borderRadius: component.badge.radius },
});
