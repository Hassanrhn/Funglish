import { memo } from 'react';
import Svg, { ClipPath, Defs, G, Path, Rect } from 'react-native-svg';
import { color } from '../theme';

export type CourseKind = 'en-us' | 'en-gb';

export type CourseFlagProps = { kind: CourseKind; width?: number };

const RED = color.red[500];
const BLUE = color.navy[800];
const WHITE = color.neutral[100];

/** Simplified flags for the course picker (3:2, rounded, with a soft bottom edge like the UI). */
export const CourseFlag = memo(function CourseFlag({ kind, width = 48 }: CourseFlagProps) {
  const id = `flag-${kind}`;
  return (
    <Svg width={width} height={(width * 2) / 3} viewBox="0 0 36 24">
      <Defs><ClipPath id={id}><Rect width={36} height={24} rx={5} /></ClipPath></Defs>
      <G clipPath={`url(#${id})`}>
        {kind === 'en-us' ? (
          <G>
            <Rect width={36} height={24} fill={WHITE} />
            {[0, 2, 4, 6].map((i) => <Rect key={i} y={i * 3.43} width={36} height={1.715} fill={RED} />)}
            <Rect y={20.6} width={36} height={3.4} fill={RED} />
            <Rect width={16} height={12} fill={BLUE} />
          </G>
        ) : (
          <G>
            <Rect width={36} height={24} fill={BLUE} />
            <Path d="M0 0l36 24M36 0 0 24" stroke={WHITE} strokeWidth={5} />
            <Path d="M0 0l36 24M36 0 0 24" stroke={RED} strokeWidth={1.8} />
            <Path d="M18 0v24M0 12h36" stroke={WHITE} strokeWidth={8} />
            <Path d="M18 0v24M0 12h36" stroke={RED} strokeWidth={4.5} />
          </G>
        )}
        <Rect y={21} width={36} height={3} fill="#000" opacity={0.12} />
      </G>
    </Svg>
  );
});
