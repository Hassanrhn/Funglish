import { memo, useEffect, useRef } from 'react';
import { Animated, Easing, type StyleProp, type ViewStyle } from 'react-native';
import Svg from 'react-native-svg';
import { motion } from '../theme';
import { art } from './art.generated';

export type CharacterName = keyof typeof art;
export const characterNames = Object.keys(art) as CharacterName[];

export type CharacterProps = {
  name: CharacterName;
  /** Height in px; width follows the artwork's proportions. */
  size?: number;
  /** Gentle idle bounce (native driver, no JS work per frame). */
  animated?: boolean;
  /** Face the other way (e.g. two characters talking to each other). */
  flipped?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
};

export const Character = memo(function Character({ name, size = 120, animated = false, flipped = false, style, accessibilityLabel }: CharacterProps) {
  const { width, height, body } = art[name];
  const bob = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!animated) return;
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(bob, { toValue: 1, duration: motion.duration.slow * 2, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      Animated.timing(bob, { toValue: 0, duration: motion.duration.slow * 2, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [animated, bob]);

  const translateY = bob.interpolate({ inputRange: [0, 1], outputRange: [0, -size * 0.04] });
  return (
    <Animated.View
      style={[{ width: (size * width) / height, height: size, transform: [{ translateY }, { scaleX: flipped ? -1 : 1 }] }, style]}
      accessible={!!accessibilityLabel}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={accessibilityLabel ? 'image' : undefined}
    >
      <Svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>{body}</Svg>
    </Animated.View>
  );
});
