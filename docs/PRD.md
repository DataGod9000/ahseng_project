# Wedding Selector: MVP 1
## Product requirements and engineering implementation brief

**Target:** 3 January 2027, Singapore time  
**Owner:** Product owner (user)  
**Implementation agent:** Claude Code in VS Code  
**Version:** 1.0 / Proposed scope for owner confirmation  
**Budget:** SGD 0 incremental software, infrastructure and hosting cost for local MVP

## 1. Instructions to Claude Code

Build a working, locally hosted wedding venue selector, not a static prototype. Follow this document as the implementation contract. The product owner will provide the GitHub repository URL and authorise Git access. Do not assume that a repository already exists or that credentials are configured.

Before implementation:

1. Read the complete PRD, inspect the repository and any existing instructions (including CLAUDE.md), and check the local development environment.
2. Confirm the repository URL, remote, default branch, clean working tree and permissions. Do not overwrite existing work.
3. Confirm the proposed MVP scope with the owner, particularly the assumptions in Section 2. Do not block planning on optional SMTP credentials.
4. Present the checkpoint plan and proceed sequentially. Every checkpoint requires a separate feature branch, successful local verification, a commit and a push to the owner's GitHub repository.
5. Work autonomously on approved scope. Stop for decisions that affect scope, cost, secrets, destructive database changes, Git history or production deployment.
6. Do not purchase services, provision paid cloud resources, send live customer emails by default, or deploy publicly. No production cloud research or implementation is required for this MVP.
7. Record blockers honestly. Never claim a test passed, a branch was pushed or an email was delivered unless verified.

## 2. Product objective and scope

### 2.1 Problem

A couple needs a simple way to explore wedding venues, understand approximate costs, compare options, save favourites and contact a venue. Today the information can be fragmented across websites and package brochures.

### 2.2 Proposed MVP scope

The initial product is a venue selector. The owner has not yet confirmed all product features; treat the following as a recommended baseline to confirm before coding.

- Geographic starting point: Singapore, using SGD and Asia/Singapore for display.
- Public venue discovery, including filters and venue details.
- Venue packages and indicative prices, with clear assumptions and last-updated information.
- Customer accounts and a personal wedding plan.
- Saved shortlist and comparison of up to three venues.
- Simple estimated venue cost based on guest count and package price. No claim that this is a complete wedding budget.
- Venue enquiry submission, persisted in the database, with customer confirmation and venue notification.
- Basic protected admin console to maintain venue, package and image records.
- Reliable email notification capability, with local SMTP testing and a provider-independent configuration for future customer delivery.
- Responsive desktop and mobile web layout.

### 2.3 Out of scope

Vendor marketplace (photographers, makeup artists, florists), AI recommendations, full wedding budget planner, guest lists, live venue inventory, online payments, reservations, contracts, vendor self-service accounts, chat, marketing automation, scraping, public hosting and production infrastructure.

Do not add these features without explicit scope approval. No real venue relationship or booking capability is implied by an enquiry.

### 2.4 User roles

| Role | Permissions |
|---|---|
| Visitor | Browse, filter and view published venues and packages; use temporary comparison if practical |
| Customer | Visitor access plus own wedding plan, saved shortlist, comparisons and enquiries |
| Admin | Maintain published/unpublished venues, package data and images; review enquiries and notification status |

Admin assignment is controlled through a local seed or explicit administrative operation, never self-registration. Users must not access another customer's private data.

## 3. User journeys and functional requirements

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-01 | Discover venues | Public list shows name, image, location, capacity, venue type, indicative pricing and relevant availability caveat; pagination and empty states work |
| FR-02 | Search and filter | Search by name/location; filter by venue type, guest count and indicative per-person budget; combine filters; clear filters; do not show incompatible capacity as a match |
| FR-03 | Venue detail | Show photos, description, capacity, location, available packages, price basis, inclusions, last updated date and contact/enquiry action |
| FR-04 | Account | Register, sign in and sign out; validate input; hash credentials; email verification and password reset flows use expiring single-use tokens; prevent account enumeration where appropriate |
| FR-05 | Wedding plan | Authenticated customer can create/edit one initial plan with optional wedding date, guest count and budget; changes survive refresh and restart |
| FR-06 | Shortlist | Customer can save/remove venues; duplicates are prevented; private shortlist persists per plan |
| FR-07 | Compare | Select 2–3 shortlisted venues; show comparable guest capacity, package price, estimated cost, location and inclusions; indicate unknown values |
| FR-08 | Estimate | Calculate a per-person package estimate using guest count × unit price, or display fixed package price where applicable; label currency, assumptions, taxes and unknown surcharges; never treat missing price as zero |
| FR-09 | Enquiry | Signed-in verified customer submits venue, optional package, wedding date, guest count, message and contact details; validate selection; persist request; show reference and confirmation |
| FR-10 | Enquiry history | Customer sees only own requests with submitted/status information; admin can review and update status; no implication of booking or vendor response unless recorded |
| FR-11 | Admin catalogue | Admin can create/edit/publish/unpublish venue records and packages, and upload/remove images; invalid data rejected; unpublished content hidden from public pages |
| FR-12 | Notifications | Verification/reset, enquiry confirmation and vendor enquiry notification events queue durably; local Mailpit demonstrates correct recipient, template and data; failures retry; admin can inspect delivery status without secrets |
| FR-13 | Responsive usability | Core journey works at mobile and desktop sizes; keyboard navigation, readable contrast, labelled controls, loading/error/empty states; no placeholder controls |

Welcome emails, price alerts, appointment reminders, booking notifications and vendor-response notifications are potential future events. Do not implement flows that require functionality excluded from MVP.

## 4. Architecture and technology stack

Use a modular monolith: one repository, one Next.js application, one PostgreSQL database, one background notification worker and one local SMTP testing server. No Kubernetes, microservices, Redis, Kafka, RabbitMQ, Terraform or paid API.

| Layer | Technology | Role |
|---|---|---|
| IDE | VSCodium (or existing VS Code) | Local development |
| Runtime | Node.js LTS | Application and worker runtime |
| Language | TypeScript | Shared typed application logic |
| Frontend | Next.js App Router, React | Pages, UI, server rendering |
| Styling | Tailwind CSS, shadcn/ui | Responsive reusable components |
| Backend | Next.js Route Handlers | HTTP APIs and session-aware server logic |
| Validation | Zod | Validate API input and environment variables |
| Database | PostgreSQL | Durable relational storage and job queue |
| ORM | Prisma | Schema, migrations, queries and transactions |
| Authentication | Auth.js | Sessions and authentication integration |
| Password hashing | Maintained open-source Argon2id or bcrypt implementation | Secure password storage |
| Image storage | Local filesystem, protected upload service | Venue photos; persistent mount |
| Email templates | React Email | Reusable plain-text and HTML email content |
| Email transport | Nodemailer | Standard SMTP adapter |
| SMTP test server | Mailpit | Local capture and web inbox; no live delivery |
| Async processing | Node.js worker + PostgreSQL outbox | Claim, send, retry and track notifications |
| Containers | Podman or Docker Engine + Compose-compatible tooling | Reproducible local environment |
| Version control | Git | Code history |
| Remote repository | Owner's GitHub Free repository | Feature branches and review |
| Tests | Vitest, Playwright | Unit/integration and browser E2E validation |
| Quality | ESLint, Prettier, TypeScript compiler | Code quality, formatting and typing |
| Optional utilities | DBeaver Community, Caddy | Database inspection and local reverse proxy |

Use stable, mutually compatible versions; verify official documentation at setup, pin dependencies and commit lockfiles. Do not use a paid or proprietary runtime dependency. GitHub Free, Microsoft VS Code distribution, Claude Code and optional external SMTP vendors are not open-source products; they are explicitly optional/owner-selected tooling or integrations, not required open-source runtime components. Prefer VSCodium and Podman for a strict open-source local setup. Docker Desktop is not required. The owner must provide their own existing computer, internet, GitHub access and AI subscription if applicable.

### 4.1 Logical architecture

```mermaid
flowchart TD
    U[Customer / Admin browser] --> APP[Next.js application]
    subgraph LOCAL[Local Compose environment]
        APP --> API[Route handlers / server actions]
        API --> SVC[Domain services and validation]
        SVC --> REPO[Prisma repositories]
        REPO --> DB[(PostgreSQL)]
        SVC --> FS[(Persistent image volume)]
        DB --> WORKER[Node.js notification worker]
        WORKER --> MAIL[Nodemailer SMTP adapter]
        MAIL --> PIT[Mailpit local SMTP]
    end
    PIT --> TEST[Local test inbox]
    MAIL -. Explicit opt-in only .-> RELAY[External SMTP relay]
    RELAY --> INBOX[Real recipient inbox]
```

### 4.2 Local services

| Compose service | Function | Default local access |
|---|---|---|
| app | Next.js web and API | localhost:3000 |
| db | PostgreSQL | Internal port 5432; optional loopback-only host port |
| notification-worker | Background email processing | No public port |
| mailpit | Test SMTP and inbox | Internal SMTP 1025; loopback inbox 8025 |

Use named volumes or explicitly managed bind mounts for database and uploads. Store SMTP messages in Mailpit only as needed for local testing. Do not expose database, SMTP test server or admin endpoints to the public internet.

### 4.3 Application layering

- UI and route handlers: presentation, request handling, input validation, session checks.
- Domain services: venue selection, pricing, comparison, enquiry, notification creation.
- Repositories: Prisma database queries and transactions.
- Adapters: filesystem storage, email transport, configuration.
- Worker: independent polling process with graceful shutdown; shares notification and database code.

Keep core business logic separate from React components. Avoid unnecessary generic frameworks. Design migration seams around SMTP, image storage and configuration.

## 5. Data model

Use UUID primary keys, typed foreign keys, database-enforced uniqueness, explicit status enums, UTC timestamps and decimal monetary fields. Never use floating-point money calculations. Protect personal data and restrict privileged operations server-side.

| Table | Main fields and purpose |
|---|---|
| users | id, name, email (normalised unique), password_hash, role, email_verified_at, created_at, updated_at |
| verification_tokens | id, user_id, purpose, token_hash, expires_at, used_at; single-use email verification/password reset |
| auth tables | Auth.js session/account tables only if needed by chosen auth strategy and adapter |
| weddings | id, user_id (unique for MVP), wedding_date, guest_count, budget_sgd, timestamps |
| venues | id, slug (unique), name, description, venue_type, location, min_capacity, max_capacity, enquiry_email, status, last_verified_at, timestamps |
| venue_packages | id, venue_id, name, pricing_basis (PER_PERSON/FIXED/UNKNOWN), price_sgd, minimum_guests, inclusions, tax_notes, status, last_verified_at |
| venue_images | id, venue_id, storage_key, alt_text, display_order, created_at |
| shortlists | id, wedding_id, venue_id, created_at; unique (wedding_id, venue_id) |
| enquiries | id, user_id, venue_id, package_id (optional), wedding_date, guest_count, contact_name, contact_email, message, status, timestamps, unique submission key |
| notification_outbox | id, user_id (nullable), enquiry_id (nullable), channel, event_type, recipient, template, payload_json, status, attempt_count, next_attempt_at, locked_until, claim_token, idempotency_key (unique), last_error, smtp_message_id, created_at, sent_at |

Relationships: users 1:N enquiries; users 1:1 weddings in MVP; weddings N:M venues through shortlists; venues 1:N packages, images and enquiries; enquiries 1:N notifications.

Use check constraints or equivalent validated migrations for positive guest counts/prices, valid capacity ranges and package/venue consistency. Index published catalogue and frequently queried foreign keys, plus outbox status/next_attempt_at. Archive/unpublish rather than deleting records referenced by enquiries. Do not store plaintext passwords or reset tokens in the users/token tables. Any queued verification/reset secret needed to render a link must be short-lived, protected and removed from stored payload after use/expiry; never log it.

Seed at least 8 fictional venues with multiple differing packages, capacities and pricing models, and 2 fictional customer accounts plus an admin for test use. Use safe, licensed, original or placeholder images; no scraping of venues or use of actual vendor contact details. Document repeatable seed behaviour, including how local-only demo accounts are created.

## 6. API contract

Use JSON, consistent errors, proper HTTP status codes, pagination where appropriate, server-side authorisation and no secret leakage. Routes below are the proposed interface; maintain equivalent functionality if framework conventions require adjustment.

| Method | Route | Access |
|---|---|---|
| GET | /api/venues | Public, published only |
| GET | /api/venues/:slug | Public, published only |
| POST | /api/auth/register | Public |
| POST | /api/auth/verify-email | Token holder |
| POST | /api/auth/forgot-password | Public, generic response |
| POST | /api/auth/reset-password | Token holder |
| GET/PATCH | /api/wedding | Customer, own plan |
| GET/POST | /api/shortlist | Customer |
| DELETE | /api/shortlist/:venueId | Customer |
| GET | /api/compare?venueIds=... | Public published data |
| GET/POST | /api/enquiries | Customer, own enquiries |
| GET | /api/enquiries/:id | Customer owner or authorised admin |
| GET/POST/PATCH | /api/admin/venues... | Admin |
| GET/POST/PATCH | /api/admin/packages... | Admin |
| POST/DELETE | /api/admin/images... | Admin |
| GET/PATCH | /api/admin/enquiries... | Admin |
| GET | /api/admin/notifications | Admin; redact payload/secrets |
| GET | /api/health | Minimal non-sensitive health response |

Auth.js owns its required authentication/session routes. Route handlers must validate IDs and apply ownership checks, not merely hide UI. Do not introduce an unauthenticated API for sending arbitrary email.

## 7. Notification stack and delivery requirements

### 7.1 Architecture

Customer action -> application service -> database transaction -> outbox row -> background worker -> React Email template -> Nodemailer -> SMTP endpoint.

- Mailpit is mandatory in local development. It captures email rather than delivering to external recipients.
- Use provider-neutral SMTP configuration. The application must work offline with Mailpit and without an external service account.
- Brevo is a candidate optional free-tier SMTP relay for real emails, not an open-source service. Confirm current free-tier limits, sender verification and terms before enabling. A domain or reliable public mail infrastructure may cost money. No assumption of permanent free delivery or any guaranteed daily quota.
- Self-hosted Postfix is a possible later open-source relay, but direct delivery needs DNS, reputation, network access and operational support. Do not set it up for MVP.
- Never send to actual customer addresses until the owner authorises live mode, provides verified sender credentials and confirms recipient consent/transactional purpose. Test with owner-controlled addresses only.

### 7.2 Event requirements

| Event | Recipient | Template |
|---|---|---|
| Account email verification | Registered user | verify_email |
| Password reset requested | User, if account exists | reset_password |
| Enquiry submitted | Customer | enquiry_confirmation |
| Enquiry submitted | Venue contact (fictional in seed) | venue_enquiry |

### 7.3 Outbox and failure handling

- Write the business record and its outbox event(s) in the same PostgreSQL transaction. If the transaction rolls back, neither exists.
- Use deterministic unique event keys, e.g. enquiry:<id>:customer-confirmation and enquiry:<id>:venue-notification. Prevent duplicate queue creation on repeat submission.
- Worker atomically claims eligible rows using a concurrency-safe strategy such as FOR UPDATE SKIP LOCKED plus a claim/lease token. Commit the claim before network I/O. Reclaim expired leases; prevent stale workers from modifying newer claims.
- Statuses: PENDING, PROCESSING, RETRY, SENT, FAILED. SENT means SMTP acceptance, not confirmed inbox delivery.
- Use bounded retry backoff, e.g. 1m, 5m, 15m, 60m, with a maximum of 5 attempts. Permanent errors or expired verification/reset messages should fail without sending. Avoid exposing raw provider errors containing sensitive content.
- SMTP cannot guarantee exactly-once external delivery. Document the residual duplicate risk if SMTP accepts a message just before the worker crashes.
- Implement timeouts, graceful shutdown, structured logs, polling backoff and clear diagnostics. Record attempts and timestamps.
- Provide HTML and plain-text versions. Use an application base URL for verification/reset links. Render user-supplied data safely.
- Avoid sensitive data in email subjects and unnecessary personal information in stored payloads. Set retention guidance; no marketing email or mailing lists in MVP.
- Tests must simulate retryable SMTP failure and resume delivery after recovery, without sending externally.

### 7.4 Environment configuration

Commit only .env.example. Actual secrets remain local and ignored. Separate local and opt-in live configuration; fail closed when live sending is not explicitly permitted.

```dotenv
APP_BASE_URL=http://localhost:3000
DATABASE_URL=postgresql://<local-user>:<local-password>@db:5432/wedding
AUTH_SECRET=<generate-locally>
EMAIL_MODE=local
SMTP_HOST=mailpit
SMTP_PORT=1025
SMTP_SECURE=false
SMTP_REQUIRE_TLS=false
SMTP_AUTH_ENABLED=false
SMTP_USER=
SMTP_PASSWORD=
EMAIL_FROM=Wedding Selector <wedding@example.test>
ALLOW_LIVE_EMAIL=false
STORAGE_PROVIDER=local
UPLOAD_DIR=/app/storage/uploads
```

When live SMTP is explicitly authorised, use the provider's verified settings, commonly port 587 with STARTTLS required, credentials stored outside Git and a verified sender. Do not disable TLS certificate verification. Do not enable live SMTP in automated tests.

## 8. UI and design

Build a visually distinct, clean editorial wedding experience. Suggested palette: ivory, warm neutral tones, muted sage and charcoal, subject to owner feedback. Use a responsive card grid and consistent typography. Prioritise useful information over decoration.

Required screens: landing/discovery, search results, venue details, login/register/verification/reset, wedding plan, shortlist, comparison, enquiry form/history, admin venues/packages/images, admin enquiry/notification views.

Use real functionality, not static cards masquerading as working filters. Display price basis and data currency clearly, and state that fictional seed data is for demonstration. Show actionable errors and success messages. Ensure accessible form labels, keyboard focus, responsive tables and mobile comparison readability.

## 9. Repository structure

```text
wedding-selector/
├── src/
│   ├── app/                 # pages, API route handlers
│   ├── components/          # shared UI
│   ├── features/            # venue, wedding, shortlist, enquiry, admin
│   ├── services/            # domain logic
│   ├── repositories/        # Prisma data access
│   ├── lib/                 # auth, config, validation, storage
│   ├── notifications/       # templates, outbox, SMTP adapter
│   └── worker/              # notification polling entrypoint
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── docs/
│   ├── PRD.md
│   ├── architecture.md
│   └── checkpoints.md
├── .github/workflows/       # optional free GitHub Actions checks
├── compose.yaml
├── Dockerfile
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

Keep runtime files and migrations in the repository. Ignore .env, credentials, node_modules, build output, uploaded images, database dumps, test screenshots with personal data and local temporary reports. Do not commit generated secrets or unnecessary artifacts.

## 10. Engineering and security requirements

- Reproducible local setup with one documented Compose command after prerequisites and local environment configuration.
- Pin dependencies/containers to compatible versions, commit lockfile, use migrations rather than manual schema changes.
- Protect admin and customer APIs at the server, use secure session configuration, same-origin/CSRF safeguards where applicable, login and enquiry throttling, and generic password reset responses.
- Hash passwords using a maintained secure library. Use cryptographically random, expiring, single-use verification/reset tokens and revoke affected sessions after password reset where supported.
- Validate file upload content and size. Use random filenames and prevent path traversal; allow only safe image types; disallow executable content. Bound request and upload sizes. Keep personal data out of logs.
- Validate SMTP recipient addresses and prevent header injection. No account enumeration, unauthorised email relay or client-controlled sender.
- Use parameterised queries through Prisma or safe prepared SQL, protect against XSS, and validate all incoming data.
- Provide named persistent volumes and document non-destructive backup/restore and restart checks; do not drop volumes without owner approval.
- Local seed and test identities must be fictional. No commercial licenses, paid API calls, public deployment or production data.
- Validate any additional dependency for license, cost and necessity. No new paid services. No cloud resources needed.
- Local MVP is not production-certified. Production security, privacy compliance, data retention, backups, monitoring, live SMTP reputation and public hosting must be reviewed before real customers use it.

## 11. Delivery checkpoints and mandatory GitHub workflow

Use the following sequence. Target dates are goals, not permission to skip verification.

| Checkpoint | Feature branch | Target | Deliverable and gate |
|---|---|---|---|
| CP01 | feature/cp01-foundation | Fri 1 Jan / Sat 2 Jan | Repo setup, Next.js, TypeScript, styling, Compose, health check, pinned deps, README. Application and PostgreSQL start locally; no paid services. |
| CP02 | feature/cp02-data-auth | Sat 2 Jan | Prisma schema, migrations, seed, authentication, roles, wedding plan and protected routes. Fresh DB + repeat setup verified; ownership and role tests pass. Token verification/reset implementation integrated and tested fully at CP05. |
| CP03 | feature/cp03-venue-catalogue | Sat 2 Jan | Discovery, filters, details, admin catalogue and image management. Catalogue data persists, filters are correct, public hides drafts, upload safeguards tested. |
| CP04 | feature/cp04-selection-enquiries | Sat 2 Jan / Sun 3 Jan | Shortlist, comparisons, estimate, enquiry form/history, atomic outbox creation. Cross-user access blocked, price cases and duplicate prevention tested. No external email at this checkpoint. |
| CP05 | feature/cp05-notifications | Sun 3 Jan | Worker, Mailpit, React Email, SMTP configuration, verification/reset email flow and enquiry notifications. All four events visible in Mailpit; simulated failure retries and recovers; no live sending. |
| CP06 | feature/cp06-mvp-hardening | Sun 3 Jan | Integrated regression, mobile/desktop verification, security tests, fresh clone rehearsal, backup/restart check, final documentation. All required E2E cases pass or exceptions clearly disclosed; candidate branch pushed. |

### 11.1 Git operating rules (mandatory)

1. Only use the owner-provided remote. Confirm git remote -v, git status, default branch and access first. If the repository is empty, agree initial default-branch bootstrap with the owner.
2. Never develop directly on main. For every checkpoint create a new named feature branch from the latest verified checkpoint (or updated main if previous checkpoint has been approved and merged).
3. Keep changes logically scoped to one checkpoint. Do not put all work into one final branch. Make meaningful commits as work progresses.
4. Before pushing, review git diff and staged changes, confirm there are no secrets, run applicable checks and record actual results. Resolve failures or clearly mark checkpoint blocked.
5. Push the feature branch to GitHub and verify remote branch tip matches local commit. No force push, rewriting shared history, deleting branches or merging into main without explicit permission.
6. Open a pull request for each successful checkpoint if GitHub access and tooling allow, otherwise report its compare/PR link or exact manual steps. Use main as base when previous work is merged; otherwise use the verified predecessor feature branch as base (stacked PRs). After predecessor merges, review and retarget subsequent PRs as needed; do not duplicate already merged changes. Report the dependency chain.
7. Proceed to the next checkpoint after reporting its predecessor's pushed/verified state; if owner requests review gates, pause for approval. If push fails, report and resolve access rather than silently skipping the checkpoint.
8. Final main merge and MVP release tag require owner approval. A remote push is not a deployment.

Example for a non-empty repository (replace branch names with the correct verified base):

```bash
git status --short
git remote -v
git fetch origin
git switch -c feature/cp01-foundation origin/main
# Implement checkpoint and run checks.
git add <reviewed-files>
git diff --cached
git commit -m "feat: establish local MVP foundation"
git push -u origin feature/cp01-foundation
git ls-remote --heads origin feature/cp01-foundation
```

For CP02 when CP01 has not merged, create feature/cp02-data-auth from the remote CP01 branch. If CP01 has merged, branch from updated origin/main instead. Continue similarly. PR creation via GitHub CLI is optional and must use the correct base/head. Do not store tokens in commands, repository files or logs.

### 11.2 Checkpoint report format

At each checkpoint, return:

- Checkpoint number, status (PASS/BLOCKED/FAIL), implemented scope.
- Local branch, base branch, remote branch and commit SHA.
- Push verification and PR URL if available.
- Commands/tests executed, exact results and known failures.
- Migration changes, new dependencies, and confirmation of zero incremental cost and no secrets in committed changes.
- Remaining risks, decisions required, and next checkpoint.

Update docs/checkpoints.md with concise completed checkpoint evidence before the relevant commit; include remote push evidence in the handoff report.

## 12. Acceptance and testing plan

At minimum provide these test cases and results:

- Fresh clone installs locked dependencies, starts required services and initializes schema with documented commands; clean build, lint and typecheck.
- Seeded fictional venues/packages render; search, combined filters, capacity and missing-price handling are correct.
- Customer registration, verification, sign-in, sign-out, password reset and token expiry/reuse work; role escalation denied.
- Two separate customers cannot access each other's plans, shortlists or enquiries, even through direct API calls.
- Customer can save/remove venues; duplicate saves rejected or idempotent; comparison shows accurate per-person/fixed/unknown pricing.
- Enquiry validation, duplicate submission protection, transaction rollback, two related notification events and history work.
- Admin can maintain catalogue; non-admin forbidden; draft hidden; invalid/oversized upload rejected.
- Mailpit receives correct verification, reset, customer and venue emails; retry test passes; SMTP acceptance distinguished from delivery. No external recipients contacted.
- Reload/restart preserves database records and uploaded images. Test backup and restore against a disposable database, not the working database.
- Browser E2E covers complete visitor-to-customer-to-enquiry flow plus admin update at desktop and mobile sizes. Capture failures and fix critical defects.
- All feature branches pushed and remote tips verified. Document any remaining non-blocking issues.

Provide scripts in package.json for development, build, lint, typecheck, unit/integration tests and E2E. Document actual commands rather than assuming script names. CI may use GitHub Actions only within verified free allowance; local tests remain mandatory regardless of CI availability.

## 13. Definition of done

MVP 1 is complete only when the agreed scope is working locally end to end, persists data, captures emails via Mailpit, passes the acceptance tests (or the owner explicitly accepts a documented exception), has a reproducible README and all six checkpoint branches have been pushed to the owner's GitHub repository. Supply a final demo walkthrough with local URLs, setup steps, test accounts created by the local seed, known limitations and exact branch/commit references.

Do not equate a prototype UI, screenshots, generated code, or an untested branch with a completed MVP.

## 14. Future production migration (not part of MVP)

| MVP component | Possible production replacement |
|---|---|
| Local application and worker | Container hosting with independent worker execution |
| Local PostgreSQL | Managed PostgreSQL with backup and recovery |
| Local image filesystem | Object storage using storage adapter |
| Local .env | Secret manager |
| Mailpit | Verified transactional SMTP relay |
| Local logs | Centralised observability and alerting |
| Manual local release | Secure CI/CD pipeline |
| localhost | Custom domain, TLS, WAF/rate limits |

Evaluate cloud provider, costs, capacity, data residency, privacy requirements, email deliverability and security before production. Keep the application portable until those decisions are made.

## 15. Outstanding decisions for owner

- Confirm venue-first product scope and Singapore/SGD assumption.
- Provide GitHub repository URL and ensure Claude Code has permission to create/push branches.
- Confirm whether checkpoint PRs require manual approval before continuing or can be stacked; default is stacked with no unapproved merges.
- Confirm initial visual brand/name and whether fictional seed catalogue is acceptable.
- Confirm if real SMTP should be tested this weekend. Default: Mailpit only, external email disabled.

Begin at CP01 after confirming these assumptions. Do not build the production cloud stack in MVP 1.
