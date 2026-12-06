import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { color, component } from '../theme';
import { Icon } from '../icons/Icon';
import { Text } from './Text';

const cb = component.checkbox;

export type CheckboxProps = {
  checked: boolean;
  onChange?: (v: boolean) => void;
  label?: string;
  error?: boolean;
  disabled?: boolean;
};

/** Square checkbox (8px corners). Checked = brand orange with a white tick on a depth edge. */
export const Checkbox = memo(function Checkbox({ checked, onChange, label, error, disabled }: CheckboxProps) {
  const bg = disabled ? cb.disabledBg : checked ? cb.checkedBg : cb.bg;
  const border = disabled ? cb.disabledBg : checked ? cb.checkedBg : error ? cb.errorBorder : cb.border;
  return (
    <Pressable
      onPress={() => onChange?.(!checked)}
      disabled={disabled}
      hitSlop={6}
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked, disabled }}
      style={styles.row}
    >
      <View style={[styles.box, { backgroundColor: bg, borderColor: border, borderBottomWidth: checked && !disabled ? cb.borderWidth + 2 : cb.borderWidth },
        checked && !disabled && { borderBottomColor: cb.checkedDepth }]}>
        {checked ? <Icon name="tick" size={16} color={color.text.onBrand} /> : null}
      </View>
      {label ? <Text style={cb.labelTypography} color={disabled ? color.text.disabled : color.text.primary}>{label}</Text> : null}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  box: { width: cb.size, height: cb.size, borderRadius: cb.radius, borderWidth: cb.borderWidth, alignItems: 'center', justifyContent: 'center' },
});
