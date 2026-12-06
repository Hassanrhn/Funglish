# Mood board: what we take from it

Source: Figma › page **Inprations**. It has three sections: *APP* (screens), *2D design* (illustration and icon style) and *Reference Images* (character cut-outs).
Nearly all of it is Duolingo and other apps. It shows **direction, not material to copy**. This note records the patterns we keep, translated into Funglish terms.

## 1. App patterns (section "APP")

- **Path-based home.** Lessons are stops on a winding path. Each unit has a coloured banner, and chests or rewards sit between the stops. A floating "start" label marks the current stop. → Built as `SectionHeader`, `LevelNode`, `StartBubble`, `LessonTooltip` and `Chest`. Unit colours rotate through the `color.unit.*` tokens.
- **Big-number celebration screens.** "Lesson complete" shows three stat tiles (XP, time, accuracy). Streak screens show "51 days" huge with a week row of ticks. → `StatCard`, `DayTracker`, `ProgressRing`, plus the lesson-complete sound.
- **Dark, saturated reward screens.** Navy or purple backgrounds with glowing items are used *only* for rewards and achievements, so they feel special. → Proposed: a dark "reward" surface for celebration screens only (open question).
- **Quests and challenges as cards** with progress bars and a chest at the end. → `QuestCard` (grouped list), `ChallengeCard`.
- **Profile as a stats dashboard** (streak, XP, league, followers) with achievement badges. → `StatCard`/`StatGrid`, `FriendStreaks`, `Avatar`.
- **One big primary button at the bottom** on every step, with a feedback sheet that slides up on correct or wrong. → `LessonFooter`.

## 2. Illustration and icon style (section "2D design")

- **Chunky 3D-ish objects:** coins, gems, tickets and trophies with a thick darker base. It's the same "depth edge" language our buttons use. → Our `DepthPressable`, `Icon` (two-tone) and `Chest` follow this. Later: 3D league trophies in bronze, silver, gold, sapphire and so on.
- **Sticker sheets:** the mascot in dozens of emotions with short captions ("SO TIRED", "PARTY"). → The expression set in `characters.md`. Stickers can also be a shareable reward.
- **Achievement badges:** hexagons and medals with numbers (7, 14, 30, 100 days). → A future `AchievementBadge` component.
- **Flat, rounded icon set** ("Plump"-style: filled, soft corners, 2 colours). → Matches our `Icon` set.

## 3. Character references (section "Reference Images")

These are perspective studies and cut-outs of mascots in different poses. The lesson for us: a character must read clearly at 40 px and stay "on model" from several angles. Our geometric bodies are chosen partly for that.

## Principles we take away

1. **Play is in the details, not the chrome.** Layout stays calm and white. Colour, depth and motion are spent on the moments that matter: answers, streaks, rewards.
2. **Everything tappable looks pressable.** It has a coloured bottom edge that collapses on press.
3. **Feedback is instant and multi-sensory:** colour, sound and motion together, always the same for the same event.
4. **Numbers are heroes.** Streaks, XP and gems are large, bold and always in Persian digits.
5. **Characters carry the emotion,** so the copy can stay short.

## December board review

The [Duolingo reference page](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36723) contains 258 numbered iOS captures (48–305). These are still images, so motion notes below describe visible states and proposed transitions. The component examples are original Funglish implementations in Persian and English.

### Figma pages

| Page | Elements reviewed | Decision for Funglish |
|---|---|---|
| [Comopnenet](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=0-1) | Component variants, depth edges, states, popup and calendar examples, navigation, flags, task cards, waveform, record control, Section 2 fields and button matrix | Keep the established component classes, token aliases and state hierarchy. Carry the previously reviewed mobile Section 2 component group into the repository. |
| [Page 8](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=229-24514) | Onboarding choices, profile, lesson path and active/locked nodes, question and result, streak, quests, lock view | Keep the existing path, profile and course components. Separate choosing, checking and recovering before composing a lesson. |
| [Case study Doulingo](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=162-16946) | Five DuoTraveler slides on motivation, trip setup, planned lessons, conversation and translation review | Borrow progressive disclosure of context and explanations for the conversation card. Trip scheduling, offline course downloads and live translation are product decisions. |
| [Duolingo](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36723) | Onboarding, paths, language exercises, story/radio, speech, quests, challenge modes, recovery, plus non-language games | Use the detailed sequence review below to identify input, feedback, and reward components that transfer to language learning. |
| [Color](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=159-8164) | Neutral ramps, saturation for action and feedback, decorative course accents | Keep the orange action and selection roles, green correct, red incorrect, amber streak and warning. Pair state colors with text or icons. The reference's blue and green actions have no new brand-token mapping. |
| [Font](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=160-8932) | Peyda weights, label and body hierarchy, headline sizes | Keep Peyda and the existing typography scale. Use short Persian prompts, Persian progress numerals, and `lang="en"` for English content. |
| [Character](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=168-23033) | Flat silhouettes, small faces, simple limbs and distinct poses, earlier plush F | Use the existing Funglish pose SVGs. Fan sets up the task, Vazheh cues vocabulary, Ava supports listening recovery, and Gap celebrates conversation effort. |
| [Inprations](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=158-4707) | Lesson layouts, reward objects, graphic styling, mascot scale and expressions | Reserve color, character emphasis, sound, and motion for a change in state. Keep white surfaces and compact, tactile cards as the baseline. |
| [Last design](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=158-2) | Empty canvas | Use the original [Funglish captures](../Previous%20Designs/) for product history. |

### Numbered reference sequences

| Captures | UI and learner intent | Component response |
|---|---|---|
| 48–64 | First success, XP/accuracy/time, day streak, optional goal, widget offer, account progress, selected/empty/error/password fields | Milestone metrics, neutral goal progress, optional email correction and reversible password reveal. Goals and feedback use explicit labels. Widget and promotional offers remain outside this component pass. |
| 65–81 | Profile success, optional contacts, checkbox lists, streak freeze, congratulations, multicolor path, locked and next sections | Keep switch, checkbox, avatar, bottom sheet, level node, and calendar components. Retain the combined Section 2 catalog view. Permission prompts and social actions require product consent flows. |
| 82–98 | Unit guide, expandable grammar and key phrases, media choices, cloze selection and feedback, listening discrimination | Reuse the accordion and speech bubble patterns. Add image choices, word blanks, and listening controls with availability and transcript options. |
| 99–115 | New-word cue, sentence bank, hint overlay, character reaction, microphone states and fallbacks, pair matching | Add reversible word chips, a vocabulary cue, a typed alternative to speech, and pairs with immediate text feedback. Use Funglish character poses as instructional cues. |
| 116–132 | Round completion, increased difficulty, quick animation, explicit explanations, report/share, lesson completion, score and reward chest | Use short feedback with a clue and retry, optional detail in conversation review, and a compact metric summary. Keep motion finite for success and respect reduced motion. Reward/redemption, reporting, and sharing need actual product data and handlers. |
| 133–149 | Streak milestones, missed/frozen days, friend progress, collaborative quests, leaderboards, optional timed replay, stories | Use labeled goal progress, existing day tracker, quest card, avatar and progress ring. Frame rewards as practice milestones. Timed and social competition remain opt-in product modes. |
| 150–166 | Dialogue in turns, true/false, vocabulary choice, missing phrase, sentence order, narrator, word/audio pairs | Add true/false and cloze variants, an editable sentence bank and a short conversation turn with on-demand meaning. Keep compact answer surfaces and original speaker icons. |
| 167–183 | Audio replay, multi-select, comprehension, high score, challenge entry or defer, gold path and completion | Add a two-word listening exercise with normal and slow playback. Preserve the existing review and gold-node visual states. Wrap completion metrics in a reusable card. |
| 184–200 | Video-call entry/listening/speaking/captions, effort rating, transcript review, character expressions and contextual speech prompts | Keep captions and transcript available in the listening demo. Add a conversation review component for a single exchange. Calls, microphone permissions and 3D locations are separate product work. |
| 201–217 | Tap-to-speak/send and waiting states, optional translation, spoken and typed roleplay responses | Keep the recording-state specimen with an accessible state label. The writing fallback can be checked without hardware. The conversation card exposes translation on request. |
| 218–234 | Roleplay correction, result records, placement tests, incorrect revision, score, course chooser | Show a single helpful next step after an error and offer a retry. Keep established course and proficiency tiles. Placement and progression rules are owned by the app. |
| 235–251 | Course/level choice, placement questions, image vocabulary, quantity diagrams and numeric input | Use the selection pattern and typed-answer family. Preserve neutral, selected, disabled, and feedback states. Numeric math lessons are reference only. |
| 252–268 | Typed answer checked, object manipulation, chess tiles, challenge cards, correct/incorrect cue | Keep input, tile, and progress semantics. The word bank uses taps and keyboard instead of requiring a drag gesture. No subject-specific board was added. |
| 269–285 | Opponent selection, turn feedback, winning and losing expression, shared metrics, path puzzles | Borrow compact status and recoverable feedback. Retain the learner's progress after an error. Real-time ranking, timers, chess, and puzzles require their own product scope. |
| 286–302 | Path outcomes, transitions, music selection, disabled media and keyboard interaction, note/beat feedback | Reuse labeled progress, explicit playback, disabled controls and finite confirmation. Keep the existing layout tokens. Piano and rhythm input are reference only. |
| 303–305 | Beat hit, miss and combo with color, text, pose and motion | Use status text alongside color in answer feedback. Keep any sound or motion supplementary and limit motion for users who request it. |

### Change log for this component pass

| Preview page | Change | Behavior |
|---|---|---|
| `#answer-choice` | Added image selection, true/false, and sentence-blank variants using `option-card`. | Native radio selection supports keyboard controls. “Check” is enabled once a choice is made. A wrong answer shows one cue and keeps the learner free to retry. |
| `#match-pairs` | Added a two-column bilingual pair component. | Same-side taps change the selection. Correct pairs lock, mismatches can be retried, and the result is announced as text. Reset restores every tile. |
| `#word-chip` | Added an interactive sentence bank alongside the existing state examples. | Selecting a word moves it to the left-to-right answer line and leaves a slot in the bank. Selecting it again returns it. The example checks the phrase and provides one hint. |
| `#audio-option` | Added an embedded English prompt, normal and 0.7× speed controls, expandable transcript and a two-choice exercise. | The waveform plays only during the clip. Playback pauses when the catalog page changes. The header mute controls feedback sounds, and the prompt plays only when requested. All audio works offline. |
| `#record` | Added named recording state and an optional written answer using the existing field and accordion. | Record is a UI state demo. The fallback exercises text entry, keyboard focus, feedback and retry without microphone access. |
| `#coach-note` | Added four contextual coach messages and a reusable conversation-turn review. | Uses the existing Fan neutral, Vazheh thinking, Ava oops and Gap celebrate SVGs. The character is supplementary to the instruction. A disclosure reveals the meaning and one speaking tip. |
| `#learning-milestone` | Added lesson-result, practice-goal and review-progress cards. | Each metric has a label and unit. Goal and review bars have an explicit value and accessible range, and text says what remains. Sample values are local to the catalog. |
| `#progress-ring` | Corrected the Persian fraction labels for the progress-ring examples. | Fraction strings use Persian digit conversion and preserve the slash. |
| `#input`, `#textarea`, `#pattern-account` | Added an email correction example and enabled password reveal and textarea counters where the controls are present. | The email suggestion is a visible choice for the sample address. Error text is connected to its field. The 500-character limit is enforced in counted textareas. Account examples stay local. |
| `#mobile-section-2` | Brought the previously reviewed compact component arrangement into `index.html`. | Restores switches and checkboxes, list and FAQ, fields, buttons, dialog and sheet, calendar, audio states, and recording without adding any product screen. |
| Build and styling | Used existing color, motion, typography, radius, depth and spacing tokens. Added `component-demos.js` and bundled the new sample audio with the standalone HTML. | The browser-served and offline catalogs share their source. The build checks for unresolved local assets and module imports. No React Native component API or token values were changed. |

The examples describe intended UX behavior. Learner outcomes such as confidence, willingness to retry, or sustained practice are hypotheses for usability testing. The default motion is brief and tied to a state change. Reduced motion keeps the same outcomes visible through static icons and text.
