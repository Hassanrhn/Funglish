# Product Designer & Front-end Documentation

The working guide for everyone who designs or builds Funglish screens. The live version is the **Product Designer & Front-end Documentation** page in the design system sidebar (`design-system/index.html`, or the single-file `design-system/design-system-preview.html`).

## 1. How work flows

```
Figma (design)  →  tokens/*.tokens.json  →  build-tokens  →  web CSS vars  +  React Native theme
                                                           →  components (web: css/components.css · app: mobile/src/components)
                                                           →  design-system page (one sidebar page per component)
```

- Designers own **Figma** and the **semantic decisions** (which colour means what, which states exist).
- Front-end owns **tokens, components and the design-system page**, and keeps web and app in step.
- A change is done only when the token, the web component, the RN component, the catalog, and the design-system page all agree.

## 2. Foundations

| Topic | Rule |
|---|---|
| Direction | Persian UI is right-to-left. English learning content, phone numbers and OTP codes are left-to-right. |
| Numbers | Always shown in Persian digits (web: `toPersianDigits`; app: `<Text>` converts automatically). Convert back with `toLatinDigits` before sending to an API. |
| Font | Peyda only (weights 400/500/700/800). |
| Theme | Light mode only. |
| Grid & spacing | 4/8/12 steps: `space.4 … space.64`. |
| Corners | Buttons and inputs: 12px (`radius.md`), Duolingo-like, never pill-shaped. Cards/tiles: 16px. Sheets: 24px. |
| Depth | Pressable things sit on a darker bottom edge (`depth.sm/md/lg`) that collapses when pressed. |

### Colour meaning (never mix these up)

| Colour | Token | Meaning |
|---|---|---|
| Orange `#FF6D00` | `color.brand.primary` | Brand, main action, **active/focused** state (active buttons, focused inputs, selected tabs/tiles) |
| Green | `color.feedback.correct` | Correct answer, success |
| Amber `#FF9600` | `color.feedback.warning-strong` | Warning / pay attention (accepted with a small mistake) |
| Red | `color.feedback.incorrect` | Wrong answer, error |
| Grey | `color.bg.disabled`, `color.text.disabled` | Disabled, locked |

## 3. Tokens

Three layers in `design-system/tokens/`:

1. **primitives**: raw values (`color.orange.600`, `space.16`, `radius.md`).
2. **semantic**: meaning (`color.brand.primary`, `color.text.secondary`, `color.feedback.correct`).
3. **components**: one token per component property (`button.md.height`, `input.border-focus`).

Rules: component tokens point at semantic tokens for colour and type, and only at radius/space/depth/border-width/duration/easing primitives otherwise (the build fails if not). No hard-coded values in CSS or RN styles.

Naming: `component.part-state` in kebab-case in JSON and CSS (`--input-border-focus`), camelCase in RN (`component.input.borderFocus`).

```bash
node design-system/scripts/build-tokens.mjs      # after any token change
python3 design-system/scripts/build-preview.py   # rebuild the single-file page
```

## 4. Components and states

| Component | States / options | Web | React Native |
|---|---|---|---|
| Button | size sm·md·lg; variant primary·secondary·ghost; tone default·error·warning·success; default·active (brand, pressed)·loading·disabled; icon left/right | `.btn .btn--sm .btn--secondary .btn--error .is-active .is-loading [disabled] .btn__icon` | `<Button size variant tone active loading disabled iconLeft iconRight />` |
| Input | default·focus (orange)·filled·trailing action·error + message·disabled; always a placeholder | `.field .is-focus .is-error .is-disabled .field__action .field-msg` | `<Input placeholder actionLabel error disabled latin />` |
| Phone input | country / area code + vertical divider, LTR | `.field--prefix .field__prefix` | `<Input prefix="+98" />` |
| OTP | square cells, LTR; empty·focus·filled·error·disabled; paste & SMS autofill | `.otp .otp.is-error .otp.is-disabled` | `<OtpInput length value onChange onComplete error />` |
| Social sign-in | Google, Apple, phone; brand marks keep their colours | `.btn--secondary` + `.btn__icon--brand` | `<Button variant="secondary" iconLeft="google" />` |
| Feedback / lesson footer | correct·warning·incorrect | `.feedback-sheet--correct/--warning/--incorrect`, `.lesson-footer.is-*` | `<LessonFooter state="correct·warning·incorrect" />` |
| Lesson tooltip | arrow up·down·none; locked | `.tooltip .tooltip--down .tooltip--no-arrow .is-locked` | `<LessonTooltip arrow="up·down·none" locked />` |
| Path node | locked·active (+ring)·complete·gold; 6 kinds, each with its own colour (`level-node.kind.*`); subject colour from `color.lesson.*` (all ≥3:1 with the white glyph); 4 unit themes. Precedence: subject > unit theme > kind | `.level-node .kind-* .lesson-* .theme-* .is-locked .is-gold .level-ring` | `<LevelNode state kind color theme progress />` |
| Button (more) | tones blue·purple·pink (lesson palette) and neutral («انصراف»); icon-only square `btn--icon` (needs a label) | `.btn--blue .btn--purple .btn--pink .btn--neutral .btn--icon` | `<Button tone="blue" />`, `<Button iconOnly iconLeft="plus" label="افزودن" />` |
| Input (more) | leading icon, password eye, neutral helper text, label | `.field__icon .field__toggle .field-msg--help .field-label` | `<Input icon="mail" revealable helper />` |
| Textarea | all input states, from 120 high, counter | `.field--area .field__counter` | `<TextArea maxLength showCount error helper />` |
| Select | input skin + chevron; default·filled·icon·label·error·disabled·open (menu) | `.select .field--select .select__menu` | `<Select options value onChange />` |
| Switch | on (orange)·off·disabled; applies at once | `.switch` (+ `role="switch"`) | `<Switch value onValueChange />` |
| Checkbox | empty·checked (orange + tick)·error·disabled | `.checkbox .checkbox__box` | `<Checkbox checked onChange label />` |
| List row | lead icon; end chevron·tick·switch·value·delete; selected·danger·disabled; groups with a title | `.list .list__title .list-row .is-selected .is-danger` | `<ListGroup><ListRow /></ListGroup>` |
| Accordion (FAQ) | closed·open (orange border) | `<details class="accordion">` | `<Accordion question answer />` |
| Modal | default·destructive (red confirm)·with picture; cancel = secondary neutral | `.scrim .modal .modal__actions` | `<Modal visible title message tone />` |
| Bottom sheet | handle, title, close/meta, one primary action; avatar picker, hearts refill, course switch | `.bottom-sheet .avatar-picker .hearts-row .course-switch` | `<BottomSheet visible title onClose />` |
| Streak calendar | week starts Saturday, Persian digits; streak·today·future | `.calendar .calendar__day.is-streak/.is-today/.is-future` | `<StreakCalendar startWeekday days streakDays today />` |
| Audio option | default·playing·selected·correct·incorrect·disabled; pairs with word cards | `.option-card.audio-option .is-playing` | `<AudioOption state playing />` |

Every other component (option card, progress, stats, tab bar, word chips, quests, chests …) and the patterns (settings screen, account forms) has its own sidebar page with a live demo, token table, HTML and RN code.

## 5. Assets (icons, illustrations, characters)

- Icons: 24×24 frame, named in camelCase (`streak`, `bookOpen`). Source of truth: `mobile/src/icons/Icon.tsx`; SVG copies in `assets/icons/` (exported by `design-system/scripts/export-icons.cjs`).
- Illustrations (when supplied): `assets/illustrations/<group>/<name>.svg`. Characters: `assets/characters/` (poses in `poses/`).
- Supplied artwork is used **byte-for-byte**: no redrawing, no re-colouring unless the designer asks for a brand-colour version.
- Only original or properly licensed artwork goes in the repo. Assets copied from another product (for example Duolingo's icons, mascots or illustrations) are not used.
- No emoji in the UI. If an icon is missing, draw it in the set's style (flat, two-tone, rounded, token colours).

## 5b. Motion and weight

| Interaction | Token | Value |
|---|---|---|
| Button / tile press (face drops onto the depth edge) | `button.press-duration` → `duration.press` | 180ms, `easing.standard` |
| Progress bar fill, node unlock | `progress-bar.fill-duration`, `level-node.unlock-duration` → `duration.unlock` | 320ms, `easing.ease-out` |
| Active path node pulse ("start here") | `level-node.pulse-duration`, `level-node.pulse-scale` | 1600ms loop, scale 1 → 1.05 |

- Only the active node pulses; the pulse stops while pressed and when Reduce Motion is on (CSS `prefers-reduced-motion`, RN `AccessibilityInfo.isReduceMotionEnabled`).
- Headings h1/h2 and button labels use weight 800 (ExtraBold); h3 uses 700.

## 6. Accessibility

- Text contrast at least 4.5:1 (3:1 for large text and icons). Don't put coloured glyphs on coloured nodes (white glyphs on path nodes).
- Touch targets at least 44×44.
- Every icon-only button has a label (`aria-label` / `accessibilityLabel`). Errors are announced (`role="alert"` / `accessibilityLiveRegion`).
- Respect reduced motion; sounds can be muted.

## 7. Designer handoff checklist

- [ ] Every state is drawn: default, active, loading, disabled, error (and warning/success where relevant).
- [ ] Only existing tokens are used; new values are proposed as tokens, with their meaning.
- [ ] RTL layout checked; LTR content (English, numbers in inputs) marked.
- [ ] Placeholders written for every input; copy in Persian with Persian digits.
- [ ] Icons/illustrations exported as SVG, 24×24 for icons, named, original or licensed.

## 8. Front-end checklist (per pull request)

- [ ] Tokens added/changed in JSON, `build-tokens` run.
- [ ] Web CSS uses only `var(--…)`; RN uses only `component.*` / `color.*` from `../theme`.
- [ ] Design-system page updated: demo of every state, token table, HTML + RN code.
- [ ] RN catalog shows every state; `npx tsc --noEmit` passes.
- [ ] `build-preview.py` run; page checked at phone (420px) and desktop widths with no console errors.

## 9. Progress log

What the design system holds today, newest first. Each step is a commit on `main`.

| Step | What was added |
|---|---|
| Learning experience | Review of the Duolingo reference board (258 screens, see `Duolingo/` and `docs/learning-experience.md`). New pages: voice & writing, question types (10 formats), answer states (live pair-matching demo), gamification, character states & scenes, design behavior; motion sequences on the motion page. New CSS: cue tag, hint word, cloze, match tiles, selection counter, picture cards, binary choice, speak pad, dialogue turns, combo label, result metric tiles, streak milestone, celebration burst, scenes, flow and timeline |
| Section 2 kit | Switch, checkbox, list rows, FAQ accordion, textarea, select, field icon / password eye / helper, modal, bottom sheet (avatar, hearts, course switch), streak calendar, audio option, lesson-colour and neutral buttons, icon-only buttons; patterns «صفحه‌ی تنظیمات» and «فرم‌های حساب»; 7 new line icons (chevron, chevronDown, chevronUp, eye, eyeOff, mail, edit) |
| Motion & weight | Press 180ms, unlock / progress fill 320ms ease-out, active node pulse (1.6s, 1 → 1.05, off with Reduce Motion); headings and button labels 800 |
| Lesson colours | A colour per lesson kind; subject palette `color.lesson.*` (9 colours, all ≥3:1 with white) |
| Inputs & buttons | 12px corners, orange focus border; this guide; screenshots moved to `docs/screenshots/` |
| Feedback & sign-in | Brand-coloured active buttons, tooltip arrows (up / down / none), warning feedback, phone-prefix and OTP inputs, social sign-in, icons instead of emoji |
| One page per component | Buttons: 3 sizes × 3 variants × 4 tones × 4 states; Duolingo-style inputs; every element its own sidebar page |
| Foundations | Tokens (primitives → semantic → components), Peyda font, sounds, React Native library, characters (Bean, Bloom, Fan, Peak), icon set, mood board |

Not imported from the Figma kits: third-party illustrations, flags, planet/league art and Duolingo artwork. Elements are rebuilt in Funglish style (orange brand, Peyda, RTL, 12px corners, depth edges) with original icons.
