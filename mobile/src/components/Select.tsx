import { memo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { component } from '../theme';
import { Icon, type IconName } from '../icons/Icon';
import { Text } from './Text';

const ip = component.input;
const se = component.select;
const lr = component.listRow;

export type SelectOption<T> = { value: T; label: string };
export type SelectProps<T> = {
  options: SelectOption<T>[];
  value?: T;
  onChange?: (v: T) => void;
  placeholder: string;
  label?: string;
  icon?: IconName;
  error?: string;
  disabled?: boolean;
};

/** Dropdown: Input skin + chevron; open = orange border and a menu under the field. */
function SelectInner<T>({ options, value, onChange, placeholder, label, icon, error, disabled }: SelectProps<T>) {
  const [open, setOpen] = useState(false);
  const current = options.find((o) => o.value === value);
  const border = error ? ip.errorBorder : open ? ip.borderFocus : ip.border;
  const bg = disabled ? ip.disabledBg : error ? ip.errorBg : ip.bg;
  return (
    <View style={styles.wrap}>
      {label ? <Text variant="label" color={disabled ? ip.disabledText : ip.text}>{label}</Text> : null}
      <Pressable
        onPress={() => setOpen((v) => !v)}
        disabled={disabled}
        accessibilityRole="combobox"
        accessibilityLabel={label ?? placeholder}
        accessibilityState={{ expanded: open, disabled }}
        style={[styles.box, { borderColor: border, backgroundColor: bg }]}
      >
        {icon ? <Icon name={icon} size={22} /> : null}
        <Text variant="body" color={current ? (disabled ? ip.disabledText : ip.text) : ip.placeholder} style={styles.value} numberOfLines={1}>{current?.label ?? placeholder}</Text>
        <Icon name={open ? 'chevronUp' : 'chevronDown'} size={22} color={se.chevron} />
      </Pressable>
      {open ? (
        <View style={styles.menu} accessibilityRole="menu">
          {options.map((o) => {
            const sel = o.value === value;
            return (
              <Pressable key={String(o.value)} onPress={() => { onChange?.(o.value); setOpen(false); }} accessibilityRole="menuitem" accessibilityState={{ selected: sel }}
                style={[styles.item, sel && { backgroundColor: lr.selectedBg }]}>
                <Text variant="body" weight={sel ? 'bold' : undefined} color={sel ? lr.selectedText : ip.text}>{o.label}</Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}
      {error ? <Text variant="caption1" color={ip.errorText}>{error}</Text> : null}
    </View>
  );
}
export const Select = memo(SelectInner) as typeof SelectInner;

const styles = StyleSheet.create({
  wrap: { gap: ip.gap },
  box: { flexDirection: 'row', alignItems: 'center', gap: ip.gap, height: ip.height, paddingHorizontal: ip.paddingX, borderRadius: ip.radius, borderWidth: ip.borderWidth },
  value: { flex: 1 },
  menu: { padding: 4, backgroundColor: se.menuBg, borderWidth: ip.borderWidth, borderBottomWidth: ip.borderWidth + se.menuDepth, borderColor: se.menuBorder, borderRadius: se.menuRadius },
  item: { padding: 12, borderRadius: 8 },
});
