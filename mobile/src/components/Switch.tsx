import { memo, useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet } from 'react-native';
import { component } from '../theme';

const sw = component.switch;
const travel = sw.trackWidth - sw.thumbSize - sw.thumbInset * 2;

export type SwitchProps = {
  value: boolean;
  onValueChange?: (v: boolean) => void;
  disabled?: boolean;
  accessibilityLabel?: string;
};

/** On/off toggle: grey track off, brand orange on; the thumb slides toward the end side. Applies at once (no save button). */
export const Switch = memo(function Switch({ value, onValueChange, disabled, accessibilityLabel }: SwitchProps) {
  const x = useRef(new Animated.Value(value ? 1 : 0)).current;
  useEffect(() => {
    Animated.timing(x, { toValue: value ? 1 : 0, duration: sw.duration, useNativeDriver: true }).start();
  }, [value, x]);
  // RTL: the end side is the left, so the thumb moves by a negative x.
  const translateX = x.interpolate({ inputRange: [0, 1], outputRange: [0, -travel] });
  return (
    <Pressable
      onPress={() => onValueChange?.(!value)}
      disabled={disabled}
      hitSlop={8}
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: value, disabled }}
      style={[styles.track, { backgroundColor: disabled ? sw.disabledTrack : value ? sw.trackOn : sw.trackOff }]}
    >
      <Animated.View style={[styles.thumb, { transform: [{ translateX }] }]} />
    </Pressable>
  );
});

const styles = StyleSheet.create({
  track: { width: sw.trackWidth, height: sw.trackHeight, borderRadius: sw.trackHeight / 2, padding: sw.thumbInset, alignItems: 'flex-start' },
  thumb: { width: sw.thumbSize, height: sw.thumbSize, borderRadius: sw.thumbSize / 2, backgroundColor: sw.thumb },
});
