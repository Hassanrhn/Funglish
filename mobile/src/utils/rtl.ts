import { I18nManager, Platform } from 'react-native';

/** Funglish is always right-to-left. Native reads I18nManager (forced by the expo-localization plugin);
 *  on web the root view carries dir="rtl", which I18nManager doesn't report. */
export const isRTL = Platform.OS === 'web' || I18nManager.isRTL;
