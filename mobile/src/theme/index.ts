import { tokens } from './tokens';

export { tokens } from './tokens';
export type { Tokens } from './tokens';
export { usePeydaFonts, fontFamily, peydaFonts } from './fonts';
export type { FontWeightName } from './fonts';

/** Short aliases for the layers components use most. Values come only from tokens.ts. */
export const color = tokens.color;
export const space = tokens.space;
export const radius = tokens.radius;
export const depth = tokens.depth;
export const typography = tokens.typography;
export const motion = { duration: tokens.duration, easing: tokens.easing };
export const component = {
  button: tokens.button,
  iconButton: tokens.iconButton,
  optionCard: tokens.optionCard,
  progressBar: tokens.progressBar,
  input: tokens.input,
  feedbackSheet: tokens.feedbackSheet,
  statChip: tokens.statChip,
  badge: tokens.badge,
  wordChip: tokens.wordChip,
  answerLine: tokens.answerLine,
  contextBar: tokens.contextBar,
  tabBar: tokens.tabBar,
  levelNode: tokens.levelNode,
  sectionHeader: tokens.sectionHeader,
  tooltip: tokens.tooltip,
  questCard: tokens.questCard,
  challengeCard: tokens.challengeCard,
  statCard: tokens.statCard,
  dayTracker: tokens.dayTracker,
  progressRing: tokens.progressRing,
  speechBubble: tokens.speechBubble,
  courseTile: tokens.courseTile,
  avatar: tokens.avatar,
  recordButton: tokens.recordButton,
  choiceTile: tokens.choiceTile,
  screenHeader: tokens.screenHeader,
  switch: tokens.switch,
  checkbox: tokens.checkbox,
  listRow: tokens.listRow,
  accordion: tokens.accordion,
  textarea: tokens.textarea,
  select: tokens.select,
  modal: tokens.modal,
  bottomSheet: tokens.bottomSheet,
  calendar: tokens.calendar,
  audioOption: tokens.audioOption,
};

export type TypographyVariant = keyof typeof tokens.typography;
export type UnitTheme = keyof typeof tokens.color.unit;
