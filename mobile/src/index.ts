// Funglish design system for React Native: tokens → theme → components.
export * from './theme';
export * from './components';
export { Icon, iconNames } from './icons/Icon';
export type { IconName, IconProps } from './icons/Icon';
export { Character, characterNames } from './characters/Character';
export type { CharacterName, CharacterProps } from './characters/Character';
export { SoundProvider, useSound } from './sound/SoundProvider';
export type { SoundName } from './sound/SoundProvider';
export * from './utils/persian';
export { isRTL } from './utils/rtl';
