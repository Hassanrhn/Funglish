import { memo, useState } from 'react';
import { LayoutAnimation, Pressable, StyleSheet, View } from 'react-native';
import { component } from '../theme';
import { Icon } from '../icons/Icon';
import { Text } from './Text';

const lr = component.listRow;
const ac = component.accordion;

export type AccordionProps = { question: string; answer: string; defaultOpen?: boolean };

/** FAQ item: question row with a chevron; open shows the answer and an orange border. */
export const Accordion = memo(function Accordion({ question, answer, defaultOpen }: AccordionProps) {
  const [open, setOpen] = useState(!!defaultOpen);
  const border = open ? lr.selectedBorder : lr.border;
  return (
    <View style={[styles.box, { borderColor: border }]}>
      <Pressable
        onPress={() => { LayoutAnimation.configureNext(LayoutAnimation.create(ac.duration, 'easeInEaseOut', 'opacity')); setOpen((v) => !v); }}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        style={styles.head}
      >
        <Text style={[lr.titleTypography, styles.q]} weight="bold" color={lr.title}>{question}</Text>
        <Icon name={open ? 'chevronUp' : 'chevronDown'} size={22} color={lr.chevron} />
      </Pressable>
      {open ? <Text style={[ac.answerTypography, styles.a]} color={ac.answer}>{answer}</Text> : null}
    </View>
  );
});

const styles = StyleSheet.create({
  box: { borderWidth: lr.borderWidth, borderBottomWidth: lr.borderWidth + lr.depth, borderRadius: lr.radius, backgroundColor: lr.bg },
  head: { flexDirection: 'row', alignItems: 'center', gap: lr.gap, minHeight: lr.minHeight, paddingHorizontal: lr.paddingX, paddingVertical: lr.paddingY },
  q: { flex: 1 },
  a: { paddingHorizontal: lr.paddingX, paddingBottom: 16 },
});
