import { memo, useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { color as c, component, motion, space } from '../theme';
import { Icon } from '../icons/Icon';
import { Button } from './Button';
import { IconButton } from './IconButton';
import { Text } from './Text';

const fs = component.feedbackSheet;

export type LessonFooterState = 'idle' | 'ready' | 'correct' | 'warning' | 'incorrect';

export type LessonFooterProps = {
  state: LessonFooterState;
  onCheck?: () => void;
  onContinue?: () => void;
  /** Result heading. Defaults: "آفرین!" / "دقت کن!" / "پاسخ درست:" */
  title?: string;
  /** The correct answer or a small correction, shown under the heading. */
  detail?: string;
  /** English answer → left-to-right. */
  detailLatin?: boolean;
  onShare?: () => void;
  onReport?: () => void;
  checkLabel?: string;
  continueLabel?: string;
  bottomInset?: number;
};

/**
 * Bottom of a question screen. idle = check disabled, ready = check enabled,
 * correct / warning / incorrect = the result sheet slides up with the matching colour and button.
 * warning = accepted but needs attention (a typo, a missing word): amber.
 */
export const LessonFooter = memo(function LessonFooter({
  state, onCheck, onContinue, title, detail, detailLatin, onShare, onReport,
  checkLabel = 'بررسی', continueLabel = 'ادامه', bottomInset = 0,
}: LessonFooterProps) {
  const result = state === 'correct' || state === 'warning' || state === 'incorrect';
  const slide = useRef(new Animated.Value(result ? 0 : 1)).current;

  useEffect(() => {
    if (!result) return slide.setValue(1);
    Animated.timing(slide, { toValue: 0, duration: motion.duration.base, easing: Easing.bezier(...motion.easing.bounce), useNativeDriver: true }).start();
  }, [result, slide]);

  if (!result) {
    return (
      <View style={[styles.wrap, { paddingBottom: space[16] + bottomInset }]}>
        <Button label={checkLabel} onPress={onCheck} disabled={state === 'idle'} />
      </View>
    );
  }

  const look = {
    correct: { bg: fs.correctBg, text: fs.correctText, icon: 'check', tone: 'success', title: 'آفرین!' },
    warning: { bg: fs.warningBg, text: fs.warningText, icon: 'alert', tone: 'warning', title: 'دقت کن!' },
    incorrect: { bg: fs.incorrectBg, text: fs.incorrectText, icon: 'cross', tone: 'error', title: 'پاسخ درست:' },
  }[state] as { bg: string; text: string; icon: 'check' | 'alert' | 'cross'; tone: 'success' | 'warning' | 'error'; title: string };
  const tint = look.text;
  return (
    <Animated.View
      accessibilityLiveRegion="polite"
      style={[styles.wrap, styles.sheet, { backgroundColor: look.bg, paddingBottom: space[16] + bottomInset,
        transform: [{ translateY: slide.interpolate({ inputRange: [0, 1], outputRange: [0, 120] }) }] }]}
    >
      <View style={styles.head}>
        <Icon name={look.icon} size={28} />
        <Text variant="h3" color={tint} style={styles.flex}>{title ?? look.title}</Text>
        {onShare && <IconButton icon="share" label="اشتراک‌گذاری" color={tint} onPress={onShare} />}
        {onReport && <IconButton icon="report" label="گزارش مشکل" color={tint} onPress={onReport} />}
      </View>
      {detail ? <Text variant="body" color={tint} latin={detailLatin} style={styles.detail}>{detail}</Text> : null}
      <Button label={continueLabel} tone={look.tone} onPress={onContinue} />
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: space[16], paddingTop: space[16], gap: space[12], backgroundColor: c.bg.page, borderTopWidth: 2, borderTopColor: c.border.default },
  sheet: { borderTopWidth: 0, borderTopLeftRadius: fs.radius, borderTopRightRadius: fs.radius },
  head: { flexDirection: 'row', alignItems: 'center', gap: space[8] },
  flex: { flex: 1 },
  detail: { marginTop: -space[4] },
});
