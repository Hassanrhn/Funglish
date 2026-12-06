import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { color, component, space, type UnitTheme } from '../theme';
import { Icon } from '../icons/Icon';
import { Text } from './Text';

const sh = component.sectionHeader;

export type SectionHeaderProps = {
  /** "بخش ۲، واحد ۱۰" */
  eyebrow: string;
  title: string;
  theme?: UnitTheme;
  onGuidebook?: () => void;
};

/** Unit banner at the top of the learning path, coloured by the unit theme. */
export const SectionHeader = memo(function SectionHeader({ eyebrow, title, theme = 'orange', onGuidebook }: SectionHeaderProps) {
  const t = color.unit[theme];
  return (
    <View style={[styles.box, { backgroundColor: t.base, borderBottomColor: t.depth }]} accessibilityRole="header">
      <View style={styles.text}>
        <Text variant="caption1" weight="bold" color={sh.text} style={styles.eyebrow}>{eyebrow}</Text>
        <Text variant="subheading" weight="bold" color={sh.text} numberOfLines={2}>{title}</Text>
      </View>
      {onGuidebook && (
        <Pressable onPress={onGuidebook} accessibilityRole="button" accessibilityLabel="راهنمای واحد"
          style={({ pressed }) => [styles.guide, { borderStartColor: t.depth }, pressed && { backgroundColor: t.depth }]}>
          <Icon name="guidebook" size={26} />
        </Pressable>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  box: { flexDirection: 'row', borderRadius: sh.radius, borderBottomWidth: sh.depth, overflow: 'hidden' },
  text: { flex: 1, padding: sh.padding, gap: space[2] },
  eyebrow: { opacity: 0.85 },
  guide: { width: 64, alignItems: 'center', justifyContent: 'center', borderStartWidth: 2 },
});
