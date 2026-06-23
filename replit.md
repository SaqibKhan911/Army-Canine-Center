# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Artifacts

### VIP Dog Record Management System (HMS)
- **Path**: `artifacts/hms-dogs/`
- **Preview**: `/hms-dogs/`
- **Type**: Pure offline React SPA (no server, localStorage only)
- **Stack**: React + Vite, TailwindCSS v4, shadcn/ui, React Hook Form, Framer Motion
- **Features**:
  - 10-step form wizard: Biodata, History, Vaccination, Vital Signs, Clinical Signs, Lab Reports, Ultrasound, X-Ray, Treatment/Pharmacy, Final Summary
  - Dog profile pages with full medical record display
  - Searchable K9 Roster
  - Full light/dark theme toggle (CSS variables + `.dark` class on `<html>`)
  - PDF print report via `window.print()`
  - JSON backup/export & import
  - localStorage persistence (offline-first)
- **Theme system**: CSS variables in `src/index.css` for both `:root` (light) and `.dark` modes. `--app-bg`, `--glass-bg`, `--glass-border`, `--sidebar-bg`, `--surface-subtle`, `--surface-hover`, `--text-primary`, `--divider`, `--input-bg` tokens used throughout. Theme preference saved to `localStorage` via `useTheme` hook.
- **Key files**:
  - `src/App.tsx` — ThemeContext + routes
  - `src/hooks/useTheme.ts` — toggles `.dark` class on `<html>`
  - `src/hooks/useDogRecords.ts` — CRUD + localStorage (uses lazy initializer)
  - `src/components/Sidebar.tsx` — nav + theme toggle button
  - `src/components/steps/` — 10 step form components (all theme-aware)

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
