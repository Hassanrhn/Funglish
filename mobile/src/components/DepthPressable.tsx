import { memo, type ReactNode } from 'react';
import { Pressable, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import { tokens } from '../theme';

export type DepthPressableProps = Omit<PressableProps, 'style' | 'children'> & {
  /** Face colour. */
  color: string;
  /** Colour of the 3D bottom edge. */
  depthColor: string;
  /** Height of the 3D edge in px; it collapses while pressed. */
  depth?: number;
  radius?: number;
  borderColor?: string;
  borderWidth?: number;
  /** Outer box (margins, width, alignSelf). */
  style?: StyleProp<ViewStyle>;
  /** Inner face (padding, layout of the content). */
  faceStyle?: StyleProp<ViewStyle>;
  /** Keep the pressed look (toggled / active state). */
  forcePressed?: boolean;
  children?: ReactNode;
};

/**
 * The tactile surface behind buttons, word chips, path nodes and tiles: a face sitting on a
 * coloured edge. Pressing moves the face down by `depth`, so the total height never changes
 * (no layout shift). Pure style switch: no animation driver needed.
 */
export const DepthPressable = memo(function DepthPressable({
  color, depthColor, depth = tokens.depth.md, radius = tokens.radius.lg, borderColor, borderWidth = 0,
  style, faceStyle, children, disabled, forcePressed, ...rest
}: DepthPressableProps) {
  return (
    <Pressable
      {...rest}
      disabled={disabled}
      style={({ pressed }) => {
        const down = forcePressed || (pressed && !disabled);
        return [{ borderRadius: radius, backgroundColor: depthColor, paddingBottom: down ? 0 : depth, marginTop: down ? depth : 0 }, style];
      }}
    >
      <View style={[{ borderRadius: radius, backgroundColor: color, borderColor, borderWidth }, faceStyle]}>{children}</View>
    </Pressable>
  );
});
