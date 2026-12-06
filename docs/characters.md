# Funglish characters: study and rules

Source: Figma › page **Character**. The section **Character** has the new characters. The section **Last character** has the earlier plush mascot, kept for reference.

## The current cast

| Code id | Shape | Body colour | Accent (hair / feet) | Face | Pose in the file |
|---|---|---|---|---|---|
| `bean` | Soft rounded blob, wider than tall, slightly tilted | green `#44C67F` | peach tuft on top, orange-red shoes | closed happy eyes (arcs), wide smile | walking, one arm out |
| `bloom` | Six-petal flower or cloud | orange-red `#FF5310` | peach feet | closed, relaxed eyes, small smile | lying or floating, legs kicked back |
| `peak` | Rounded triangle | peach `#FFCF7B` | orange-red bow on top, green shoes | dot eyes, smile | dancing, arms out |

The code ids (`bean`, `bloom`, `peak`) are working names only. **Their real Persian names are an open question.**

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

## What we need next (to design together)

To cover the app's moments, each character needs a small **expression set**. Same body, different face and limbs:

| Moment | Where it appears | Expression |
|---|---|---|
| Neutral or talking | question prompt, speech bubble | open dot eyes, small mouth |
| Happy | correct answer, lesson complete | arc eyes, big smile, arms up |
| Oops | wrong answer | worried brows, flat mouth |
| Celebrate | 5 in a row, streak, chest | jumping, confetti |
| Sleepy or miss you | streak reminder, notifications | closed eyes, "z" |
| Thinking | hints, loading | one arm to chin |

The earlier **plush "F" mascot** has a yellow bar head and an orange body shaped like the letter F. It's a strong brand idea. One option is to keep it as the "teacher/host" and let the flat cast be the learners. **This is a decision for you** (see the open questions).
