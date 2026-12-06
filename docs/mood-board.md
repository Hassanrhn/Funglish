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
