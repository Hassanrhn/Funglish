# Handoff guide

How to keep working on Funglish in any editor or AI assistant. Read this first, then [product-designer-frontend.md](product-designer-frontend.md), `design-system/README.md` and `mobile/README.md`.

## Rules that must not break

- Persian, right-to-left UI. Every number shown to the user is in Persian digits (`toPersianDigits` on the web; the RN `<Text>` converts automatically). English learning content (answers, word chips, phone numbers, OTP) is left-to-right.
- Font: Peyda only. Light mode only.
- **No hard-coded values.** Colours, sizes, radii, spacing and type come from tokens. Component tokens may only point at semantic tokens (colour/type) or at radius, space, depth, border-width, duration and easing primitives; the build fails otherwise.
- Brand orange `#FF6D00` = brand and the main action. Green = correct, red = wrong, amber `#FF9600` = warning / pay attention. Never use orange for "correct".
- No emoji in the UI: use icons from `mobile/src/icons/Icon.tsx` (draw a new one in the same style if needed).
- Every input has a placeholder. Focused inputs and active buttons use the brand orange. Buttons and inputs have 12px corners (never pill-shaped).
- Artwork the designer supplies (SVG exports from Figma) is used byte-for-byte, never redrawn, as long as it is original or licensed. Assets copied from other products (e.g. Duolingo's icons, mascot or illustrations) are not added.

## Where things live

| What | File |
|---|---|
| Tokens (single source) | `design-system/tokens/primitives|semantic|components.tokens.json` |
| Web component CSS | `design-system/css/components.css` |
| Design-system page (one sidebar page per component) | `design-system/index.html` |
| Single-file, offline copy of that page | `design-system/design-system-preview.html` (generated) |
| RN components | `mobile/src/components/*.tsx`, exported from `mobile/src/components/index.ts` |
| RN icons | `mobile/src/icons/Icon.tsx` (SVG copies in `assets/icons/`) |
| RN catalog (every component, every state) | `mobile/src/catalog/Catalog.tsx` |

Each page in `index.html` is a `<section class="doc-page" data-page data-group data-icon data-title>`; the sidebar is built from these automatically. A page has a live demo, `<table class="ttable" data-tokens="prefix.">` (auto-filled token table), and `<div data-code="HTML">` / `<div data-code="React Native">` code blocks (HTML-escaped).

## Commands

```bash
node design-system/scripts/build-tokens.mjs          # tokens → build/tokens.css, tokens.js, mobile/src/theme/tokens.ts
python3 design-system/scripts/build-preview.py       # rebuild design-system-preview.html (inlines fonts, CSS, images, sounds)
cd mobile && npx tsc --noEmit                        # typecheck the app
cd mobile && npm run web                             # live RN catalog in the browser
cd mobile && npm run catalog:web && cd .. && node design-system/scripts/export-icons.cjs   # icons → assets/icons/*.svg
node design-system/scripts/build-poses.mjs           # character turnarounds and expressions → assets/characters/poses/
```

After changing tokens, rebuild tokens, then the preview. After changing icons, re-export them, then rebuild the preview.

## Adding a component

1. Add its tokens to `components.tokens.json` (pointing at semantic tokens) and rebuild tokens.
2. Web: add CSS to `components.css` using only `var(--…)` tokens; add a `doc-page` section to `index.html` with a demo of every state, the token table and HTML + React Native snippets.
3. App: add `mobile/src/components/Name.tsx` (wrap in `memo`, read `component.<name>` from `../theme`), export it from `index.ts`, show every state in `Catalog.tsx`, add a row to `mobile/README.md`.
4. Rebuild the preview, typecheck, commit.
