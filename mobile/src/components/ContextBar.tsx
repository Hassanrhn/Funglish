import { memo, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { component, space } from '../theme';
import { IconButton } from './IconButton';
import { ProgressBar } from './ProgressBar';
import { Text } from './Text';

const cb = component.contextBar;

export type ContextBarProps = {
  /** Shows a close (×) button at the start. */
  onClose?: () => void;
  /** Lesson progress between the close button and the end slot. */
  progress?: { value: number; max: number };
  /** Centred title (popups, headline pages). */
  title?: string;
  /** End slot: hearts, gems, a second action … */
  end?: ReactNode;
  /** Free layout for the home bar (course + stat chips spread across). */
  children?: ReactNode;
  /** Hairline under the bar. */
  divider?: boolean;
};

/**
 * The top bar. One component, five arrangements from the design file:
 *  map:      <ContextBar divider>{chips}</ContextBar>
 *  lesson:   <ContextBar onClose progress end={<StatChip type="heart" …/>} />
 *  prize:    <ContextBar onClose end={<StatChip type="gem" …/>} />
 *  popup:    <ContextBar onClose />
 *  headline: <ContextBar onClose title="…" end={<IconButton …/>} />
 */
export const ContextBar = memo(function ContextBar({ onClose, progress, title, end, children, divider }: ContextBarProps) {
  return (
    <View style={[styles.bar, divider && styles.divider]}>
      {children ? (
        <View style={styles.spread}>{children}</View>
      ) : (
        <>
          {onClose && <IconButton icon="close" label="بستن" onPress={onClose} />}
          <View style={styles.middle}>
            {progress && <ProgressBar value={progress.value} max={progress.max} />}
            {title && <Text variant="subheading" align="center" numberOfLines={1}>{title}</Text>}
          </View>
          {end ?? (title && onClose ? <View style={styles.spacer} /> : null)}
        </>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  bar: { height: cb.height, paddingHorizontal: cb.paddingX, flexDirection: 'row', alignItems: 'center', gap: space[12], backgroundColor: cb.bg },
  divider: { borderBottomWidth: 2, borderBottomColor: cb.border },
  spread: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  middle: { flex: 1, justifyContent: 'center' },
  spacer: { width: component.iconButton.size },
});
