import { memo, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { color, component, space } from '../theme';
import { Icon } from '../icons/Icon';
import { CourseFlag, type CourseKind } from './CourseFlag';
import { DepthPressable } from './DepthPressable';
import { Text } from './Text';

const ct = component.courseTile;

export type CourseTileProps = {
  /** Omit for the "add course" tile. */
  kind?: CourseKind;
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

/** Course picker tile: flag + name. Selected = brand outline; no kind = dashed "add course". */
export const CourseTile = memo(function CourseTile({ kind, label, selected, onPress }: CourseTileProps) {
  return (
    <View style={styles.wrap}>
      <DepthPressable
        onPress={onPress}
        accessibilityRole={kind ? 'radio' : 'button'}
        accessibilityState={kind ? { checked: !!selected } : undefined}
        accessibilityLabel={label}
        color={selected ? ct.selectedBg : color.bg.surface}
        depthColor={selected ? ct.selectedBorder : color.border.default}
        borderColor={selected ? ct.selectedBorder : color.border.default}
        borderWidth={2}
        radius={ct.radius}
        depth={3}
        faceStyle={styles.face}
      >
        {kind ? <CourseFlag kind={kind} width={44} /> : <Icon name="plus" size={28} />}
      </DepthPressable>
      <Text variant="label" color={kind ? color.text.secondary : color.text.tertiary} align="center" numberOfLines={1}>{label}</Text>
    </View>
  );
});

/** Horizontal row of course tiles (the "Flag Selection" strip). */
export const CourseRow = memo(function CourseRow({ children }: { children: ReactNode }) {
  return <View style={styles.row}>{children}</View>;
});

const styles = StyleSheet.create({
  wrap: { width: ct.size, gap: space[4] },
  face: { height: ct.size - 3, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', gap: space[16] },
});
