import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { component } from '../theme';
import { Text } from './Text';

const h = component.screenHeader;

export type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  /** Adds the 16px screen margin; turn off inside a container that already has it. */
  inset?: boolean;
};

/** Page or question heading ("این جمله را ترجمه کن"). Exposed as a header for screen readers. */
export const ScreenHeader = memo(function ScreenHeader({ title, subtitle, inset = true }: ScreenHeaderProps) {
  return (
    <View style={[styles.wrap, inset && styles.inset]}>
      <Text style={h.typography} color={h.text} accessibilityRole="header">{title}</Text>
      {subtitle ? <Text style={h.subtitleTypography} color={h.subtitleText}>{subtitle}</Text> : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: { gap: h.gap, alignSelf: 'stretch' },
  inset: { paddingHorizontal: h.inset },
});
