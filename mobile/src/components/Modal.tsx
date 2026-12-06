import { memo, type ReactNode } from 'react';
import { Modal as RNModal, Pressable, StyleSheet, View } from 'react-native';
import { component } from '../theme';
import { Button, type ButtonTone } from './Button';
import { Text } from './Text';

const md = component.modal;

export type ModalProps = {
  visible: boolean;
  title: string;
  message?: string;
  /** Picture above the title (e.g. a character pose). */
  media?: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  /** default = brand orange; error for destructive actions. */
  tone?: Extract<ButtonTone, 'default' | 'error'>;
  onConfirm: () => void;
  onCancel: () => void;
};

/** Centred confirm dialog over a scrim. Cancel = secondary neutral, confirm on the end side. */
export const Modal = memo(function Modal({ visible, title, message, media, confirmLabel, cancelLabel = 'انصراف', tone = 'default', onConfirm, onCancel }: ModalProps) {
  return (
    <RNModal visible={visible} transparent animationType="fade" onRequestClose={onCancel} statusBarTranslucent>
      <Pressable style={styles.scrim} onPress={tone === 'error' ? undefined : onCancel} accessibilityLabel="بستن">
        <Pressable style={styles.card} accessibilityViewIsModal accessibilityRole="alert">
          {media ? <View style={styles.media}>{media}</View> : null}
          <Text style={md.titleTypography} color={md.title} align="center">{title}</Text>
          {message ? <Text style={md.bodyTypography} color={md.body} align="center">{message}</Text> : null}
          <View style={styles.actions}>
            <Button label={cancelLabel} variant="secondary" tone="neutral" onPress={onCancel} style={styles.flex} />
            <Button label={confirmLabel} tone={tone} onPress={onConfirm} style={styles.flex} />
          </View>
        </Pressable>
      </Pressable>
    </RNModal>
  );
});

const styles = StyleSheet.create({
  scrim: { flex: 1, backgroundColor: md.scrim, alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: { width: '100%', maxWidth: md.maxWidth, padding: md.padding, gap: md.gap / 2, borderRadius: md.radius, backgroundColor: md.bg },
  media: { alignSelf: 'center', marginBottom: 4 },
  actions: { flexDirection: 'row', gap: 12, marginTop: md.gap / 2 },
  flex: { flex: 1 },
});
