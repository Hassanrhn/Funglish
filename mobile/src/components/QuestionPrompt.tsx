import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { space } from '../theme';
import { Character, type CharacterName } from '../characters/Character';
import { QuestionWord } from './QuestionWord';
import { SpeechBubble } from './SpeechBubble';
import { Text } from './Text';

export type QuestionPromptProps = {
  /** Instruction, e.g. "این جمله را ترجمه کن". */
  instruction: string;
  character: CharacterName;
  /** The sentence, split into words; mark new ones. */
  words: readonly { text: string; isNew?: boolean }[];
  onSpeak?: () => void;
  onWordPress?: (index: number) => void;
  latin?: boolean;
};

/** Question header: instruction, then a character saying the sentence in a bubble. */
export const QuestionPrompt = memo(function QuestionPrompt({ instruction, character, words, onSpeak, onWordPress, latin = true }: QuestionPromptProps) {
  return (
    <View style={styles.wrap}>
      <Text variant="h2">{instruction}</Text>
      <View style={styles.row}>
        <Character name={character} size={120} animated />
        <View style={styles.flex}>
          <SpeechBubble onSpeak={onSpeak}>
          <View style={[styles.sentence, latin && styles.ltr]}>
            {words.map((w, i) => (
              <QuestionWord key={i} word={w.text} isNew={w.isNew} latin={latin} onPress={onWordPress && (() => onWordPress(i))} />
            ))}
          </View>
          </SpeechBubble>
        </View>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: { gap: space[16] },
  row: { flexDirection: 'row', alignItems: 'center', gap: space[16] },
  flex: { flex: 1 },
  sentence: { flexShrink: 1, flexDirection: 'row', flexWrap: 'wrap', columnGap: space[4], rowGap: space[4] },
  ltr: { direction: 'ltr' },
});
