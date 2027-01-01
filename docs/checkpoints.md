# Checkpoint evidence

## CP01 Foundation (1 Jan 2027)

- `typecheck`, `lint`, `format:check`, `build` passed; unit tests 2/2; `npm audit` 0 vulnerabilities.
- `docker compose up --build`: db healthy, migrate exit 0 (no migrations yet), app serving.
- Smoke: `/api/health` 200, 503 with db stopped, 200 after restart; security headers present.
- Not yet covered: fresh-clone rehearsal (CP06).
