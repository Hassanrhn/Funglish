import { memo, type ReactNode } from 'react';
import { Modal as RNModal, Pressable, StyleSheet, View } from 'react-native';
import { component } from '../theme';
import { IconButton } from './IconButton';
import { Text } from './Text';

const bs = component.bottomSheet;

export type BottomSheetProps = {
  visible: boolean;
  title?: string;
  /** Node on the end of the title row instead of the close button (e.g. a timer). */
  meta?: ReactNode;
  onClose: () => void;
  children: ReactNode;
};

/** Sheet rising from the bottom over a scrim: handle, title, close, content. Tap the scrim to close. */
export const BottomSheet = memo(function BottomSheet({ visible, title, meta, onClose, children }: BottomSheetProps) {
  return (
    <RNModal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <View style={styles.root}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="بستن" />
        <View style={styles.sheet} accessibilityViewIsModal>
          <View style={styles.handle} />
          {title ? (
            <View style={styles.head}>
              <Text style={[bs.titleTypography, styles.title]} color={bs.title}>{title}</Text>
              {meta ?? <IconButton icon="close" label="بستن" onPress={onClose} />}
            </View>
          ) : null}
          {children}
        </View>
      </View>
    </RNModal>
  );
});

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end', backgroundColor: bs.scrim },
  sheet: { gap: bs.gap, paddingHorizontal: bs.padding, paddingTop: 8, paddingBottom: bs.padding + 16, borderTopLeftRadius: bs.radius, borderTopRightRadius: bs.radius, backgroundColor: bs.bg },
  handle: { alignSelf: 'center', width: bs.handleWidth, height: bs.handleHeight, borderRadius: bs.handleHeight, backgroundColor: bs.handle },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { flex: 1 },
});
