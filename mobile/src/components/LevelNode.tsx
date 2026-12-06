import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { color, component, type UnitTheme } from '../theme';
import { Icon, type IconName } from '../icons/Icon';
import { DepthPressable } from './DepthPressable';
import { ProgressRing } from './ProgressRing';

const ln = component.levelNode;

export type LevelKind = 'lesson' | 'listening' | 'speaking' | 'video' | 'practice' | 'review';
const kindIcon: Record<LevelKind, IconName> = { lesson: 'book', listening: 'headphones', speaking: 'mic', video: 'video', practice: 'practice', review: 'star' };

export type LevelState = 'locked' | 'active' | 'complete' | 'gold';

export type LevelNodeProps = {
  kind?: LevelKind;
  state: LevelState;
  theme?: UnitTheme;
  /** Active node only: lessons done in this level → ring around the node. */
  progress?: { value: number; max: number };
  onPress?: () => void;
  label?: string;
};

/** A stop on the learning path. Active = unit colour (+ progress ring), gold = mastered, locked = grey. */
export const LevelNode = memo(function LevelNode({ kind = 'lesson', state, theme = 'orange', progress, onPress, label }: LevelNodeProps) {
  const t = color.unit[theme];
  const look = state === 'locked' ? { bg: ln.lockedBg, edge: ln.lockedDepth }
    : state === 'gold' ? { bg: ln.goldBg, edge: ln.goldDepth }
    : { bg: t.base, edge: t.depth };
  const size = ln.size;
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
  if (state !== 'active' || !progress) return node;
  return (
    <ProgressRing value={progress.value} max={progress.max} size={size + 22} stroke={ln.ringWidth + 4} color={t.base}>
      <View style={styles.ringInner}>{node}</View>
    </ProgressRing>
  );
});

const styles = StyleSheet.create({
  face: { alignItems: 'center', justifyContent: 'center' },
  ringInner: { marginTop: 4 },
});
