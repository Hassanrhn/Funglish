import { memo, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { component, space } from '../theme';
import { isRTL } from '../utils/rtl';
import { Arrow } from './Arrow';
import { IconButton } from './IconButton';

const sb = component.speechBubble;

export type SpeechBubbleProps = {
  children: ReactNode;
  /** Shows a speaker button that replays the audio. */
  onSpeak?: () => void;
  /** Which side the tail points to: the character's side. */
  tail?: 'start' | 'end';
};

/** Outlined bubble with a tail, for what a character says. */
export const SpeechBubble = memo(function SpeechBubble({ children, onSpeak, tail = 'start' }: SpeechBubbleProps) {
  return (
    <View style={styles.bubble}>
      <View style={[styles.tail, tail === 'start' ? styles.tailStart : styles.tailEnd]}>
        <Arrow direction={(tail === 'start') === isRTL ? 'right' : 'left'} size={T} fill={sb.bg} stroke={sb.border} />
      </View>
      {onSpeak && <IconButton icon="volume" label="پخش صدا" onPress={onSpeak} />}
      <View style={styles.content}>{children}</View>
    </View>
  );
});

const T = 12;
const styles = StyleSheet.create({
  bubble: { flexDirection: 'row', alignItems: 'center', gap: space[4], padding: sb.padding, borderRadius: sb.radius, borderWidth: 2, borderColor: sb.border, backgroundColor: sb.bg, flexShrink: 1 },
  content: { flexShrink: 1, flexDirection: 'row', flexWrap: 'wrap', columnGap: space[4], rowGap: space[4] },
  tail: { position: 'absolute', top: 16 },
  tailStart: { start: -T + 2 },
  tailEnd: { end: -T + 2 },
});
