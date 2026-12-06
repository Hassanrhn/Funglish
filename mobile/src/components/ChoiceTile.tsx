import { Children, memo, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { component, space } from '../theme';
import { DepthPressable } from './DepthPressable';
import { Text } from './Text';

const t = component.choiceTile;

export type ChoiceTileProps = {
  label: string;
  /** Illustration, character or large icon shown above the label (fits in mediaSize). */
  media?: ReactNode;
  selected?: boolean;
  onPress?: () => void;
  /** Multi-select questions use checkboxes; single-select (default) uses radios. */
  multiple?: boolean;
  disabled?: boolean;
};

/** Picture tile for onboarding and survey questions ("why are you learning?"). */
export const ChoiceTile = memo(function ChoiceTile({ label, media, selected, onPress, multiple, disabled }: ChoiceTileProps) {
  const border = selected ? t.selectedBorder : t.border;
  return (
    <DepthPressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole={multiple ? 'checkbox' : 'radio'}
      accessibilityState={{ checked: !!selected, disabled }}
      accessibilityLabel={label}
      color={selected ? t.selectedBg : t.bg}
      depthColor={border}
      depth={t.depth}
      radius={t.radius}
      borderColor={border}
      borderWidth={t.borderWidth}
      style={styles.flex}
      faceStyle={styles.face}
    >
      {media ? <View style={styles.media}>{media}</View> : null}
      <Text style={t.typography} color={selected ? t.selectedText : t.text} numberOfLines={2} align="center">{label}</Text>
    </DepthPressable>
  );
});

/**
 * Lays tiles out in equal columns (2 on phones). A short last row keeps tile widths
 * by padding with empty cells, so tiles never stretch.
 */
export const ChoiceGrid = memo(function ChoiceGrid({ children, columns = 2 }: { children: ReactNode; columns?: number }) {
  const items = Children.toArray(children);
  const rows: ReactNode[][] = [];
  for (let i = 0; i < items.length; i += columns) rows.push(items.slice(i, i + columns));
  return (
    <View style={styles.grid} accessibilityRole="radiogroup">
      {rows.map((row, r) => (
        <View key={r} style={styles.row}>
          {row}
          {Array.from({ length: columns - row.length }, (_, k) => <View key={`pad${k}`} style={styles.flex} />)}
        </View>
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  flex: { flex: 1 },
  face: { minHeight: t.minHeight - t.depth, padding: t.padding, gap: t.gap, alignItems: 'center', justifyContent: 'center' },
  media: { width: t.mediaSize, height: t.mediaSize, alignItems: 'center', justifyContent: 'center' },
  grid: { gap: space[12] },
  row: { flexDirection: 'row', gap: space[12] },
});
