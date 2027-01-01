# Wedding Selector design system

The source of truth for the frontend. Values live in `src/styles/tokens.css`.

## Identity
**"Know what your day will cost."** Large photographs and a warm serif carry the feeling; every venue
is priced for the couple's own guest count. Forest green means "act"; brass marks the estimate.
Physical scene: a couple on a sofa in the evening, one phone, deciding together, so: light, warm, calm.

## Colour
| Role | Token | Use |
|---|---|---|
| Page / component | `ivory` / `surface` | Background / fields, panels, dialogs |
| Tints | `sage-tint`, `sand` | Selected and informational areas |
| Text | `ink`, `text-2`, `muted` | Headings and body / secondary / captions (all AA on ivory) |
| Primary | `forest` (hover `forest-hover`) | Filled buttons, active navigation, footer and home band |
| Secondary / accent | `sage` / `brass` | Icons and selection marks / estimated amounts |
| Lines | `line`, `line-strong` | Decorative rules / control borders (3:1) |
| States | `focus`, `success`, `warning`, `error`, `disabled` | Always paired with words, never colour alone |

## Type
Gloock (display, one weight) and Hanken Grotesk (400 to 700). Both SIL OFL.

| Style | Mobile → desktop | Face |
|---|---|---|
| Display | 40 → 68px / 1.05 | Gloock |
| H1 | 34 → 48px / 1.1 | Gloock |
| H2 | 28 → 36px / 1.15 | Gloock |
| H3 (venue name) | 22 → 26px / 1.2 | Gloock |
| H4 (group) | 16px / 700 | Hanken |
| Body | 16px / 1.6, max 68ch | Hanken |
| Navigation, button | 15px / 600 | Hanken |
| Label | 14px / 600 | Hanken |
| Supporting | 14px / 400 | Hanken |
| Price | 24 → 30px / 700, tabular figures | Hanken |

No labels above headings. Sentence case.

## Space and layout
4px scale: 4, 8, 12, 16, 24, 32, 48, 64, 96. Section spacing 64 mobile, 96 desktop. Content 1200px;
gutters 20 mobile, 32 from `sm`. Breakpoints: `sm` 640, `md` 768, `lg` 1024. Grid 12 columns, 32px gap.
Radius: controls 10px, media 14px, buttons and chips full. Elevation only for things that float
(`shadow-float`): dialogs, sticky panels, the home search. Group with space and rules, not cards.

## Components (`src/components`)
| Component | Variants and behaviour |
|---|---|
| `ui/button` | primary, secondary (outline), text, light (on photos); 48px, 40px small; disabled state |
| `ui/dialog` | native `<dialog>`: centred modal, bottom drawer, full-screen viewer; Esc and backdrop close |
| `ui/field` | labelled input, select, textarea; 48px; error text linked with `aria-describedby` |
| `layout/site-header`, `site-footer`, `breadcrumbs` | Header: inline links from `md`, menu button below |
| `venues/venue-row` | Photo, facts, estimate column; stacks under `md` |
| `venues/venue-tile` | Photo above name and facts, for featured grids |
| `venues/save-button` | Icon on photos, labelled on pages; `aria-pressed` |
| `venues/estimate` | Cost for the couple's guests, with fit and budget notes; "On request" when unpriced |
| `venues/gallery` | Mosaic on desktop, swipe strip on mobile, full-screen viewer |
| `filters/filter-panel` | Search, guests, price per guest, style, setting; sidebar or drawer |

Checkboxes are native, accented `forest`. Tabs are not used: no screen needs them. Browsing is
"Show more", six at a time.

## States
Hover: photo scales 1.03, buttons darken. Focus: 2px `focus` outline, 2px offset. Selected: forest
fill or `sage-tint`. Active navigation: underline and `aria-current`. Loading: skeleton blocks
(`app/loading.tsx`). Empty: what happened and one action. Error: plain cause and recovery
(`app/error.tsx`, field messages). Success: `role="status"`, and prototype confirmations say so.

## Motion
200–300ms ease-out on colour, transform and drawers; nothing animates in on scroll.
`prefers-reduced-motion` removes transforms and transitions.

## Accessibility
AA contrast; visible focus; skip link; labelled controls; 44px touch targets; dialogs trap focus
natively; alt text says the photo is illustrative.

## Photography
Real weddings and venue spaces, daylight or warm evening light; no text in images. Ratios: hero 4:5
(desktop), 4:3 (mobile); rows 4:3; tiles 4:5; gallery 3:2 lead. `object-cover`, centred. Fallback:
`sand` block. Served through `next/image`. Sources: `ASSET_LICENSES.md`.
