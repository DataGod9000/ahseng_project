# Wedding Selector

Locally hosted wedding venue selector (MVP 1). Demonstration data only; no bookings, no live email.

## Prerequisites

Node.js 26 LTS (24.11+ also works), Docker Desktop (or another Compose-compatible engine), Git.

## Start

```bash
npm ci
npm run setup:env          # writes .env with new local secrets; never overwrites
docker compose up --build -d
```

Open <http://localhost:3000>. Health: <http://localhost:3000/api/health>.
Stop with `docker compose down`. **Do not add `-v`**: that deletes the database volume.

## Develop

| Command                                                     | Purpose                                                         |
| ----------------------------------------------------------- | --------------------------------------------------------------- |
| `docker compose up -d db` then `npm run db:migrate`         | Database only, for host development                             |
| `npm run dev`                                               | Dev server (stop the `app` container first; both use port 3000) |
| `npm test` / `npm run test:integration`                     | Unit / integration tests                                        |
| `npm run lint`, `npm run typecheck`, `npm run format:check` | Static checks                                                   |
| `npm run build`                                             | Production build                                                |

Progress: `docs/STATUS.md`. Requirements: `docs/PRD.md`, `docs/OPERATING.md`.
