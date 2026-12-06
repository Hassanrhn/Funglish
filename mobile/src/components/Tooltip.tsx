import { memo, useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { color, component, motion, space, type UnitTheme } from '../theme';
import { Arrow } from './Arrow';
import { Button } from './Button';
import { Text } from './Text';

const tt = component.tooltip;

export type LessonTooltipProps = {
  title: string;
  /** "درس ۲ از ۵" */
  subtitle?: string;
  actionLabel: string;
  onAction?: () => void;
  theme?: UnitTheme;
  /** Grey "locked" version: explains what to do first. */
  locked?: boolean;
  /** Arrow up (tooltip under the node, default), down (above the node) or none. */
  arrow?: 'up' | 'down' | 'none';
  /** Horizontal position of the arrow, 0 (start) … 1 (end). */
  arrowAt?: number;
};

/** Popover above/below a path node with the lesson name and the start button. */
export const LessonTooltip = memo(function LessonTooltip({ title, subtitle, actionLabel, onAction, theme = 'orange', locked, arrow = 'up', arrowAt = 0.5 }: LessonTooltipProps) {
  const t = color.unit[theme];
  const bg = locked ? color.bg.subtle : t.base;
  const fg = locked ? color.text.tertiary : color.text.onBrand;
  return (
    <View style={arrow === 'up' ? styles.wrapUp : arrow === 'down' ? styles.wrapDown : undefined}>
      {arrow !== 'none' && (
        <View style={[styles.arrow, arrow === 'up' ? styles.arrowUp : styles.arrowDown, { start: `${arrowAt * 100}%` }]}>
          <Arrow direction={arrow} size={tt.arrow} fill={bg} stroke={locked ? color.border.default : undefined} />
        </View>
      )}
      <View style={[styles.box, { backgroundColor: bg }, locked && styles.lockedBorder]}>
        <Text variant="subheading" weight="bold" color={fg}>{title}</Text>
        {subtitle ? <Text variant="bodySub" color={fg}>{subtitle}</Text> : null}
        <Button label={actionLabel} onPress={onAction} disabled={locked} style={styles.action}
          tint={locked ? undefined : { bg: color.bg.surface, edge: color.border.strong, text: t.base }} />
      </View>
    </View>
  );
});

export type StartBubbleProps = { label?: string; theme?: UnitTheme };

/** The bouncing "شروع" label that points at the active node. */
export const StartBubble = memo(function StartBubble({ label = 'شروع', theme = 'orange' }: StartBubbleProps) {
  const t = color.unit[theme];
  const y = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(y, { toValue: -6, duration: motion.duration.slow * 1.5, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      Animated.timing(y, { toValue: 0, duration: motion.duration.slow * 1.5, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [y]);
  return (
    <Animated.View style={[styles.bubbleWrap, { transform: [{ translateY: y }] }]}>
      <View style={[styles.bubble, { borderColor: color.border.default }]}>
        <Text variant="label" color={t.base}>{label}</Text>
      </View>
      <View style={styles.bubbleArrow}>
        <Arrow direction="down" size={8} fill={color.bg.surface} stroke={color.border.default} />
      </View>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  wrapUp: { paddingTop: tt.arrow - 1 },
  wrapDown: { paddingBottom: tt.arrow - 1 },
  box: { borderRadius: tt.radius, padding: tt.padding, gap: space[4] },
  arrow: { position: 'absolute', marginStart: -tt.arrow, zIndex: 1 },
  arrowUp: { top: 0 },
  arrowDown: { bottom: 0 },
  lockedBorder: { borderWidth: 2, borderColor: color.border.default },
  action: { marginTop: space[8] },
  bubbleWrap: { alignItems: 'center' },
  bubble: { backgroundColor: color.bg.surface, borderWidth: 2, borderRadius: component.tooltip.radius - 4, paddingHorizontal: space[12], paddingVertical: space[8] },
  bubbleArrow: { marginTop: -2 },
});
