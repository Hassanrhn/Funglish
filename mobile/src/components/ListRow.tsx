import { memo, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { component } from '../theme';
import { Icon, type IconName } from '../icons/Icon';
import { Text } from './Text';

const lr = component.listRow;

export type ListRowProps = {
  title: string;
  description?: string;
  /** Leading icon from the icon set. */
  icon?: IconName;
  /** Leading custom node (flag, avatar). */
  leading?: ReactNode;
  /** Small grey value before the end, e.g. «۱۰ دقیقه». */
  value?: string;
  /** chevron (default when onPress) · check · delete · none · any node (e.g. a <Switch>). */
  end?: 'chevron' | 'check' | 'delete' | 'none' | ReactNode;
  selected?: boolean;
  danger?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  onDelete?: () => void;
};

/** Settings / navigation row. Min 56 high; the whole row is the touch target. */
export const ListRow = memo(function ListRow({
  title, description, icon, leading, value, end, selected, danger, disabled, onPress, onDelete,
}: ListRowProps) {
  const e = end ?? (onPress ? 'chevron' : 'none');
  const text = disabled ? component.input.disabledText : danger ? lr.danger : selected ? lr.selectedText : lr.title;
  const border = selected ? lr.selectedBorder : lr.border;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || !onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityState={{ selected, disabled }}
      style={({ pressed }) => [styles.row, { backgroundColor: selected ? lr.selectedBg : lr.bg, borderColor: border, borderBottomWidth: pressed ? lr.borderWidth : lr.borderWidth + lr.depth },
        pressed && { transform: [{ translateY: lr.depth }] }]}
    >
      {icon ? <Icon name={icon} size={28} /> : leading}
      <View style={styles.body}>
        <Text style={lr.titleTypography} weight="bold" color={text}>{title}</Text>
        {description ? <Text style={lr.descriptionTypography} color={lr.description}>{description}</Text> : null}
      </View>
      {value ? <Text variant="bodySub" color={selected ? text : lr.value}>{value}</Text> : null}
      {e === 'chevron' ? <Icon name="chevron" size={24} color={lr.chevron} />
        : e === 'check' ? <Icon name="tick" size={22} color={lr.check} />
        : e === 'delete' ? <Pressable onPress={onDelete} hitSlop={8} accessibilityRole="button" accessibilityLabel={`حذف ${title}`}><Icon name="trash" size={22} /></Pressable>
        : e === 'none' ? null : e}
    </Pressable>
  );
});

export const ListGroup = memo(function ListGroup({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <View style={styles.group}>
      {title ? <Text style={lr.groupTitleTypography} color={lr.groupTitle}>{title}</Text> : null}
      {children}
    </View>
  );
});

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: lr.gap, minHeight: lr.minHeight, paddingHorizontal: lr.paddingX, paddingVertical: lr.paddingY, borderRadius: lr.radius, borderWidth: lr.borderWidth },
  body: { flex: 1, gap: 2 },
  group: { gap: lr.groupGap },
});
