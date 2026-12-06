import { useFonts } from 'expo-font';

/** Peyda faces the app uses. Each weight is its own family so Android renders the right weight. */
export const peydaFonts = {
  'Peyda-Light': require('../../../assets/fonts/peyda/ttf/Peyda-Light.ttf'),
  'Peyda-Regular': require('../../../assets/fonts/peyda/ttf/Peyda-Regular.ttf'),
  'Peyda-Medium': require('../../../assets/fonts/peyda/ttf/Peyda-Medium.ttf'),
  'Peyda-SemiBold': require('../../../assets/fonts/peyda/ttf/Peyda-SemiBold.ttf'),
  'Peyda-Bold': require('../../../assets/fonts/peyda/ttf/Peyda-Bold.ttf'),
  'Peyda-ExtraBold': require('../../../assets/fonts/peyda/ttf/Peyda-ExtraBold.ttf'),
  'Peyda-Black': require('../../../assets/fonts/peyda/ttf/Peyda-Black.ttf'),
};

/** Load once at the app root; render nothing (keep the splash) until `loaded || error`. */
export const usePeydaFonts = () => useFonts(peydaFonts);

export type FontWeightName = 'light' | 'regular' | 'medium' | 'semibold' | 'bold' | 'extrabold' | 'black';
export const fontFamily: Record<FontWeightName, keyof typeof peydaFonts> = {
  light: 'Peyda-Light',
  regular: 'Peyda-Regular',
  medium: 'Peyda-Medium',
  semibold: 'Peyda-SemiBold',
  bold: 'Peyda-Bold',
  extrabold: 'Peyda-ExtraBold',
  black: 'Peyda-Black',
};
