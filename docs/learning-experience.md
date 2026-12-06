# Learning experience guidelines

What we took from the Duolingo reference board and how Funglish applies it. Read this together with [`Duolingo/README.md`](../Duolingo/README.md) (the full research report) before designing any new screen.

- **Source:** [Figma mood board "Duolingo"](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36723), 258 iOS captures (48–305), December 2025.
- **Design system pages:** group «تجربه‌ی یادگیری» in `design-system/index.html`.
- **Review PDF:** [`docs/reviews/learning-experience-review.pdf`](reviews/learning-experience-review.pdf).

We study patterns, not artwork. No Duolingo illustrations, characters, colours, sounds or copy are imported. Every example is rebuilt with Funglish tokens, Peyda, RTL, 12px corners, depth edges and our own characters (Fan, Vazheh, Ava, Gap).

## 1. Core loop

**Orient → act → understand → close.**

- **During a task:** the screen says only *what to do now*.
- **Between activities:** results, streaks, quests and offers explain *why to come back*. They never interrupt an exercise.

## 2. Tone of voice and UX writing

Page: «لحن و نوشتار» (`voice`).

- **One voice, four traits:** short, clear, kind, and playful only where it fits.
- **Tone by moment:**
  - Instructions are precise.
  - Characters can speak colloquially.
  - Celebrations are joyful.
  - Errors, costs and permissions are literal.
- **One verb per outcome:**

  | Label | When |
  |---|---|
  | بررسی | Check the answer |
  | ادامه | Next |
  | متوجه شدم | After a wrong answer |
  | دریافت امتیاز | Claim a reward |
  | دوباره امتحان کن | Retry |
  | توضیح بده | Explain the answer |
  | الان نمی‌توانم صحبت کنم | Skip speaking |
  | حالا نه | Defer |

  «ادامه» never spends or commits anything.
- **Feedback order:** verdict → correct answer and short reason, next to the mistake → next action.
- **Persian and English together:**
  - Persian instructions run RTL. English is isolated with `dir="ltr"` or `<bdi>`.
  - UI digits are Persian. Digits inside English examples stay Latin.
  - No emoji and no stacked exclamation marks.
  - Wrong answer, unavailable microphone, invalid field and network error each get their own string.
- **No guilt:** after a missed day, say «خوش برگشتی!» and offer a small next step. Never a threat or a countdown.

## 3. Question types

Page: «انواع سؤال» (`question-types`).

Ten formats, each with the learner's job, a difficulty step and the feedback that fits:

1. image choice
2. translation choice
3. cloze
4. word-bank sentence building
5. pair matching
6. listen and multi-select
7. true/false
8. typed answer
9. speaking (always with a skip route)
10. dialogue / roleplay

**Difficulty ladder:** recognition → listening and comprehension → construction → production → application. Don't compare success rates across steps as if they measured the same thing.

**Anatomy of every exercise:**

1. Top bar, with the combo label above the lesson bar.
2. Optional cue tag.
3. One-line instruction.
4. Stimulus.
5. A separate answer area.
6. A fixed footer whose «بررسی» stays disabled until the answer is complete.

## 4. Inputs and answer states

Page: «چرخه‌ی پاسخ» (`answer-states`).

- **Lifecycle:** ready → selected → check → correct / warning / wrong → optional explanation → continue.
- **Never colour alone.** Selected uses an orange edge. Correct has a tick icon and wrong a cross icon. Feedback always includes text.
- **Multi-select** shows a counter («۲ از ۲ انتخاب شد»). «بررسی» enables only when the count is complete.
- **Pair matching:**
  - The learner picks one tile per column.
  - A correct pair pops, then stays faded.
  - A wrong pair shakes and resets with no penalty.
  - Progress is announced with `aria-live`.
- **Word bank:** each chip keeps its identity, including duplicate words. Tapping a chip returns it to its slot. The bank works with the keyboard.
- **Audio has five states:** idle, playing, recording, processing and unavailable. Unavailable always offers typing or skipping.
- **Typed text is kept on error.**

## 5. Gamification

Page: «بازی‌وارسازی» (`gamification`).

- **Each mechanic has one meaning:**
  - XP measures activity.
  - Accuracy measures answer quality.
  - Time is reported only; we award no speed bonus.
  - Proficiency comes only from tests.
- **The lesson result shows three separate tiles:** XP, accuracy and time. The CTA is active immediately, so the learner never waits for the animation.
- **Combo:** a small label above the lesson bar from the 2nd correct answer in a row. It never pauses the lesson.
- **Streak milestone:** one big number, one sentence and one CTA. A freeze is explained simply, with no pressure to buy.
- **Ask after success.** The daily goal, account creation and notifications come only after the first completed lesson. One ask per screen, always with «حالا نه».
- **Costs are literal:** price and balance sit beside every purchase. Leagues are optional, and cooperation is introduced before ranking.

## 6. Motion

Page: «حرکت» (`motion`), section «توالی‌ها».

- **Check → result:**
  1. Press: 180ms.
  2. Feedback sound plays.
  3. The option pops or shakes, and the feedback sheet slides up from the bottom.
  4. The lesson bar fills: 320ms, ease-out.
- **Lesson end:**
  1. The character enters.
  2. The celebration burst plays.
  3. The metric tiles appear one by one, 120ms apart.
- **Rules:**
  - Every result has a static equivalent.
  - Waveforms move only while audio plays or records.
  - Sheets exit downward with `easing.exit`, and focus returns to the control that opened them.
  - Reduce Motion turns off the bursts, bumps, pulses and waves.

## 7. Characters and environment

Page: «حالت‌ها و فضای شخصیت» (`character-states`).

- **Six poses per character, mapped to lesson moments:**

  | Pose | Moment | Intensity |
  |---|---|---|
  | neutral | Guide | Low |
  | thinking | Hard or new item | Low |
  | happy | Correct answer | Medium |
  | oops | Retry | Low |
  | celebrate | Lesson end or record | High |
  | sleepy | Reminder or welcome back | Low |
- **Roles:**
  - Guide: Fan.
  - Vocabulary: Vazheh.
  - Listening and pronunciation: Ava.
  - Dialogue and "oops" moments: Gap.
- **Scenes:**
  - Use light token backgrounds, a simple floor and at most two props from our own icon set.
  - Add a scene only when it clarifies the place or the speaker.
- **Rules:**
  - A character never covers controls.
  - Everything a character says is also available as text.
  - A sad face always comes with a supportive line. The learner is never responsible for a character's mood.

## 8. Design behavior

Page: «رفتار طراحی» (`design-behavior`).

- **One decision per screen.** After a lesson: result → streak (if changed) → quest → one optional offer → path.
- **Value before asks.** First lesson → result → goal → account → notifications. Each ask explains its benefit, and declining is free.
- **Surfaces:**
  - The feedback sheet appears after a check.
  - A bottom sheet keeps the parent screen visible (explanation, share, hints, course switch).
  - A modal is for destructive actions or leaving a lesson.
  - A full screen is for phase changes.
- **Difficulty is announced:** a cue tag («تمرین سخت»), or a character line before a hard section.
- **Recovery routes:**
  - Replay, or replay slower.
  - Tap a word for its meaning.
  - Skip speaking.
  - Wrong items repeat at the end of the lesson.
  - Practice to refill hearts.
  - Confirm before leaving a lesson.
- **Fixed controls:**
  - The primary CTA is full width at the bottom. Close sits at the top right.
  - One primary action per screen.
  - Layout never jumps between states.

## 9. Checklist for every new page

- [ ] Instruction starts with a verb and fits one line.
- [ ] Each CTA label names its outcome.
- [ ] Each state is understandable without colour, sound or motion.
- [ ] «بررسی» is disabled until the answer is complete.
- [ ] Feedback gives the verdict, the correction next to the mistake, then the next action.
- [ ] Optional asks have «حالا نه». Costs and permissions are literal.
- [ ] The screen holds one decision. Rewards come between activities, not during them.
- [ ] Character pose matches the moment, and its line is available as text.
- [ ] English is isolated as LTR inside Persian. UI digits are Persian.
- [ ] Reduce Motion is respected. Touch targets are at least 44×44. It works at 320px.
- [ ] Only Funglish tokens, icons and characters are used. No third-party artwork.
