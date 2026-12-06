import { memo } from 'react';
import Svg, { Path } from 'react-native-svg';

export type ArrowProps = {
  /** Physical direction the tip points to. */
  direction: 'up' | 'down' | 'left' | 'right';
  size?: number;
  fill: string;
  /** Outline on the two outer sides (to continue a bordered box). */
  stroke?: string;
  strokeWidth?: number;
};

/** Small triangle for tooltips, bubbles and speech tails. Drawn in SVG so it renders the same in RTL. */
export const Arrow = memo(function Arrow({ direction, size = 12, fill, stroke, strokeWidth = 2 }: ArrowProps) {
  const vertical = direction === 'up' || direction === 'down';
  const w = vertical ? size * 2 : size;
  const h = vertical ? size : size * 2;
  const pts = {
    up: [[0, h], [w / 2, 0], [w, h]],
    down: [[0, 0], [w / 2, h], [w, 0]],
    left: [[w, 0], [0, h / 2], [w, h]],
    right: [[0, 0], [w, h / 2], [0, h]],
  }[direction];
  const d = `M${pts.map((p) => p.join(' ')).join('L')}`;
  return (
    <Svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <Path d={`${d}Z`} fill={fill} />
      {stroke && <Path d={d} fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />}
    </Svg>
  );
});
