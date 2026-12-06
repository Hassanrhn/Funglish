import { memo, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { component } from '../theme';

const r = component.progressRing;

export type ProgressRingProps = {
  value: number;
  max?: number;
  size?: number;
  stroke?: number;
  color?: string;
  /** Rendered in the centre (e.g. the current level node). */
  children?: ReactNode;
};

/** Circular progress (lessons done in a level). Starts at the top and runs in reading direction. */
export const ProgressRing = memo(function ProgressRing({ value, max = 1, size = r.size, stroke = r.stroke, color = r.fill, children }: ProgressRingProps) {
  const radius = (size - stroke) / 2;
  const length = 2 * Math.PI * radius;
  const ratio = Math.max(0, Math.min(1, max ? value / max : 0));
  return (
    <View style={{ width: size, height: size }} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max, now: value }}>
      {/* RTL: mirror horizontally so the arc grows clockwise-from-top towards the left. */}
      <Svg width={size} height={size} style={styles.mirror}>
        <Circle cx={size / 2} cy={size / 2} r={radius} stroke={r.track} strokeWidth={stroke} fill="none" />
        {ratio > 0 && (
          <Circle cx={size / 2} cy={size / 2} r={radius} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round"
            strokeDasharray={`${length} ${length}`} strokeDashoffset={length * (1 - ratio)} rotation={-90} origin={`${size / 2}, ${size / 2}`} />
        )}
      </Svg>
      <View style={[StyleSheet.absoluteFill, styles.center]}>{children}</View>
    </View>
  );
});

const styles = StyleSheet.create({
  mirror: { transform: [{ scaleX: -1 }] },
  center: { alignItems: 'center', justifyContent: 'center' },
});
