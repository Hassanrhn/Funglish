import { memo } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { component, space } from '../theme';
import { Icon, type IconName } from '../icons/Icon';
import { DepthPressable } from './DepthPressable';
import { Text } from './Text';

const b = component.button;
const variants = {
  primary: { bg: b.primary.bg, edge: b.primary.depthColor, text: b.primary.text, border: undefined },
  secondary: { bg: b.secondary.bg, edge: b.secondary.depthColor, text: b.secondary.text, border: b.secondary.border },
  accent: { bg: b.accent.bg, edge: b.accent.depthColor, text: b.accent.text, border: undefined },
  correct: { bg: b.correct.bg, edge: b.correct.depthColor, text: b.correct.text, border: undefined },
  incorrect: { bg: b.incorrect.bg, edge: b.incorrect.depthColor, text: b.incorrect.text, border: undefined },
  disabled: { bg: b.disabled.bg, edge: b.disabled.depthColor, text: b.disabled.text, border: undefined },
} as const;

export type ButtonVariant = keyof typeof variants | 'ghost';

export type ButtonProps = {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: 'md' | 'sm';
  icon?: IconName;
  disabled?: boolean;
  /** Stretch to the container width (default). */
  block?: boolean;
  /** Overrides the face/edge/text colours, e.g. a white button on a coloured tooltip. */
  tint?: { bg: string; edge: string; text: string };
  style?: StyleProp<ViewStyle>;
  accessibilityHint?: string;
};

export const Button = memo(function Button({ label, onPress, variant = 'primary', size = 'md', icon, disabled, block = true, tint, style, accessibilityHint }: ButtonProps) {
  const height = size === 'sm' ? b.heightSm : b.height;
  const content = (textColor: string) => (
    <View style={styles.row}>
      {icon && <Icon name={icon} size={20} color={textColor} muted={disabled && !tint} />}
      <Text style={b.typography} color={textColor} numberOfLines={1}>{label}</Text>
    </View>
  );
  const a11y = { accessibilityRole: 'button' as const, accessibilityLabel: label, accessibilityHint, accessibilityState: { disabled: !!disabled } };

  if (variant === 'ghost') {
    return (
      <DepthPressable {...a11y} onPress={onPress} disabled={disabled} color="transparent" depthColor="transparent" depth={0}
        style={[block && styles.block, style]} faceStyle={[styles.face, { height }]}>
        {content(disabled ? b.disabled.text : b.ghost.text)}
      </DepthPressable>
    );
  }
  const v = tint ? { ...tint, border: undefined } : variants[disabled ? 'disabled' : variant];
  return (
    <DepthPressable {...a11y} onPress={onPress} disabled={disabled}
      color={v.bg} depthColor={v.edge} depth={b.depth} radius={b.radius}
      borderColor={v.border} borderWidth={v.border ? 2 : 0}
      style={[block && styles.block, style]}
      faceStyle={[styles.face, { height: height - b.depth }]}>
      {content(v.text)}
    </DepthPressable>
  );
});

const styles = StyleSheet.create({
  block: { alignSelf: 'stretch' },
  face: { justifyContent: 'center', alignItems: 'center', paddingHorizontal: b.paddingX },
  row: { flexDirection: 'row', alignItems: 'center', gap: space[8] },
});
