import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { component } from '../theme';
import { Icon, type IconName } from '../icons/Icon';

const tb = component.tabBar;

export type TabItem<K extends string = string> = { key: K; icon: IconName; label: string };

export type TabBarProps<K extends string> = {
  items: readonly TabItem<K>[];
  active: K;
  onChange: (key: K) => void;
  /** Bottom safe-area inset (from react-native-safe-area-context in the app shell). */
  bottomInset?: number;
};

export type TabButtonProps = { icon: IconName; label: string; selected?: boolean; onPress?: () => void };

/** One navigation button (Figma "Menu"): icon in a square that turns tinted and outlined when selected. */
export const TabButton = memo(function TabButton({ icon, label, selected = false, onPress }: TabButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      style={({ pressed }) => [styles.item, selected && styles.active, pressed && styles.pressed]}
    >
      <Icon name={icon} size={30} />
    </Pressable>
  );
});

/** Bottom navigation: a row of TabButtons. */
function TabBarImpl<K extends string>({ items, active, onChange, bottomInset = 0 }: TabBarProps<K>) {
  return (
    <View style={[styles.bar, { paddingBottom: bottomInset }]} accessibilityRole="tablist">
      {items.map((item) => (
        <TabButton key={item.key} icon={item.icon} label={item.label} selected={item.key === active} onPress={() => onChange(item.key)} />
      ))}
    </View>
  );
}
export const TabBar = memo(TabBarImpl) as typeof TabBarImpl;

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', minHeight: tb.height, borderTopWidth: 2, borderTopColor: tb.border, backgroundColor: tb.bg },
  item: { width: tb.itemSize, height: tb.itemSize, borderRadius: tb.itemRadius, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'transparent' },
  active: { backgroundColor: tb.activeBg, borderColor: tb.activeBorder },
  pressed: { transform: [{ scale: 0.92 }] },
});
