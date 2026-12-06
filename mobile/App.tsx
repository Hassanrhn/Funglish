import { StatusBar } from 'expo-status-bar';
import { Platform, StyleSheet, View } from 'react-native';
import { Catalog } from './src/catalog/Catalog';
import { SoundProvider } from './src/sound/SoundProvider';
import { color, usePeydaFonts } from './src/theme';

export default function App() {
  const [loaded, error] = usePeydaFonts();
  if (!loaded && !error) return null;
  return (
    // dir="rtl" makes react-native-web lay out right-to-left; native RTL comes from the expo-localization plugin.
    <View style={styles.root} {...(Platform.OS === 'web' ? { dir: 'rtl' } : null)}>
      <SoundProvider>
        <Catalog />
      </SoundProvider>
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: color.bg.page } });
