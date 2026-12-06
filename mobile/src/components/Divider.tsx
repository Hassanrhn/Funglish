import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { color, space } from '../theme';
import { Text } from './Text';

/** Horizontal rule, optionally with a centred label ("یا"). */
export const Divider = memo(function Divider({ label }: { label?: string }) {
  if (!label) return <View style={styles.line} />;
  return (
    <View style={styles.row}>
      <View style={[styles.line, styles.flex]} />
      <Text variant="caption1" color={color.text.tertiary}>{label}</Text>
      <View style={[styles.line, styles.flex]} />
    </View>
  );
});

const styles = StyleSheet.create({
  line: { height: 2, backgroundColor: color.border.default, borderRadius: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: space[12] },
  flex: { flex: 1 },
});
