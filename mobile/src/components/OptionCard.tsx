import { memo, useEffect, useRef, type ReactNode } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { component, motion } from '../theme';
import { toPersianDigits } from '../utils/persian';
import { DepthPressable } from './DepthPressable';
import { Text } from './Text';

const o = component.optionCard;
const looks = {
  default: { bg: o.bg, border: o.border, text: o.text },
  selected: { bg: o.selectedBg, border: o.selectedBorder, text: o.selectedText },
  correct: { bg: o.correctBg, border: o.correctBorder, text: o.correctText },
  incorrect: { bg: o.incorrectBg, border: o.incorrectBorder, text: o.incorrectText },
} as const;

export type OptionState = keyof typeof looks;

export type OptionCardProps = {
  label: string;
  state?: OptionState;
  onPress?: () => void;
  /** Picture or emoji on the start side. */
  media?: ReactNode;
  /** Keyboard-style number on the end side. */
  index?: number;
  latin?: boolean;
  disabled?: boolean;
};

/** Multiple-choice answer. Correct pops, incorrect shakes (native-driver animations). */
export const OptionCard = memo(function OptionCard({ label, state = 'default', onPress, media, index, latin, disabled }: OptionCardProps) {
  const look = looks[state];
  const fx = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (state !== 'correct' && state !== 'incorrect') return;
    fx.setValue(0);
    Animated.timing(fx, { toValue: 1, duration: motion.duration.slow, useNativeDriver: true }).start();
  }, [state, fx]);

  const transform = state === 'correct'
    ? [{ scale: fx.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.04, 1] }) }]
    : state === 'incorrect'
      ? [{ translateX: fx.interpolate({ inputRange: [0, 0.2, 0.4, 0.6, 0.8, 1], outputRange: [0, -6, 6, -4, 4, 0] }) }]
      : [];

  return (
    <Animated.View style={{ transform }}>
      <DepthPressable
        onPress={onPress}
        disabled={disabled}
        accessibilityRole="radio"
        accessibilityState={{ checked: state !== 'default', disabled }}
        accessibilityLabel={label}
        color={look.bg}
        depthColor={look.border}
        depth={o.depth}
        radius={o.radius}
        borderColor={look.border}
        borderWidth={o.borderWidth}
        faceStyle={styles.face}
      >
        {media ? <View style={styles.media}>{media}</View> : null}
        <Text variant="subheading" color={look.text} latin={latin} style={styles.label}>{label}</Text>
        {index != null && (
          <View style={[styles.index, { borderColor: look.border }]}>
            <Text variant="caption1" color={state === 'default' ? o.metaText : look.text}>{toPersianDigits(index)}</Text>
          </View>
        )}
      </DepthPressable>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  face: { flexDirection: 'row', alignItems: 'center', gap: o.gap, padding: o.padding },
  media: { width: 40, alignItems: 'center' },
  label: { flex: 1 },
  index: { width: 28, height: 28, borderRadius: 8, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
});
