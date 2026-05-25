# Documentation — Single Source of Truth

This folder is the **authoritative knowledge base** for Commerce ERP + Marketplace.  
Read **`AGENT_CONTEXT.md` first** — then dive into topic docs as needed.

## Index

| Document | Purpose |
|----------|---------|
| [AGENT_CONTEXT.md](./AGENT_CONTEXT.md) | **Start here** — project brain for AI agents & developers |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | System design, layers, data flow, tech stack |
| [DECISIONS.md](./DECISIONS.md) | Architectural choices and rationale (WHY) |
| [ROADMAP.md](./ROADMAP.md) | Planned work, phases, priorities |
| [API_CONTRACTS.md](./API_CONTRACTS.md) | REST endpoints, envelopes, auth headers |
| [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) | Prisma models, relationships, business rules |
| [MODULE_SYSTEM.md](./MODULE_SYSTEM.md) | Plugin architecture (FE + API), fruit-shop example |
| [FOLDER_STRUCTURE.md](./FOLDER_STRUCTURE.md) | Monorepo layout and folder responsibilities |

## Maintenance rules

1. **Architecture changes → update docs in the same PR** (at minimum `AGENT_CONTEXT.md` + affected topic doc).
2. **New API endpoint →** `API_CONTRACTS.md` + types in `packages/shared-types/global.types.d.ts`.
3. **New plugin →** `MODULE_SYSTEM.md` + `DATABASE_SCHEMA.md` (if new tables).
4. **New ADR-style decision →** `DECISIONS.md` with date and status.
5. Do **not** duplicate long architecture prose in `apps/web/ARCHITECTURE.md` — link here instead.

Last updated: 2026-05-25
