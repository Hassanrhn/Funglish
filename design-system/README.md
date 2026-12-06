# Funglish Design System

The single source of truth for how Funglish looks, reads and sounds on **iOS, Android and web**.
Open `index.html` (through any local web server) to see every token and component live.

```
design-system/
├── tokens/                      ← EDIT THESE (W3C Design Tokens format, importable into Figma)
│   ├── primitives.tokens.json   1. raw values: colour ramps, font sizes/weights, spacing, radius, motion
│   ├── semantic.tokens.json     2. what a value is FOR: text/bg/border/brand/feedback, type styles, grid
│   └── components.tokens.json   3. one token per component property (button, option card, input …)
├── build/                       ← GENERATED, don't edit
│   ├── tokens.css               CSS variables, each layer referencing the one below via var()
│   ├── tokens.resolved.json     flat, fully resolved values for iOS/Android code generation
│   └── tokens.js                token data the reference page uses for its tables
│   (also writes ../mobile/src/theme/tokens.ts: the same tokens for React Native)
├── css/
│   ├── fonts.css                Peyda @font-face (all weights)
│   ├── base.css                 RTL, Peyda everywhere, Persian digits, text-style classes
│   ├── grid.css                 4 / 8 / 12-column responsive grid
│   └── components.css           components, built only from component tokens
├── js/
│   ├── persian.js               Persian digits, numbers, Toman prices, timers
│   ├── sounds.js                answer-feedback sounds
│   └── component-demos.js       component-catalog interactions
├── scripts/
│   ├── build-tokens.mjs         tokens/*.json → build/  (node, no dependencies)
│   ├── build-preview.py         index.html → design-system-preview.html (one file, everything inlined)
│   ├── character-poses.mjs      draws every character in 4 views and 6 expressions from shared parts
│   ├── build-poses.mjs          writes those poses to assets/characters/poses/
│   ├── export-icons.cjs         mobile icon set → assets/icons/*.svg (needs the catalog web export)
│   └── make-sounds.py           regenerates assets/sounds/
├── index.html                   the design system on one page (sidebar, categories, playground)
└── design-system-preview.html   GENERATED single-file copy: opens with a double-click
```

Fonts live in `assets/fonts/peyda/` (`woff2/` for web, `ttf/` for iOS/Android). Sounds live in `assets/sounds/`.

## How the layers connect

```
primitives            semantic                       component                  CSS
color.orange.600  →   color.brand.primary        →   button.primary.bg      →   .btn { background: var(--button-primary-bg) }
#FF6D00               var(--color-orange-600)        var(--color-brand-primary)
```

Change `color.orange.600` and every button, progress bar, link and selected card updates. Components never
reference primitives directly; the build script fails if a component token points at a colour or type primitive.

After editing any token file:

```bash
node design-system/scripts/build-tokens.mjs
```

Load order on a page: `fonts.css → build/tokens.css → base.css → grid.css → components.css`.

## Colour

Based on the Figma colour page, with the primary green replaced by the **Funglish orange `#FF6D00`** (step 600).
The orange ramp follows the same maths as the Figma ramps (100–500 mix toward white in sixths, 700–1000 darken to 85/70/55/40 %).
Figma's colour names were swapped for plain ones so the system belongs to Funglish:

| Here | Figma | Main use |
|---|---|---|
| `orange` | *(new)* replaces Feather green | brand, CTAs, progress, selection |
| `green` | Feather green | correct answer |
| `lime` | Mask green | spare accent |
| `blue` | Macaw | info, gems, focus ring |
| `red` | Cardinal | wrong answer, hearts |
| `yellow` | Bee | XP, splash gradient |
| `amber` | Fox | streak flame |
| `purple` | Beetle | Pro |
| `navy` | Humpback | spare accent |
| `neutral` | Neutral (+ added `50` `#F7F7F7` and `1100` `#1F1F1F`) | text, surfaces, borders |
| `status.*` | error / warning / success | system messages |

Correct/wrong stay **green/red** (not orange), so the brand colour never gets confused with "right" or "wrong".

> Accessibility note: white text on `#FF6D00` has a contrast ratio of 2.8:1. That is below the WCAG AA minimums of 4.5:1 for
> normal text and 3:1 for large text. `orange.700` (`#D95D00`) reaches 3.8:1, which passes for large and bold text such as 18px
> bold button labels and links. If accessibility audits matter, switch `color.brand.primary` to `orange.700`: it's one token change.

## Typography: Peyda

Every piece of text uses **Peyda**. Scale adapted from the Figma typography page; each style can be used in
Light / Regular / Medium / SemiBold / Bold (`.text-h1 .fw-light` … `.fw-bold`). "Auto" line heights became
explicit values because Persian script needs more vertical room than Latin.

| Token | Size | Default weight | Line height |
|---|---|---|---|
| `display` *(added, celebration screens)* | 32 | Black | 1.3 |
| `h1` | 26 | Bold | 1.45 |
| `h2` | 22 | Bold | 1.45 |
| `h3` | 20 | SemiBold | 1.45 |
| `subheading` | 18 | SemiBold | 1.6 |
| `body` | 16 | Regular | 1.6 |
| `body-sub` | 14 | Regular | 1.6 |
| `caption-1` | 12 | Regular | 1.6 |
| `caption-2` | 11 | Regular | 1.6 |
| `button` *(added)* | 18 | Bold | 1.3 |

## Persian numbers and characters

Two layers, so nothing slips through:

1. **Font level**: `base.css` turns on Peyda's stylistic set `ss02`, which draws Latin digits `0–9` as Persian digits `۰–۹` inside Persian text. Digits in a Latin run (e.g. "Level 12") stay Latin, so use `toPersianDigits` there.
2. **Text level**: put real Persian characters in the text with `js/persian.js`:
   `toPersianDigits('12')` → `۱۲`, `formatNumber(1499000)` → `۱٬۴۹۹٬۰۰۰`, `formatToman(124000)` → `۱۲۴٬۰۰۰ تومان`,
   `formatTimer(119)` → `۰۱:۵۹`, `toLatinDigits('۱۲۳۴')` → `1234` (for parsing OTP codes and phone numbers).

English learning content (sentences to read, type or repeat) goes in an element with `lang="en"`. It switches to
left-to-right and keeps Latin digits.

Don't use the middle dot `·` as a separator in Persian text: it looks exactly like the Persian zero `۰`. Use `،` or `—`.

## Grid

| | Columns | Side margin | Gutter | Breakpoint |
|---|---|---|---|---|
| Mobile | 4 | 16px | 20px | < 600px |
| Tablet | 8 | 32px | 20px | 600–1023px |
| Desktop | 12 | 40px | 20px | ≥ 1024px, content max 1200px |

```html
<div class="grid">
  <div class="col-4 col-t-4 col-d-6">half on tablet/desktop, full on mobile</div>
</div>
```

Add `grid--show` to any `.grid` to overlay the columns while designing.

## Components (v0.1)

`btn` (primary, secondary, ghost, correct, incorrect, disabled; 3D press) · `option-card` (default, selected, correct, incorrect) ·
`progress` (fills right-to-left) · `input` (default, focus, invalid) · `feedback-sheet` (correct, incorrect) · `stat-chip`
(streak, XP, hearts, gems) · `badge`.

### Figma-driven component update

The [mood board review and change log](../docs/mood-board.md#december-board-review) maps the Figma pages and the numbered references to updated web components. Start with `#answer-choice`, `#match-pairs`, `#coach-note`, `#learning-milestone` and `#mobile-section-2` in the preview. The current component interactions also extend the word bank, audio, record, and field examples.

The catalog checks sample answers in the browser. App scoring, account data, streak persistence, and microphone capture are separate integrations.

## Sound

Original Funglish sounds, synthesised from scratch by `scripts/make-sounds.py`, so there are no licensing issues.

| File | When |
|---|---|
| `correct` | right answer |
| `incorrect` | wrong answer |
| `streak-5` | every 5th correct answer in a row |
| `lesson-complete` | lesson finished |

Each effect is in `.wav` (master) and `.mp3`. The English sample at
`assets/audio/morning-tea.mp3` (relative to this folder) is an original synthetic voice clip.
Regenerate it from this folder with FFmpeg built with libflite and libmp3lame:

```bash
ffmpeg -f lavfi -i "flite=text='I drink tea every morning.':voice=slt" -codec:a libmp3lame -b:a 32k -ar 22050 assets/audio/morning-tea.mp3
```

On the web, `createAnswerFeedback()` in `js/sounds.js` picks the right one automatically.
Native apps use the same files with the same mapping. Respect the user's mute setting (`sounds.setMuted`).

## Using the tokens in Figma

The token files use the W3C Design Tokens format, which the Tokens Studio plugin and Figma's variable importers can read.
Import all three files to get Primitives → Semantic → Component variable collections that match the code.
