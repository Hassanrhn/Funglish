# Funglish characters: study and rules

Source: Figma › page **Character**. The section **Character** has the new characters. The section **Last character** has the earlier plush mascot, kept for reference.

## The current cast

| Code id | Shape | Body colour | Accent (hair / feet) | Face | Pose in the file |
|---|---|---|---|---|---|
| `bean` | Soft rounded blob, wider than tall, slightly tilted | green `#44C67F` | peach tuft on top, orange-red shoes | closed happy eyes (arcs), wide smile | walking, one arm out |
| `bloom` | Six-petal flower or cloud | orange-red `#FF5310` | peach feet | closed, relaxed eyes, small smile | lying or floating, legs kicked back |
| `peak` | Rounded triangle | peach `#FFCF7B` | orange-red bow on top, green shoes | dot eyes, smile | dancing, arms out |

## Names and roles

Names come from the world of language: word, voice and conversation, the three things every lesson practises. Code ids stay in English.

| Code id | Name | Meaning | Role | Personality | Line |
|---|---|---|---|---|---|
| `fan` | فان (Fan) | from "Fun" and the letter F | **host and teacher**, the main character | kind, patient, encouraging; opens lessons, gives hints, talks on home and in notifications | «آماده‌ای؟ امروز فقط پنج دقیقه!» |
| `bean` | واژه (Vazheh) | "word" | vocabulary | curious, energetic; collects new words like stickers | «این یکی رو نداشتم!» |
| `bloom` | آوا (Ava) | "voice, sound" | listening and pronunciation | expressive, sings, loves good pronunciation | «یه بار دیگه، بلندتر!» |
| `peak` | گپ (Gap) | "chat" | conversation and stories | social joker; makes mistakes and laughs, so learners stop fearing them | «اشکال نداره، دوباره!» |

Alternatives if needed: لغت، لهجه، جمله.

## Visual language (common to all three)

These are the rules for drawing new characters so they look like one family:

1. **One simple geometric body.** A blob, a flower, a triangle. Next: a circle, a square, a star or a drop. The body *is* the character. There are no separate head and torso.
2. **Flat fills, no outline on the body.** No gradients and no shading. Depth comes only from two soft cheek circles: white at 20% opacity, sitting under the eyes.
3. **Stick limbs in ink `#343433`.** Round caps and joins, stroke ≈ 8 units on a ~120-unit character (about 6–7% of its height). Arms and legs are single bent lines. Hands are just the rounded end of the line.
4. **Coloured feet.** Small shoe shapes in a *different* palette colour from the body.
5. **One accessory on top.** A tuft, a bow or a leaf, in a third palette colour.
6. **The face is minimal, in the upper-middle of the body.** Eyes are arcs (happy or closed) or dots (alert). The smile is an arc. Strokes are ≈ 4 units, half the limb width.
7. **Strict palette.** Ink, green, orange-red, peach and white (`color.character.*` tokens). All characters share it, so they work together in any scene. The palette is tuned to sit next to brand orange `#FF6D00` without clashing.
8. **Asymmetric poses.** Every character is mid-movement: walking, floating or dancing. None stands straight. That motion is the personality.

## How a character reaches the app

1. Draw it in Figma on the Character page, following the rules above, as one group per pose.
2. Export the group as SVG into `assets/characters/<id>.svg`. Use only palette colours: the converter rejects any other colour.
3. Run `node mobile/scripts/characters.mjs`. This regenerates `mobile/src/characters/art.generated.tsx`.
4. Use it: `<Character name="bean" size={120} animated />`. Options: `flipped` faces the other way, and `animated` adds an idle bounce on the native driver.

## The host: Fan (the F mascot, redrawn flat)

The plush F is the main character. The flat redesign keeps its identity and follows the rules above:

- **Kept:** the long yellow head (the top bar of the F, now palette peach), the orange F body (middle bar + stem), big round eyes, a small smile.
- **Flattened:** no fur or shading; ink stick limbs; green feet; flat fills.
- **Host signature:** Fan is the only character with white eyes. The cast has dot eyes.
- **Palette:** brand orange `#FF6D00` is added as `color.character.orange`, for Fan only.

## Character sheets and poses

Each character has a sheet like the references in Figma: a **turnaround** (front, three-quarter, side, back) and six **expressions**:

| Moment | Where it appears | Expression |
|---|---|---|
| Neutral | question prompt, speech bubble | dot eyes, small smile |
| Happy | correct answer, lesson complete | arc eyes, open smile, wave, sparkles |
| Oops | wrong answer | wide eyes, raised brows, wavy mouth, sweat drop; hands up (Fan: hands on cheeks) |
| Celebrate | 5 in a row, streak, chest | jump, both arms up, confetti |
| Sleepy | streak reminder, notifications | closed eyes, small "o" mouth, tilt, "z z z" |
| Thinking | hints, loading | eyes up, one brow, hand to chin, "?" bubble |

All poses are drawn from shared parts in `design-system/scripts/character-poses.mjs` (bodies from `assets/characters/*.svg`, Fan drawn in code), so every character stays on model. `node design-system/scripts/build-poses.mjs` writes the 40 SVGs to `assets/characters/poses/<id>-<pose>.svg`. They're shown on the design system's **شخصیت‌ها**, **فان، میزبان** and **برگه‌ی شخصیت‌ها** pages.

These are first drafts for review. Once approved, the poses go to Figma for polish and then into the app through `mobile/scripts/characters.mjs`.
