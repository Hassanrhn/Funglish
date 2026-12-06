import { memo, useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, Easing, StyleSheet, View } from 'react-native';
import { color, component, type UnitTheme } from '../theme';
import { Icon, type IconName } from '../icons/Icon';
import { DepthPressable } from './DepthPressable';
import { ProgressRing } from './ProgressRing';

const ln = component.levelNode;

export type LessonColor = keyof typeof color.lesson;
export type LevelKind = 'lesson' | 'listening' | 'speaking' | 'video' | 'practice' | 'review';
const kindIcon: Record<LevelKind, IconName> = { lesson: 'book', listening: 'headphones', speaking: 'mic', video: 'video', practice: 'practice', review: 'star' };

export type LevelState = 'locked' | 'active' | 'complete' | 'gold';

export type LevelNodeProps = {
  kind?: LevelKind;
  state: LevelState;
  /** Unit theme: colours every node of a unit the same (overrides the kind colour). */
  theme?: UnitTheme;
  /** Subject colour from the lesson palette (color.lesson.*), e.g. 'green' for a food lesson. Overrides kind and theme. */
  color?: LessonColor;
  /** Active node only: lessons done in this level → ring around the node. */
  progress?: { value: number; max: number };
  onPress?: () => void;
  label?: string;
};

/** A stop on the learning path. Each lesson kind has its own colour (component.levelNode.kind), re-themable per unit (`theme`) or per subject (`color`). Active (+ progress ring), complete, gold = mastered, locked = grey. */
export const LevelNode = memo(function LevelNode({ kind = 'lesson', state, theme, color: subject, progress, onPress, label }: LevelNodeProps) {
  // Colour: subject (lesson palette) > unit theme > the kind's default (component.levelNode.kind).
  const t = subject ? color.lesson[subject] : theme ? color.unit[theme] : { base: ln.kind[kind].bg, depth: ln.kind[kind].depth };
  const look = state === 'locked' ? { bg: ln.lockedBg, edge: ln.lockedDepth }
    : state === 'gold' ? { bg: ln.goldBg, edge: ln.goldDepth }
    : { bg: t.base, edge: t.depth };
  const size = ln.size;
  // Active node breathes (scale 1 → pulseScale) to say "start here"; off when Reduce Motion is on.
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (state !== 'active') return;
    let loop: Animated.CompositeAnimation | undefined;
    let cancelled = false;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (reduce || cancelled) return;
      const half = { duration: ln.pulseDuration / 2, easing: Easing.inOut(Easing.ease), useNativeDriver: true };
      loop = Animated.loop(Animated.sequence([
        Animated.timing(pulse, { toValue: ln.pulseScale, ...half }),
        Animated.timing(pulse, { toValue: 1, ...half }),
      ]));
      loop.start();
    });
    return () => { cancelled = true; loop?.stop(); pulse.setValue(1); };
  }, [state, pulse]);
  const node = (
    <DepthPressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: state === 'locked' }}
      color={look.bg}
      depthColor={look.edge}
      depth={ln.depth}
      radius={size / 2}
      style={{ width: size }}
      faceStyle={[styles.face, { height: size - ln.depth * 2 }]}
    >
      <Icon name={state === 'gold' ? 'star' : state === 'complete' ? 'tick' : kindIcon[kind]} size={30}
        color={state === 'gold' ? color.reward.goldDepth : ln.icon /* white glyph on the node: no blue-on-orange */}
        muted={state === 'locked'} />
    </DepthPressable>
  );
  const animated = <Animated.View style={{ transform: [{ scale: pulse }] }}>{node}</Animated.View>;
  if (state !== 'active' || !progress) return animated;
  return (
    <ProgressRing value={progress.value} max={progress.max} size={size + 22} stroke={ln.ringWidth + 4} color={t.base}>
      <View style={styles.ringInner}>{animated}</View>
    </ProgressRing>
  );
});

const styles = StyleSheet.create({
  face: { alignItems: 'center', justifyContent: 'center' },
  ringInner: { marginTop: 4 },
});
