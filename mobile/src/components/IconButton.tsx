import { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { component } from '../theme';
import { Icon, type IconName } from '../icons/Icon';

export type IconButtonProps = {
  icon: IconName;
  /** Required: icon-only controls need a spoken name. */
  label: string;
  onPress?: () => void;
  color?: string;
  size?: number;
  disabled?: boolean;
};

/** Round, borderless control for close / back / share / report. 40px target (44 with hitSlop). */
export const IconButton = memo(function IconButton({ icon, label, onPress, color, size = 24, disabled }: IconButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={4}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.base, pressed && styles.pressed, disabled && styles.disabled]}
    >
      <Icon name={icon} size={size} color={color ?? component.iconButton.icon} />
    </Pressable>
  );
});

const s = component.iconButton.size;
const styles = StyleSheet.create({
  base: { width: s, height: s, borderRadius: component.iconButton.radius, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.6, transform: [{ scale: 0.92 }] },
  disabled: { opacity: 0.4 },
});
