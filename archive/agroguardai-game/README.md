# AgroGuardAI farm game — original source archive

This archive preserves the original AgroGuardAI browser farm simulator removed from the personal website's homepage and `/play` library on December 12, 2026. It is the original implementation, not a redesign.

## Source map

- `src/HarvestRushGame.tsx`: React interface, player movement, plot interactions, tool selection, save/load behaviour, and weather presentation.
- `src/farm-game.ts`: crop definitions, farm state, growing rules, watering, harvesting, rewards, and save-state validation.
- `styles/farm.css`: the original farm-simulator stylesheet, separated from the personal site's shared `play.css`.
- `assets/`: the original SVG assets from `public/images/harvest-rush/`.
- `tests/`: the original Vitest suites for the component and game rules.
- `legacy/harvest-rush.ts` and its test: a separate earlier harvest-planning rules module. It was not imported by the displayed farm simulator, but is retained for completeness.
- `integration/`: snapshots of the former homepage and game-library integration, before removal.

## Integration notes

The component was built for React 19, TypeScript, and the personal site's Next.js App Router. It imports the rules module from `@/lib/farm-game` and imports `withBasePath` from `@/lib/utils`. When moving it into another project, update those imports to match the new folder structure.

The field background is loaded from `/images/harvest-rush/farm-world.svg` through `withBasePath`. Copy the asset folder to the new project's public directory or change the path. The CSS uses the personal site's design tokens (for example `--color-bg`, `--font-display`, and `--radius-sm`); define equivalent tokens or replace them with the new design system.

The archive contains the original code and tests so the game can be redesigned independently. The legacy harvest-planning module is included as historical source, not as a runtime dependency of `HarvestRushGame.tsx`.
