import { memo } from 'react';
import { ActivityIndicator, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { component } from '../theme';
import { Icon, type IconName } from '../icons/Icon';
import { DepthPressable } from './DepthPressable';
import { Text } from './Text';

const b = component.button;

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonTone = 'default' | 'error' | 'warning' | 'success' | 'blue' | 'purple' | 'pink' | 'neutral';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonProps = {
  label: string;
  onPress?: () => void;
  /** primary = filled, secondary = white outlined, ghost = text only. */
  variant?: ButtonVariant;
  /** default = brand orange, error = red, warning = orange-amber, success = green;
   *  blue / purple / pink = lesson-subject colours, neutral = dark text (e.g. «انصراف»). */
  tone?: ButtonTone;
  size?: ButtonSize;
  /** Shows a spinner in place of the content (width is kept) and ignores presses. */
  loading?: boolean;
  /** Toggled-on / held-down look: brand colour, pressed onto its edge (every variant and tone). */
  active?: boolean;
  disabled?: boolean;
  /** Icons on the visual left / right, whatever the text direction. */
  iconLeft?: IconName;
  iconRight?: IconName;
  /** Icon-only square button (height × height); `label` stays as the spoken name. Uses iconLeft ?? iconRight. */
  iconOnly?: boolean;
  /** Stretch to the container width (default). */
  block?: boolean;
  /** Overrides the face/edge/text colours, e.g. a white button on a coloured tooltip. */
  tint?: { bg: string; edge: string; text: string };
  style?: StyleProp<ViewStyle>;
  accessibilityHint?: string;
};

export const Button = memo(function Button({
  label, onPress, variant = 'primary', tone = 'default', size = 'md', loading, active, disabled,
  iconLeft, iconRight, iconOnly, block = true, tint, style, accessibilityHint,
}: ButtonProps) {
  const s = b[size];
  const t = b[tone];
  const off = disabled && !tint;

  // Colours per variant; disabled wins, tint overrides everything.
  const look = tint ? { bg: tint.bg, edge: tint.edge, text: tint.text, border: undefined }
    : active && !disabled ? { bg: b.active.bg, edge: b.active.depth, text: b.active.text, border: undefined }
    : off ? { bg: variant === 'ghost' ? 'transparent' : b.disabled.bg, edge: variant === 'ghost' ? 'transparent' : b.disabled.depthColor, text: b.disabled.text, border: undefined }
    : variant === 'primary' ? { bg: t.solid, edge: t.depth, text: b.onSolid, border: undefined }
    : variant === 'secondary' ? { bg: b.secondary.bg, edge: b.secondary.depthColor, text: t.text, border: b.secondary.border }
    : { bg: 'transparent', edge: 'transparent', text: t.text, border: undefined };
  const depth = variant === 'ghost' && !(active && !off) ? 0 : b.depth;
  const pressed = active && !off;

  return (
    <DepthPressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: !!disabled, busy: !!loading, selected: !!active }}
      onPress={onPress}
      disabled={disabled || loading}
      color={look.bg}
      depthColor={look.edge}
      depth={depth}
      radius={b.radius}
      borderColor={look.border}
      borderWidth={look.border ? b.borderWidth : 0}
      forcePressed={pressed}
      style={[block && !iconOnly && styles.block, iconOnly && { width: s.height }, style]}
      faceStyle={[styles.face, { height: s.height - depth, paddingHorizontal: iconOnly ? 0 : s.paddingX }]}
    >
      <View style={[styles.row, { gap: s.gap }, loading && styles.hidden]}>
        {iconOnly ? <Icon name={(iconLeft ?? iconRight)!} size={s.iconSize + 4} color={look.text} muted={off} /> : <>
          {iconLeft && <Icon name={iconLeft} size={s.iconSize} color={look.text} muted={off} />}
          <Text style={s.typography} color={look.text} numberOfLines={1}>{label}</Text>
          {iconRight && <Icon name={iconRight} size={s.iconSize} color={look.text} muted={off} />}
        </>}
      </View>
      {loading && <ActivityIndicator style={StyleSheet.absoluteFill} color={look.text} size={size === 'sm' ? 'small' : 'small'} />}
    </DepthPressable>
  );
});

const styles = StyleSheet.create({
  block: { alignSelf: 'stretch' },
  face: { justifyContent: 'center', alignItems: 'center' },
  // Physical order: iconLeft stays on the left in RTL too.
  row: { flexDirection: 'row', alignItems: 'center', direction: 'ltr' },
  hidden: { opacity: 0 },
});
