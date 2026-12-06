import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { component } from '../theme';
import { DepthPressable } from './DepthPressable';
import { Text } from './Text';

const w = component.wordChip;

export type WordChipProps = {
  word: string;
  onPress?: () => void;
  /** The word has moved to the answer: the bank shows an empty placeholder of the same size. */
  placeholder?: boolean;
  /** Persian word bank (target language is English by default). */
  latin?: boolean;
};

/** A tappable word tile for sentence building. */
export const WordChip = memo(function WordChip({ word, onPress, placeholder, latin = true }: WordChipProps) {
  if (placeholder) {
    return (
      <View style={[styles.slot, { backgroundColor: w.placeholder }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Text variant="body" latin={latin} style={styles.invisible}>{word}</Text>
      </View>
    );
  }
  return (
    <DepthPressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={word}
      color={w.bg}
      depthColor={w.border}
      depth={w.depth}
      radius={w.radius}
      borderColor={w.border}
      borderWidth={2}
      faceStyle={styles.face}
    >
      <Text style={w.typography} color={w.text} latin={latin}>{word}</Text>
    </DepthPressable>
  );
});

const styles = StyleSheet.create({
  face: { height: w.height - w.depth, paddingHorizontal: w.paddingX, justifyContent: 'center' },
  slot: { height: w.height, paddingHorizontal: w.paddingX + 2, borderRadius: w.radius, justifyContent: 'center' },
  invisible: { opacity: 0 },
});
