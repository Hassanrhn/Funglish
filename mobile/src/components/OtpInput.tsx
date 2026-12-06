import { memo, useRef, useState, type ComponentRef } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { component } from '../theme';
import { toLatinDigits } from '../utils/persian';
import { Text } from './Text';

const ip = component.input;

export type OtpInputProps = {
  /** Number of digits (Iranian SMS codes are usually 5 or 6). */
  length?: number;
  value: string;
  /** Always receives Latin digits, whatever keyboard was used. */
  onChange: (code: string) => void;
  /** Called once all cells are filled. */
  onComplete?: (code: string) => void;
  error?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  /** Shown in each empty cell. */
  placeholder?: string;
  accessibilityLabel?: string;
};

/**
 * One-time code: a row of square cells, always left-to-right. A single hidden TextInput takes the typing
 * (so SMS autofill and paste work); the cells only display it. States: empty · focus (current cell) · filled · error · disabled.
 */
export const OtpInput = memo(function OtpInput({
  length = 6, value, onChange, onComplete, error, disabled, autoFocus, placeholder = '–', accessibilityLabel = 'رمز یک بار مصرف',
}: OtpInputProps) {
  const ref = useRef<ComponentRef<typeof TextInput>>(null);
  const [focus, setFocus] = useState(false);
  const digits = value.split('');
  const change = (t: string) => {
    const code = toLatinDigits(t).replace(/\D/g, '').slice(0, length);
    onChange(code);
    if (code.length === length) onComplete?.(code);
  };
  return (
    <View style={styles.wrap}>
      <Pressable onPress={() => ref.current?.focus()} disabled={disabled} style={styles.row} accessible={false}>
        {Array.from({ length }, (_, i) => {
          const current = focus && !disabled && i === Math.min(value.length, length - 1);
          const border = error ? ip.errorBorder : current ? ip.borderFocus : ip.border;
          const bg = disabled ? ip.disabledBg : error ? ip.errorBg : ip.bg;
          return (
            <View key={i} style={[styles.cell, { borderColor: border, backgroundColor: bg }]}>
              <Text style={ip.otpTypography} color={digits[i] ? (disabled ? ip.disabledText : ip.text) : ip.placeholder}>{digits[i] ?? placeholder}</Text>
            </View>
          );
        })}
      </Pressable>
      <TextInput
        ref={ref}
        value={value}
        onChangeText={change}
        editable={!disabled}
        autoFocus={autoFocus}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="sms-otp"
        maxLength={length}
        caretHidden
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        accessibilityLabel={accessibilityLabel}
        aria-invalid={!!error}
        style={styles.hidden}
      />
      {error ? <Text variant="caption1" color={ip.errorText} align="center" accessibilityLiveRegion="polite">{error}</Text> : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: { gap: ip.gap },
  row: { flexDirection: 'row', justifyContent: 'center', gap: ip.otpGap, direction: 'ltr' },
  cell: { width: ip.otpCellSize, height: ip.otpCellSize, borderRadius: ip.radius, borderWidth: ip.borderWidth, alignItems: 'center', justifyContent: 'center' },
  hidden: { position: 'absolute', width: 1, height: 1, opacity: 0 },
});
