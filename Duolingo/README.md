# Duolingo UX and design analysis

**Research basis:** 258 numbered iOS captures (48–305), labeled December 2025, in the supplied [Figma mood board](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36723).

## 1. Product structure and core loop

The strongest pattern is the separation of **what to do now** from **why to come back**. During a task, a prompt directs one action. Feedback helps the learner interpret the result. Progress, rewards and reminders become prominent at transitions between activities.

- **Orient.** The learning path uses a unit header, a visibly active node, and muted locked nodes. A contextual panel names the activity and offers a next action. Course, section and unit views support both a guided next step and orientation within a larger curriculum.
- **Act.** A compact prompt and a dedicated response area organize the exercise. Choice-based questions make the selected state visible before checking. Matching can evaluate a pair immediately because the two-tap action already expresses a complete answer.
- **Understand.** Correct and incorrect results combine text with a color and icon. A wrong answer can show a correction, meaning or explanation. Notifications, scoring and next actions differ by format.
- **Close.** Completion summarizes XP, accuracy and time as separate measures. It may lead into goal-setting, a streak milestone, another activity or an optional offer. Those are separate decisions from answering the question.

### Research boundaries

This is a qualitative walkthrough of the supplied iOS reference set. The board contains language lessons, stories, radio, conversation and roleplay, as well as examples from math, chess and music. Captures document visible UI and state order. Animation timing, sound, experiment results, internal scoring, retention effects and other platform versions remain unverified. Behavioral explanations below are design hypotheses.

**Evidence anchors:** [48, first result](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36724) · [71, learning path](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36747) · [90, image selection](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36766).

## 2. Psychology and gamification

### Motivation patterns

- **Competence before commitment.** The early lesson result and first streak precede further commitments such as a widget or account creation. A demonstrated gain may make another step feel worthwhile. Stacking requests after a win may also interrupt momentum.
- **Small commitments.** Day goals, a visible next node and short tasks make the next step concrete. Streak milestones may help users build a routine. A broken streak or an urgent prompt can also make a learner feel pressure after a missed day.
- **Recovery and autonomy.** Replay, hints, review, optional offers and speech alternatives create places to continue with less friction. Advanced trials and timers can make practice feel more challenging. Learners need a route back to ordinary practice.
- **Social motivation.** Friend milestones, cooperative quests and leaderboards offer different goals. Cooperation makes progress shared. Rank frames progress relative to others and can shift attention toward point accumulation.

### What the mechanics communicate

| Mechanic | Signal | Benefit and trade-off |
|---|---|---|
| Lesson bar and path node | Current progress and next available step | Clear orientation. A locked path requires a clear unlock condition. |
| XP, accuracy and time | Activity, response quality and pace | Separate metrics prevent a single number from carrying all meanings. Speed can reward rushing. |
| Streak, target and Freeze | Continuity, commitment and protection | Makes regularity visible. Loss framing and currency costs can create pressure. |
| Gems, chests and timed offers | Rewards, balance, eligibility and urgency | Give milestones tangible value. Unclear spending terms add friction. |
| Quests, friends and league rank | Personal goal, cooperation or relative rank | Support different motivations. Comparison and notifications can feel intrusive. |
| Combo, review and Legendary | Momentum, practice and optional challenge | Supports repeat play. Keep scores distinct from mastery. |

**Evidence:** captures 48–56, 71–81, 118–132, 133–148, 174–183, 223–229.

## 3. Tone of voice and UX writing

| Moment | Observed structure | Writing implication |
|---|---|---|
| Exercise prompt | Short instruction tied to the response format | Start with the requested action. Name the object or selection count when needed. |
| CTA | One prominent verb; details appear in nearby copy | Use different labels for checking, continuing, claiming and retrying because they produce different outcomes. |
| Answer feedback | Verdict, then correction or meaning, then the next action | Put the explanation near the mistake. Separate the verdict from the reason. |
| New vocabulary or harder item | Short cue changes expectations without replacing the question | Describe the task. Avoid making a judgment about the learner. |
| Account error | Field-level error plus an actionable suggestion | Keep what the user typed. Present any suggested change for confirmation. |
| Celebration and reminders | Expressive headline, supporting detail, visible numbers | Use playfulness in the emotional line. Keep metrics, permissions and costs literal. |
| Optional mode or offer | Primary invitation and a deferral or exit | State the benefit, requirements and consequences clearly. |

**Voice shifts by job.** Lessons use instructional language. Characters use conversational or exaggerated language. Results use playful praise. Errors and account flows rely more on literal copy. The hierarchy often moves from headline to explanation to action.

**Funglish translation test.** Put Persian instructions in natural RTL reading order and isolate English answers and examples as LTR. Keep optional help discoverable near the task. Write separate recovery strings for a wrong answer, unavailable microphone, malformed field and network error.

**Evidence:** captures 49–70, 90–107, 118–129, 188–193, 224–229.

## 4. Input types and state behavior

| Input family | Observed behavior | Details to document in a component spec |
|---|---|---|
| Text, email, password and numeric | Blank, filled, validated and invalid examples. Password reveal and a suggested email correction appear. | Persistent field name, keyboard type, helper text, input retention, password visibility and local error recovery. |
| Single choice and binary | Text, picture or true/false tiles separate browse, selection and result. | Focus, selected, disabled, checked and correct/incorrect. State must be understandable without hue. |
| Multi-select | Select a stated number of heard words. | Count selected, ready state, uncheck affordance, checked and partial result policy. |
| Token bank | Tokens move into an answer line and leave slots behind. | Maintain identity for duplicate words. Make removal and reordering usable by touch and keyboard. |
| Pair matching | One choice per side, correct pairs settle, wrong pairs are recoverable. | Identify both columns, show pending selection and announce match status. Preserve completed pairs. |
| Audio and microphone | Replay, waveforms, tap to speak/send and alternate routes are shown. | Distinguish idle, playing, recording, processing and unavailable. Clarify capture and give a skip or typed route where suitable. |
| Game-specific controls | Grid selection, object drag, keys and note timing in other subjects. | Preserve selection, feedback and restoration semantics. Provide an accessible alternative when a gesture is essential. |

**Evidence:** captures 57–69, 90–120, 150–172, 201–218, 248–268 and 286–305.

## 5. Exercise taxonomy and instructional design

| Format | Learner job | Feedback that fits |
|---|---|---|
| Image or translation recognition | Choose the meaning of a term or phrase | Name the correct concept or contrast the confusing alternatives. |
| Sound discrimination and multi-select | Notice a sound, syllable or set of words | Offer replay and a slower version when appropriate. Keep transcripts optional in a listening assessment. |
| Cloze and missing phrase | Complete a sentence using the surrounding context | Explain why the selected word or construction fits that context. |
| Word-bank translation and sentence order | Assemble a response in sequence | Show the affected word or order. Allow changes before checking. |
| Matching | Associate related words or sound and meaning | Give local feedback after each pair. A mismatch should be cheap to undo. |
| True/false and dialogue comprehension | Interpret what a speaker or story said | Point back to the relevant line. Avoid distractors based on trivial parsing. |
| Typed or spoken production | Retrieve or construct a response with fewer cues | Distinguish meaning, grammar and pronunciation in the feedback. Recognize valid variants in product scoring. |
| Conversation and roleplay | Apply language in a situation | Place translation and review beside the relevant turn. Include a practical improvement. |

Scaffolding changes the difficulty of the same learning objective. Selecting an image asks for recognition. Assembling a sentence adds syntax. Writing or speaking adds retrieval and production. Keep that distinction when interpreting success rates across formats.

**Evidence:** captures 82–120, 142–172, 184–242.

## 6. Visual system and interaction design

- **Surface and hierarchy.** Many routine tasks use light surfaces, rounded outlines, prominent headings and a visually distinct primary action. Fewer competing blocks make the prompt and response feel related. Dark, saturated surfaces appear in select premium and special-event sequences.
- **Color roles.** The board uses different intensity for selected, verified, locked and promotional states. Green and red carry correctness in many sequences. Course and feature color can also encode context. Shape, label and icon help disambiguate these roles.
- **Touch affordance.** Filled and outlined buttons have a visible lower edge. Selected tiles change border and fill. Progress, locked nodes and overlays also signal which actions can happen now.
- **State boundaries.** Bottom sheets typically preserve the parent context. Dedicated celebration or call scenes shift attention to a new phase. A predictable close action matters when the learner may need to return.
- **Data hierarchy.** Result metrics can be scanned independently because each value has a label, unit or icon. A progress indicator gains meaning when the denominator or next milestone is visible.
- **Accessibility questions.** The supplied images cannot establish contrast across all states, hit-target size, screen-reader behavior, keyboard focus or reduced-motion coverage. A product review should test these directly.

**Funglish application.** Use the structural pattern with Funglish tokens, type and component geometry. Establish an explicit style for selected, checked, error and locked states before using course colors. Audit real controls at narrow widths, in both reading directions and with reduced motion.

**Evidence:** captures 71–98, 120–140, 175–193, 228–245 and 259–305.

## 7. Motion, sound and interaction feedback

The screenshots show sequences such as selection into check, results with star or particle overlays, playback waveforms, turn changes and game hit or miss states. Treat them as evidence of state changes. Timing and actual audio require recording or prototype evidence.

| Moment | Observable signal | Practical specification |
|---|---|---|
| Tap and selection | Pressable depth, border and fill change | Provide immediate acknowledgment; keep hit areas and layout stable. |
| Check and result | Correct or incorrect tile, feedback area, new CTA | Keep result visible long enough to read. Provide a static equivalent. |
| Progress and combo | Filled bar, number or event label | Update the value with the state. Keep combo emphasis from interrupting the exercise. |
| Audio and speaking | Waveforms, microphone and send affordances, changed state | Animate only while active. Make pause, stop and unavailable states explicit. |
| Goal and celebration | Trophy, character pose, particles or large number | Reserve celebration for meaningful events; allow progress without waiting for animation. |
| Overlays and mode changes | Sheet, scrim or different full surface | Preserve focus, return path and background context. Confirm reduced-motion behavior. |

**Sound design questions.** Prompt audio carries learning content. Feedback audio can reinforce a result. Test their controls separately so optional feedback can be muted while intentional listening remains available. Talkback and VoiceOver also need a clear announcement when content or state changes.

**Evidence:** captures 93–120, 126–132, 162–183, 185–204 and 292–305.

## 8. Characters, expression and environment

| Role in the experience | Setting | Expression or state cue | Design implication |
|---|---|---|---|
| Guide and habit companion | Empty or neutral surface, speech bubble, streak object | Curious, encouraging, proud | Let the character direct attention toward the next action. |
| Dialogue partner | Lesson bubble, call interface, restaurant roleplay | Listening, speaking, reacting | Keep the active speaker and turn state explicit through labels and controls. |
| Host or narrator | Radio desk, microphone, chapter/story context | Attentive, expressive, conversational | A setting can establish the purpose of the task. Keep decorative detail away from controls. |
| Coach or opponent | Chess tile, board or challenge scene | Thinking, confident, surprised, disappointed | Show the event outcome through words and game state. Expressions add personality. |
| Celebrator | Result, trophy, streak or achievement scene | Exaggerated joy, proud stance or animated pose | Separate celebration from the underlying measure of progress. |
| Recovery cue | Error explanation, retry or placement result | Concerned, neutral or supportive | Give the learner an actionable next step. Avoid making the learner feel responsible for the character's mood. |

**Funglish use.** Develop an expression matrix around original characters. Assign a task, pose, intensity and example line to neutral, thinking, attentive, speaking, retry, proud and celebrate states. Keep speech or instructions available as accessible text. Treat costumes, a room or props as context when they improve comprehension.

**Evidence:** captures 48–56, 82–119, 133–149, 162–222 and 261–282.

## 9. Practical implications and open questions

### Component priorities for Funglish

1. **Foundation.** Define the question anatomy and stable actions. Specify prompt, selected response, check state, result, correction and next action.
2. **Reusable response controls.** Cover single and multiple choice, image cards, typing, word chips, pair matching and playback. Treat opt-out and recoverable error as states with their own copy.
3. **Feedback and character expression.** Pair a short instruction or correction with an original character pose where it adds meaning. Make feedback legible without color, audio or motion.
4. **Progress and reward.** Keep lesson progress, goal, XP and accuracy distinct. Label currencies and costs explicitly. Test welcome-back copy after missed practice.
5. **Context-rich learning.** Use dialogue turns, optional translations and structured review before evaluating more demanding environments such as calls or roleplay.

### Questions worth testing

| Question | What to observe |
|---|---|
| Can learners identify the task and next action quickly? | First-tap accuracy, time to begin, misunderstanding of selection count. |
| Does feedback help the learner recover? | Retry success, explanation opens, repeated errors on the same form. |
| Do goals and streak copy feel supportive? | Self-reported pressure and return after a missed day. Compare against a neutral goal prompt. |
| Can users participate with audio, speech or motion off? | Task completion with muted feedback, unavailable microphone, reduced motion and keyboard-only input. |
| Does a character scene clarify context? | Comprehension of speaker, setting and objective with and without the illustration. |

**Interpretation:** Measure these in Funglish with Persian-speaking learners. The board can motivate a hypothesis and help specify what to test. It provides no evidence of Funglish learner outcomes.

## 10. Board coverage and evidence index

The index follows the order of the numbered captures. Links open the first capture in each sequence.

| Captures | Observed sequence |
|---|---|
| [48–64](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36724) | First result, streak, goals, widget and profile fields |
| [65–81](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36741) | Password, contacts, protection, social milestones and sections |
| [82–98](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36758) | Guidebook, vocabulary image choice, cloze and sound discrimination |
| [99–115](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36775) | Hints, word bank, speaking, matching and spoken translation |
| [116–132](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36792) | Hard exercise, combo effects, explanations, report/share, score and reward |
| [133–149](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36809) | Streaks, friend quests, ranking, timed review and story entry |
| [150–166](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36826) | Stories, binary questions, missing phrases, sentence order and radio matching |
| [167–183](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36843) | Radio comprehension, multi-select, summary and Legendary |
| [184–200](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36860) | Video call, rating, turn review and contextual adventure |
| [201–217](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36877) | Speaking/send states, roleplay, translation and typed reply |
| [218–234](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36894) | Roleplay correction, result, placement, recovery and course selector |
| [235–251](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36911) | Course placement, image vocabulary and math ratio questions |
| [252–268](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36928) | Numeric checking, object manipulation, chess tutorial and outcome |
| [269–285](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36945) | Opponents, game turns, timers, match statistics and math paths |
| [286–302](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36962) | Math-path outcome, music course, note selection and rhythm |
| [303–305](https://www.figma.com/design/KeDxWabpGi854Qb9iY5PMr/Funglish?node-id=372-36979) | Music feedback, misses and combos |
