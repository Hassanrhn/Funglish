# Funglish (فانگلیش)

English learning for Persian speakers, through short, game-like lessons. Available on iOS, Android and web.

## What's here

| Folder | Contents |
|---|---|
| `design-system/` | Tokens, CSS, helpers and a live reference page: **start here**. See [design-system/README.md](design-system/README.md). |
| `mobile/` | React Native (Expo) design system: theme, components, icons, characters, sounds. See [mobile/README.md](mobile/README.md). |
| `Duolingo/` | UX research on the Duolingo reference board ([report](Duolingo/README.md)); read it with `docs/learning-experience.md` before designing new pages |
| `docs/` | [Product Designer & Front-end Documentation](docs/product-designer-frontend.md), [handoff guide](docs/handoff.md), [character study](docs/characters.md), [mood board notes](docs/mood-board.md), [learning experience guidelines](docs/learning-experience.md), `reviews/` (review PDFs) and `screenshots/` (captures of the design system pages) |
| `assets/characters/` | Character artwork (SVG, exported from Figma); `poses/` has every character's turnaround and expressions |
| `assets/icons/` | The app's icon set as SVG (exported from `mobile/src/icons/Icon.tsx`) |
| `assets/fonts/peyda/` | Peyda font family (WOFF2 for web, TTF for iOS/Android) |
| `assets/sounds/` | Answer-feedback and celebration sounds |
| `Previous Designs/` | Screenshots of the previous app, for reference only (being redesigned) |

## Conventions

- Right-to-left Persian UI. Every number and character is shown in Persian.
- All text uses Peyda.
- All styling comes from design tokens, never hard-coded values. One token source (`design-system/tokens/`) feeds both the web CSS and the React Native theme.
- The app is built with React Native + Expo (TypeScript).

## Font licence

Peyda is a commercial font from fontiran.com. Using it requires a licence from fontiran.com.
