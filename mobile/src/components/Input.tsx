import { memo, useState, type ComponentRef, type Ref } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import { color, component, space, typography } from '../theme';
import { Text } from './Text';

const ip = component.input;

export type InputProps = TextInputProps & {
  label?: string;
  /** Error message under the field; also turns the border red. */
  error?: string;
  /** English answer fields: left-to-right. */
  latin?: boolean;
  ref?: Ref<ComponentRef<typeof TextInput>>;
};

/** Text field. Persian by default; numbers typed are read back with toLatinDigits() before parsing. */
export const Input = memo(function Input({ label, error, latin, style, onFocus, onBlur, ref, ...rest }: InputProps) {
  const [focused, setFocused] = useState(false);
  const border = error ? ip.errorBorder : focused ? ip.borderFocus : ip.border;
  return (
    <View style={styles.wrap}>
      {label ? <Text variant="label" color={color.text.secondary}>{label}</Text> : null}
      <TextInput
        ref={ref}
        {...rest}
        accessibilityLabel={label ?? rest.accessibilityLabel}
        placeholderTextColor={ip.placeholder}
        onFocus={(e) => { setFocused(true); onFocus?.(e); }}
        onBlur={(e) => { setFocused(false); onBlur?.(e); }}
        style={[styles.field, { borderColor: border, writingDirection: latin ? 'ltr' : 'rtl', textAlign: latin ? 'left' : 'right' }, style]}
      />
      {error ? <Text variant="caption1" color={color.text.incorrect}>{error}</Text> : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: { gap: space[8] },
  field: { ...typography.body, height: ip.height, paddingHorizontal: ip.paddingX, borderRadius: ip.radius, borderWidth: ip.borderWidth, backgroundColor: ip.bg, color: ip.text },
});
