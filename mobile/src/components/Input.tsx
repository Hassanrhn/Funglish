import { memo, useState, type ComponentRef, type Ref } from 'react';
import { Pressable, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import { component } from '../theme';
import { Icon, type IconName } from '../icons/Icon';
import { Text } from './Text';

const ip = component.input;

export type InputProps = Omit<TextInputProps, 'editable'> & {
  label?: string;
  /** Error message under the field; also turns the field red. */
  error?: string;
  disabled?: boolean;
  /** Text button inside the field on the end side, e.g. «فراموش کردی؟» on a password field. */
  actionLabel?: string;
  onAction?: () => void;
  /** Holds the focus look (for docs); real focus is tracked automatically. */
  focused?: boolean;
  /** English answer fields: left-to-right. */
  latin?: boolean;
  /** Country / area code before the number, split by a vertical line, e.g. "+98". Makes the field left-to-right. */
  prefix?: string;
  /** Leading icon on the start side, e.g. 'mail'. */
  icon?: IconName;
  /** Password field with an eye button that shows / hides the text (use with secureTextEntry). */
  revealable?: boolean;
  /** Neutral help text under the field (hidden while there is an error). */
  helper?: string;
  ref?: Ref<ComponentRef<typeof TextInput>>;
};

/**
 * Text field in the Duolingo style: soft grey fill, 2px border, 12px corners.
 * States: default · focus (brand-orange border) · filled · with action · error (+ message) · disabled.
 * Numbers typed are read back with toLatinDigits() before parsing.
 */
export const Input = memo(function Input({
  label, error, disabled, actionLabel, onAction, focused: forceFocus, latin: latinProp, prefix, icon, revealable, helper, secureTextEntry, style, onFocus, onBlur, ref, ...rest
}: InputProps) {
  const [hasFocus, setFocus] = useState(false);
  const [shown, setShown] = useState(false);
  const latin = latinProp || !!prefix;
  const focused = (forceFocus || hasFocus) && !disabled;
  const border = error ? ip.errorBorder : focused ? ip.borderFocus : ip.border;
  const bg = disabled ? ip.disabledBg : error ? ip.errorBg : ip.bg;
  return (
    <View style={styles.wrap}>
      {label ? <Text variant="label" color={ip.text}>{label}</Text> : null}
      <View style={[styles.box, prefix ? styles.ltr : null, { borderColor: border, backgroundColor: bg }]}>
        {prefix ? (
          <View style={[styles.prefix, { borderEndColor: ip.prefixDivider }]}>
            <Text variant="body" weight="bold" color={disabled ? ip.disabledText : ip.prefixText} latin>{prefix}</Text>
          </View>
        ) : null}
        {icon ? <Icon name={icon} size={22} color={disabled ? ip.disabledText : ip.placeholder} /> : null}
        <TextInput
          ref={ref}
          {...rest}
          secureTextEntry={secureTextEntry && !shown}
          editable={!disabled}
          accessibilityLabel={label ?? rest.accessibilityLabel ?? rest.placeholder}
          accessibilityState={{ disabled: !!disabled }}
          aria-invalid={!!error}
          placeholderTextColor={ip.placeholder}
          onFocus={(e) => { setFocus(true); onFocus?.(e); }}
          onBlur={(e) => { setFocus(false); onBlur?.(e); }}
          style={[styles.field, { color: disabled ? ip.disabledText : ip.text, writingDirection: latin ? 'ltr' : 'rtl', textAlign: latin ? 'left' : 'right' }, style]}
        />
        {revealable ? (
          <Pressable onPress={() => setShown((v) => !v)} disabled={disabled} accessibilityRole="button" accessibilityLabel={shown ? 'پنهان کردن رمز' : 'نمایش رمز'} hitSlop={8}>
            <Icon name={shown ? 'eye' : 'eyeOff'} size={22} color={ip.placeholder} />
          </Pressable>
        ) : null}
        {actionLabel ? (
          <Pressable onPress={onAction} disabled={disabled} accessibilityRole="button" accessibilityLabel={actionLabel} hitSlop={8}>
            <Text style={ip.actionTypography} color={ip.actionText}>{actionLabel}</Text>
          </Pressable>
        ) : null}
      </View>
      {error ? <Text variant="caption1" color={ip.errorText} accessibilityLiveRegion="polite">{error}</Text> : helper ? <Text variant="caption1" color={component.textarea.helper}>{helper}</Text> : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: { gap: ip.gap },
  box: { flexDirection: 'row', alignItems: 'center', gap: ip.gap, height: ip.height, paddingHorizontal: ip.paddingX, borderRadius: ip.radius, borderWidth: ip.borderWidth },
  ltr: { direction: 'ltr' },
  prefix: { height: '60%', justifyContent: 'center', paddingEnd: ip.gap + 4, borderEndWidth: ip.borderWidth },
  field: { ...ip.typography, flex: 1, height: '100%', paddingVertical: 0 },
});
