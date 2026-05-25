# Commerce Marketplace Frontend

Scalable modular marketplace UI built with **Next.js App Router**, **TypeScript**, **Tailwind**, **Zustand**, and **React Query**.

## Quick start

```bash
cd FE
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

**Demo login:** `seller@demo.com` / `demo123`

## Documentation

See [`../../docs/`](../../docs/) — start with [AGENT_CONTEXT.md](../../docs/AGENT_CONTEXT.md).

## Project layout

```
src/
├── global.types.d.ts   # All shared TypeScript types (single source of truth)
├── types/index.ts      # Barrel: import type { ... } from "@/types"
├── app/                # Routes
├── auth/               # JWT + guards
├── core/               # API, RBAC, module loader
├── dashboard/          # Shell & navigation
├── modules/            # fruit-shop (+ future plugins)
├── plugins/            # Plugin registry
└── shared/             # UI, forms, tables
```

## Environment

Copy `.env.example` to `.env.local`. Mock API is enabled by default (`NEXT_PUBLIC_USE_MOCK_API=true`).
