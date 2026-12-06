# Funglish: notes for future design work

Funglish is a Persian (RTL) English-learning app.

- **Web design system:** `design-system/index.html`. Run `python3 design-system/scripts/build-preview.py` to rebuild the single-file `design-system-preview.html`.
- **React Native library:** `mobile/`.
- **Tokens:** `design-system/tokens/*.tokens.json`. Rebuild with `node design-system/scripts/build-tokens.mjs`.

## Before designing a new page or component

1. Read `Duolingo/README.md`, the UX research report on the Duolingo reference board.
2. Read `docs/learning-experience.md`, which explains how Funglish applies that research. Run its checklist (section 9) on every new screen.
3. Reuse the pages in the «تجربه‌ی یادگیری» group: voice & writing, question types, answer states, gamification, character states & scenes, design behavior.

## Fixed rules

- **Theme:** light mode only, Peyda font, Persian digits in the UI, RTL. English examples go in `dir="ltr"`.
- **Shape:** 12px corners and depth edges.
- **Color:**
  - Orange brand `#FF6D00` marks active and focus states.
  - Green and red mean only correct and wrong.
  - Warning is amber.
- **Content:** no emoji in the UI. Every input has a placeholder.
- **Artwork:** never import Duolingo or other third-party artwork (characters, flags, illustrations, sounds). Rebuild patterns with Funglish tokens, icons (`mobile/src/icons/Icon.tsx`) and characters (Fan, Vazheh, Ava, Gap).
- **Files:** keep files organized in folders.

## Delivery workflow (every change)

After any design-system change:
1. Update `design-system/index.html`.
2. Rebuild `design-system/design-system-preview.html` with `python3 design-system/scripts/build-preview.py`.
3. Check the preview in a browser. It should load with no errors at 420px and 1280px.
4. Commit and push to `main`.
5. Send the user the rebuilt `design-system-preview.html` for review.
