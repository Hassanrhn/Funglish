import { memo, useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, StyleSheet, View } from 'react-native';
import { component } from '../theme';
import { Icon } from '../icons/Icon';
import { DepthPressable } from './DepthPressable';

const o = component.optionCard;
const ao = component.audioOption;
const BARS = [6, 10, 14, 9, 18, 22, 12, 20, 24, 16, 22, 14, 18, 10, 20, 12, 8, 6];
const looks = {
  default: { bg: o.bg, border: o.border, wave: ao.wave },
  selected: { bg: o.selectedBg, border: o.selectedBorder, wave: o.selectedText },
  correct: { bg: o.correctBg, border: o.correctBorder, wave: o.correctText },
  incorrect: { bg: o.incorrectBg, border: o.incorrectBorder, wave: o.incorrectText },
} as const;

export type AudioOptionProps = {
  state?: keyof typeof looks;
  playing?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  accessibilityLabel?: string;
};

/** Listening answer tile: speaker + waveform on the option-card skin; the wave moves while playing. */
export const AudioOption = memo(function AudioOption({ state = 'default', playing, disabled, onPress, accessibilityLabel = 'پخش صدا' }: AudioOptionProps) {
  const look = looks[state];
  const wave = disabled ? ao.waveIdle : look.wave;
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!playing) { pulse.setValue(1); return; }
    let loop: Animated.CompositeAnimation | undefined;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (reduce) return;
      loop = Animated.loop(Animated.sequence([
        Animated.timing(pulse, { toValue: 0.55, duration: 450, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 450, useNativeDriver: true }),
      ]));
      loop.start();
    });
    return () => loop?.stop();
  }, [playing, pulse]);
  return (
    <DepthPressable onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled, selected: state !== 'default' }}
      color={look.bg} depthColor={look.border} depth={o.depth} radius={o.radius} borderColor={look.border} borderWidth={o.borderWidth}
      faceStyle={[styles.face, { height: ao.height - o.depth }]}>
      <Icon name="volume" size={22} muted={disabled} />
      <Animated.View style={[styles.wave, { transform: [{ scaleY: pulse }] }]}>
        {BARS.map((h, i) => <View key={i} style={{ width: ao.barWidth, height: h, borderRadius: 2, backgroundColor: wave }} />)}
      </Animated.View>
    </DepthPressable>
  );
});

const styles = StyleSheet.create({
  face: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, direction: 'ltr' },
  wave: { flexDirection: 'row', alignItems: 'center', gap: ao.barGap, height: 24 },
});
