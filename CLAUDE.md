# Session summary

- Read `docs/STATUS.md` first. Requirements: `docs/PRD.md`; workflow: `docs/OPERATING.md` (its rules win on approvals).
- One branch per checkpoint (stacked), annotated tag `checkpoint/cpNN`, never merge to `main`, never force push or move tags.
- No paid services, no live email, no public deployment. Never `docker compose down -v` on the working stack.
- Layers: `src/app` (HTTP/UI) → `src/services` (rules) → `src/repositories` (Prisma). Keep business logic out of components.
