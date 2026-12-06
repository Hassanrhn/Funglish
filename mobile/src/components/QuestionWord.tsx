import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { color, component } from '../theme';
import { Text } from './Text';

export type QuestionWordProps = {
  word: string;
  /** First time the learner meets this word: highlighted. */
  isNew?: boolean;
  /** Tap to see the meaning (hint popover is the screen's job). */
  onPress?: () => void;
  latin?: boolean;
};

/** A word in a prompt sentence with the dotted "tap for meaning" underline. */
export const QuestionWord = memo(function QuestionWord({ word, isNew, onPress, latin = true }: QuestionWordProps) {
  const tint = isNew ? color.text.highlight : color.text.primary;
  return (
    <View style={styles.wrap}>
      <Text variant="subheading" weight={isNew ? 'bold' : 'medium'} color={tint} latin={latin} onPress={onPress}
        accessibilityRole={onPress ? 'button' : undefined} accessibilityHint={onPress ? 'معنی کلمه' : undefined}>
        {word}
      </Text>
      <View style={[styles.dots, { borderColor: isNew ? tint : component.speechBubble.underline }]} />
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: { alignSelf: 'flex-start' },
  dots: { borderBottomWidth: 2, borderStyle: 'dotted', marginTop: -2 },
});
