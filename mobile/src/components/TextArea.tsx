import { memo, useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import { component } from '../theme';
import { Icon, type IconName } from '../icons/Icon';
import { toPersianDigits } from '../utils/persian';
import { Text } from './Text';

const ip = component.input;
const ta = component.textarea;

export type TextAreaProps = Omit<TextInputProps, 'editable' | 'multiline'> & {
  label?: string;
  error?: string;
  helper?: string;
  disabled?: boolean;
  icon?: IconName;
  /** Shows «n / maxLength» under the text. */
  showCount?: boolean;
  focused?: boolean;
};

/** Multi-line input: the Input skin and states, from 120 high, with an optional counter. */
export const TextArea = memo(function TextArea({ label, error, helper, disabled, icon, showCount, focused: force, value, maxLength, style, onFocus, onBlur, ...rest }: TextAreaProps) {
  const [hasFocus, setFocus] = useState(false);
  const focused = (force || hasFocus) && !disabled;
  const border = error ? ip.errorBorder : focused ? ip.borderFocus : ip.border;
  const bg = disabled ? ip.disabledBg : error ? ip.errorBg : ip.bg;
  return (
    <View style={styles.wrap}>
      {label ? <Text variant="label" color={disabled ? ip.disabledText : ip.text}>{label}</Text> : null}
      <View style={[styles.box, { borderColor: border, backgroundColor: bg }]}>
        <View style={styles.row}>
          {icon ? <Icon name={icon} size={22} color={ip.placeholder} /> : null}
          <TextInput
            {...rest}
            multiline
            value={value}
            maxLength={maxLength}
            editable={!disabled}
            textAlignVertical="top"
            accessibilityLabel={label ?? rest.accessibilityLabel ?? rest.placeholder}
            placeholderTextColor={ip.placeholder}
            onFocus={(e) => { setFocus(true); onFocus?.(e); }}
            onBlur={(e) => { setFocus(false); onBlur?.(e); }}
            style={[styles.field, { color: disabled ? ip.disabledText : ip.text }, style]}
          />
        </View>
        {showCount && maxLength ? <Text variant="caption2" color={ta.counter} style={styles.count}>{toPersianDigits(`${value?.length ?? 0} / ${maxLength}`)}</Text> : null}
      </View>
      {error ? <Text variant="caption1" color={ip.errorText} accessibilityLiveRegion="polite">{error}</Text>
        : helper ? <Text variant="caption1" color={ta.helper}>{helper}</Text> : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: { gap: ip.gap },
  box: { minHeight: ta.minHeight, paddingHorizontal: ip.paddingX, paddingVertical: ta.paddingY, borderRadius: ip.radius, borderWidth: ip.borderWidth },
  row: { flex: 1, flexDirection: 'row', gap: ip.gap },
  field: { ...ip.typography, flex: 1, padding: 0, writingDirection: 'rtl', textAlign: 'right' },
  count: { alignSelf: 'flex-end', direction: 'ltr' },
});
