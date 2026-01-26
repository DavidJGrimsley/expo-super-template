# Components Structure

This template follows a **single-source-of-truth** pattern for shared UI primitives and layouts.

## Canonical folders
- `components/Navigation` → navigation primitives (desktop/web layouts)
- `components/TextTheme` → typography + themed components
- `components/ui` → reusable UI primitives (container, headers, tabs)
- `components/animation` → simple motion primitives
- `components/PageShell` → standard page scaffolding

## Usage
Prefer importing from the index barrel:
- `import { PageShell, ThemedText } from '@/src/components';`

## Legacy/duplicate folders
Some folders were copied from other projects and are not canonical. Avoid importing from:
- `components/* copy`

If you need any of those components, move them into the canonical folder and re-export here.
