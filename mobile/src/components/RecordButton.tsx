import { memo, useEffect, useMemo } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { color, component, motion, space } from '../theme';
import { Icon } from '../icons/Icon';
import { DepthPressable } from './DepthPressable';
import { Text } from './Text';

const rb = component.recordButton;
const BARS = [0.35, 0.6, 1, 0.7, 0.9, 0.5, 0.75, 0.4, 0.25];

export type RecordButtonProps = {
  recording: boolean;
  onPress: () => void;
  label?: string;
};

/** Speaking exercise: "tap to speak", then an animated waveform while recording. */
export const RecordButton = memo(function RecordButton({ recording, onPress, label = 'برای صحبت بزن' }: RecordButtonProps) {
  const values = useMemo(() => BARS.map(() => new Animated.Value(0)), []);

  useEffect(() => {
    if (!recording) return values.forEach((v) => v.setValue(0));
    const loops = values.map((v, i) => Animated.loop(Animated.sequence([
      Animated.timing(v, { toValue: 1, duration: motion.duration.base + i * 40, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(v, { toValue: 0, duration: motion.duration.base + i * 40, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ])));
    loops.forEach((l) => l.start());
    return () => loops.forEach((l) => l.stop());
  }, [recording, values]);

  return (
    <DepthPressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={recording ? 'توقف ضبط' : label}
      accessibilityState={{ busy: recording }}
      color={color.bg.surface}
      depthColor={color.border.default}
      borderColor={color.border.default}
      borderWidth={2}
      faceStyle={styles.face}
    >
      {recording ? (
        <View style={styles.wave}>
          {BARS.map((h, i) => (
            <Animated.View key={i} style={[styles.bar, { height: 32 * h, transform: [{ scaleY: values[i].interpolate({ inputRange: [0, 1], outputRange: [0.5, 1.15] }) }] }]} />
          ))}
        </View>
      ) : (
        <View style={styles.row}>
          <Icon name="mic" size={24} color={rb.wave} />
          <Text variant="label" color={rb.wave}>{label}</Text>
        </View>
      )}
    </DepthPressable>
  );
});

const styles = StyleSheet.create({
  face: { height: rb.height, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: space[8] },
  wave: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  bar: { width: 6, borderRadius: 3, backgroundColor: rb.wave },
});
