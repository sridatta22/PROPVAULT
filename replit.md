# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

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

## Artifacts

### PropVault — Real Estate (`artifacts/realty`)
- **Type**: react-vite static website
- **Preview path**: `/`
- **Purpose**: Real estate marketplace for buying, renting, and selling properties
- **Pages**: Home (`/`), Properties browse (`/properties`), Property Detail (`/property/:id`), Sell/List property (`/sell`), About (`/about`)
- **Features**: Search/filter properties, contact owner modal, schedule viewing, make offer, property listing form
- **Stack**: React, Vite, Tailwind CSS, framer-motion, wouter routing
- **Design**: Joby Aviation-inspired dark navy + cream + electric blue (#007AE5) color scheme
- **Images**: AI-generated property photos (villa, penthouse, apartment, suburban, cabin, townhouse, team avatars)

### API Server (`artifacts/api-server`)
- Express 5 backend with health check route at `/api/healthz`

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
