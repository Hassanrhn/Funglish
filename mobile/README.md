# Funglish mobile: React Native design system

Expo (SDK 58), React Native 0.88, TypeScript. This folder holds the **design system only**: tokens, theme, components, icons, characters and sounds. Product screens come next.

```
mobile/
├── App.tsx                  dev entry: loads Peyda, wraps <SoundProvider>, shows the catalog
├── app.json                 RTL forced (expo-localization), fonts, audio, mic permission text
├── metro.config.js          lets Metro read ../assets (one copy of fonts and sounds for web and app)
├── scripts/characters.mjs   assets/characters/*.svg → src/characters/art.generated.tsx
└── src/
    ├── index.ts             public API: import { Button, Text, tokens … } from './src'
    ├── theme/               tokens.ts (GENERATED from design-system/tokens), fonts, aliases
    ├── components/          one file per component (list below)
    ├── icons/Icon.tsx       original two-tone icon set (react-native-svg)
    ├── characters/          <Character name="bean|bloom|peak" />
    ├── sound/               <SoundProvider>, useSound(): correct, incorrect, 5-in-a-row, lesson complete
    ├── utils/               persian.ts (digits, numbers, Toman, timer), rtl.ts
    └── catalog/Catalog.tsx  developer gallery of every component (not a product screen)
```

## Run

```bash
cd mobile && npm install
npm run web          # catalog in the browser
npm start            # Expo Go / dev build (scan the QR code)
npm run typecheck
npm run tokens       # after editing design-system/tokens/*.json
```

## Rules the code follows

- **Tokens only.** Components read `component.*` / `color.*` / `space.*` from `src/theme`. That file is generated from the same JSON as the web CSS, so web and app can't drift. No hex values in components (except the character art palette, which is a token group too).
- **RTL.** Use logical styles (`start`/`end`, `marginStart`); `flexDirection: 'row'` already runs right-to-left. English learning content uses `latin` (Text) or `direction: 'ltr'` (word rows), so sentences read correctly.
- **Persian digits.** RN can't switch on Peyda's `ss02` digits on iOS, so `<Text>` converts digits in string children automatically. Use `formatNumber` / `formatFraction` / `formatToman` for values.
- **Fonts.** Each Peyda weight is its own family (`Peyda-Bold` …), which is the only reliable way on Android. Load them once with `usePeydaFonts()`.
- **Performance.** `memo` on every component. Animations use the native driver: the progress fill slides with `translateX` instead of animating width. The 3D press is a style switch, with no animation and no layout shift. Sound players are created once and reused.
- **Accessibility.** Roles, labels and states on every control (`radio` for options, `progressbar` with values, `tab`/`tablist`). Icon-only buttons require a `label`. Result sheets are live regions.

## Components (Figma "Components" section → code)

| Figma component | Code | Notes |
|---|---|---|
| Button | `Button` | `variant` primary · secondary · ghost; `tone` default · error · warning · success · blue · purple · pink · neutral; `size` sm · md · lg; `loading`, `active`, `disabled`; `iconLeft` / `iconRight` (physical sides); `iconOnly` (square, label is spoken); `tint` |
| Icons, Volume | `Icon`, `IconButton`, `SoundToggle` | original artwork, 72 icons: the Figma-kit shapes, illustrations that replace emoji (faces, family, food, transport, books, celebrate …), `alert`, and the Google / Apple marks for social sign-in; line icons chevron · chevronDown · chevronUp · eye · eyeOff · mail · edit for forms and lists |
| Header Counter | `StatChip` | streak, xp, heart, gem, inactive |
| Context Bar (Map/Lesson/Prize/Popup/Headline) | `ContextBar` | one component, five arrangements |
| Progress Bar (0–100%, with text) | `ProgressBar` | animated (320ms ease-out, `progressBar.fillDuration/fillEasing`), highlight stripe, RTL fill |
| Progress Ring | `ProgressRing` | also wraps the active path node |
| Bottom Nav, Bottom Nav Button, Menu | `TabBar`, `TabButton` | icon tabs with an active square |
| Bottom Nav (Action, Unavailable, Success …) | `LessonFooter` | idle, ready, correct, warning (amber: accepted but pay attention), incorrect, detail text |
| Word, Word Selection, Answer | `WordChip`, `SentenceBuilder` | placeholders keep the bank stable |
| Question Word, Question, Tooltip line | `QuestionWord`, `QuestionPrompt`, `SpeechBubble` | dotted underline, new word highlighted |
| (web) Option card | `OptionCard` | pop / shake feedback |
| Record Audio | `RecordButton` | animated waveform |
| Section Header | `SectionHeader` | unit themes: orange, green, blue, purple |
| Level, Level Icon | `LevelNode` | locked, active (+ring, pulses 1 → 1.05 over 1.6s; off with Reduce Motion), complete, gold; 6 kinds, each with its own colour (`component.levelNode.kind.*`); `theme` (unit) or `color` (subject, any `color.lesson.*`: orange, blue, purple, pink, green, navy, red, amber, lime) |
| Start Tooltip, Tooltip | `LessonTooltip`, `StartBubble`, `Arrow` | `arrow` up (default) · down · none; `locked` |
| Chests | `Chest` | bronze, silver, gold × open |
| Tasks, Special Task | `QuestCard`, `ChallengeCard` | grouped placement (top, middle, bottom) |
| Day Tracker, Check | `DayTracker`, `DayDot` | done, frozen, empty |
| Proficiency Bar | `ProficiencyBars` | levels 0–4 |
| Component 1 (stat tiles) | `StatCard`, `StatGrid` | |
| Friend Streaks | `FriendStreaks`, `Avatar` | |
| Flag, Flag Selection, Selected Language | `CourseFlag`, `CourseTile`, `CourseRow` | English US / UK + "add course" |
| "Why are you learning?" picture tiles | `ChoiceTile`, `ChoiceGrid` | single / multiple select, 2 columns, short last row keeps widths |
| Header (Padding true/false), HR | `ScreenHeader` (`inset`), `Divider` (`label`) | |
| Input (Duolingo-style login field) | `Input` | default · focus · filled · `actionLabel` (e.g. «فراموش کردی؟») · `error` + message · `disabled`; `latin` for English; `prefix` (country / area code, e.g. "+98", split by a vertical line) |
| OTP code | `OtpInput` | row of square cells, LTR; empty · focus · filled · `error` · `disabled`; SMS autofill and paste; `onComplete` |
| Input extras | `Input` | `icon` (leading, e.g. 'mail') · `revealable` (password eye) · `helper` (neutral text) |
| Textarea | `TextArea` | input states, min 120 high, `maxLength` + `showCount`, `error`, `helper`, `icon` |
| Select | `Select` | input skin + chevron; `options`, `value`, `onChange`, `icon`, `label`, `error`, `disabled`; menu under the field |
| Switch | `Switch` | on (brand orange) · off · `disabled`; thumb slides to the end side |
| Checkbox | `Checkbox` | empty · checked (orange + white tick) · `error` · `disabled`; `label` |
| List row | `ListRow`, `ListGroup` | `icon`/`leading`, `description`, `value`, `end` chevron · check · delete · none · any node (Switch); `selected`, `danger`, `disabled` |
| FAQ | `Accordion` | closed · open (orange border), `defaultOpen` |
| Confirm dialog | `Modal` | `title`, `message`, `media`, `confirmLabel`, `cancelLabel`, `tone` default · error |
| Bottom sheet | `BottomSheet` | handle, `title`, close or `meta`, children; tap the scrim to close |
| Streak calendar | `StreakCalendar` | week from Saturday, Persian digits; streak · today · future; `onPrev` / `onNext` |
| Audio option | `AudioOption` | default · selected · correct · incorrect · `disabled`; `playing` moves the wave (off with Reduce Motion) |
| Social sign-in | `Button variant="secondary" iconLeft="google" \| "apple" \| "phone"` | brand marks keep their own colours |
| (web) Badge | `Badge` | |

Left out on purpose: **Phone** (it's a device frame, not UI). Duolingo's owl, "Duo Pro" and its characters are replaced by Funglish's own icons (`pro`) and characters.
