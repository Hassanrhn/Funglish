# Funglish (فانگلیش)

English learning for Persian speakers, through short, game-like lessons. Available on iOS, Android and web.

## What's here

| Folder | Contents |
|---|---|
| `design-system/` | Tokens, CSS, helpers and a live reference page: **start here**. See [design-system/README.md](design-system/README.md). |
| `mobile/` | React Native (Expo) design system: theme, components, icons, characters, sounds. See [mobile/README.md](mobile/README.md). |
| `docs/` | [Character study](docs/characters.md) and [mood board notes](docs/mood-board.md) |
| `assets/characters/` | Character artwork (SVG, exported from Figma); `poses/` has every character's turnaround and expressions |
| `design-system/review/review.html` | Review page: character names and sheets, Fan redesign, icons and components next to Figma |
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
