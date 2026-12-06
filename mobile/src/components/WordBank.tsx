import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { component, space } from '../theme';
import { WordChip } from './WordChip';

export type BankWord = { id: string; text: string };

export type SentenceBuilderProps = {
  /** All words, in bank order. */
  words: readonly BankWord[];
  /** Ids of the words placed in the answer, in answer order. */
  answer: readonly string[];
  onChange: (answer: string[]) => void;
  /** Number of ruled lines in the answer area. */
  lines?: number;
  latin?: boolean;
};

/**
 * Answer lines on top, word bank below. Tapping a bank word appends it to the answer and leaves
 * a same-size placeholder (so the bank never reflows); tapping an answer word sends it back.
 */
export const SentenceBuilder = memo(function SentenceBuilder({ words, answer, onChange, lines = 2, latin = true }: SentenceBuilderProps) {
  const byId = new Map(words.map((w) => [w.id, w]));
  const placed = new Set(answer);
  const rowHeight = component.answerLine.rowHeight;
  return (
    <View style={styles.wrap}>
      <View style={[styles.answer, { minHeight: rowHeight * lines }]}>
        {Array.from({ length: lines }, (_, i) => (
          <View key={i} pointerEvents="none" style={[styles.rule, { top: rowHeight * (i + 1) - 2 }]} />
        ))}
        <View style={[styles.flow, latin && styles.ltr, { rowGap: rowHeight - component.wordChip.height }]}>
          {answer.map((id) => {
            const w = byId.get(id);
            return w ? <WordChip key={id} word={w.text} latin={latin} onPress={() => onChange(answer.filter((a) => a !== id))} /> : null;
          })}
        </View>
      </View>
      <View style={[styles.flow, styles.bank, latin && styles.ltr]}>
        {words.map((w) => (
          <WordChip key={w.id} word={w.text} latin={latin} placeholder={placed.has(w.id)} onPress={() => onChange([...answer, w.id])} />
        ))}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: { gap: space[32] },
  answer: { justifyContent: 'flex-start', paddingTop: (component.answerLine.rowHeight - component.wordChip.height) / 2 },
  rule: { position: 'absolute', start: 0, end: 0, height: 2, backgroundColor: component.answerLine.color },
  flow: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space[8] },
  /** English sentences read left-to-right even inside the RTL app. */
  ltr: { direction: 'ltr' },
  bank: { justifyContent: 'center', rowGap: space[12] },
});
