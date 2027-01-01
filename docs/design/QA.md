# UX02 QA, 1 January 2027

Checked on the production build (`next build` + `next start`) in Chromium via Playwright.

## Passed
- `npm run lint`, `npm run typecheck`, `npm run build`.
- Home, venues, venue detail, shortlist, compare, plan and enquiry at 1440, 768 and 390px:
  no horizontal overflow, no console errors.
- Impeccable detector on `src`: no findings.
- Contrast (computed from tokens): text pairs 4.73:1 to 15.16:1; field borders 3.51:1.

## Passed before the final pricing and photo refinement (not repeated after it)
Home search to filtered results, clear filters, show more, mobile filter drawer, Escape to close,
mobile menu navigation, photo viewer, enquiry validation and prototype confirmation.

## Fixed during critique
| Found | Fix |
| --- | --- |
| `/venues` crashed: server page read defaults from a client module | Moved to `src/lib/filters.ts` |
| Venues too small for the guest list still showed a price and "Within your budget" | "Too small", no budget note |
| Package minimums were labelled "For 120 guests" | "Minimum spend, 150 guests" |
| Hero photo dark and murky | Brighter golden-hour photo |
| Scrollbar on the phone photo strip | Hidden |

## Not verified
Real phones, Safari and Firefox; screen reader; full keyboard-only pass; reduced motion in a
browser; automated accessibility scan; performance measurement. There are no automated tests.

## Process notes
`PRODUCT.md` was inferred from the two PRDs without an interview. The critique was done in the
build session, not by a separate reviewer. `DESIGN_SYSTEM.md` is the design record.

Screenshots are in `screenshots/`.
