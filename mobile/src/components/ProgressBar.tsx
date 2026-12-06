import { memo, useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { color as c, component, typography } from '../theme';
import { formatFraction } from '../utils/persian';
import { isRTL } from '../utils/rtl';
import { Text } from './Text';

const p = component.progressBar;

export type ProgressBarProps = {
  value: number;
  max?: number;
  /** Shows "۱۰ / ۲۰" on the bar. */
  showLabel?: boolean;
  /** Fill colour (defaults to the brand; quests use XP yellow). */
  fill?: string;
  height?: number;
  style?: StyleProp<ViewStyle>;
};

/**
 * Rounded progress bar with a highlight stripe. The fill is a full-width bar slid in from the
 * start edge with a transform, so the animation runs on the native driver.
 */
export const ProgressBar = memo(function ProgressBar({ value, max = 1, showLabel, fill = p.fill, height = p.height, style }: ProgressBarProps) {
  const ratio = Math.max(0, Math.min(1, max ? value / max : 0));
  const [width, setWidth] = useState(0);
  const anim = useRef(new Animated.Value(ratio)).current;

  useEffect(() => {
    Animated.timing(anim, { toValue: ratio, duration: p.fillDuration, easing: Easing.bezier(...(p.fillEasing as unknown as [number, number, number, number])), useNativeDriver: true }).start();
  }, [anim, ratio]);

  const hidden = (isRTL ? 1 : -1) * width;
  const translateX = anim.interpolate({ inputRange: [0, 1], outputRange: [hidden, 0] });
  const labelHeight = Math.max(height, showLabel ? 20 : 0);

  return (
    <View
      style={[styles.track, { height: labelHeight, borderRadius: p.radius }, style]}
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max, now: value }}
    >
      {width > 0 && (
        <Animated.View style={[StyleSheet.absoluteFill, { borderRadius: p.radius, backgroundColor: fill, transform: [{ translateX }] }]}>
          <View style={[styles.shine, { top: labelHeight * 0.22, height: Math.max(3, labelHeight * 0.22) }]} />
        </Animated.View>
      )}
      {showLabel && (
        <Text style={[typography.caption1, styles.label]} weight="bold" color={ratio > 0.45 ? c.text.onBrand : c.text.tertiary}>
          {formatFraction(value, max)}
        </Text>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  track: { backgroundColor: p.track, overflow: 'hidden', justifyContent: 'center' },
  shine: { position: 'absolute', start: 8, end: 8, borderRadius: 99, backgroundColor: c.neutral[100], opacity: 0.3 },
  label: { textAlign: 'center', lineHeight: 16 },
});
