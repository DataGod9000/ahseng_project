# Architecture

One Next.js app, one PostgreSQL database; one image is reused by the `migrate` one-shot and `app`
(and the notification worker from CP05). All published ports bind to 127.0.0.1.

## Decisions

| Decision                                | Reason                                                                    | Consequence                                           |
| --------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------- |
| Node 26 LTS, npm lockfile               | Current LTS, matches the development machine                              | Images pinned to 26.13.0                              |
| TypeScript 6.0, ESLint 9                | TypeScript 7 / ESLint 10 not yet supported by the Next lint toolchain     | Revisit when supported                                |
| Prisma 7.10 with `pg` adapter           | Stable client and CLI on matching versions                                | Client generated into `src/generated` (not committed) |
| `overrides` for `effect`, `mysql2`      | Patched versions of Prisma CLI dependencies with high-severity advisories | Remove once Prisma ships them                         |
| Auth.js stable v4 (`next-auth`), not v5 | v5 is still beta; PRD requires stable versions                            | Added at CP02                                         |
