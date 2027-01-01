# Benchmark: Zola

Observed 1 January 2027 on public pages, by browsing and screenshots only. "Observed" means seen;
"why it works" is our inference. No code, assets, text or layout measurements were copied.

References: [Home](https://www.zola.com/) ·
[Venue search](https://www.zola.com/wedding-vendors/search/wedding-venues) ·
[A venue page](https://www.zola.com/wedding-vendors/wedding-venues/willowdale-estate)

| # | Observed | Why it works (inferred) | Our implementation | Ref |
|---|---|---|---|---|
| 1 | Home leads with one sentence, one photo, two actions | One decision at a time | One headline and one sentence-shaped search | Home |
| 2 | Warm serif for emotional headings, plain sans for facts | Feeling and information read differently | Gloock for titles, Hanken Grotesk for the rest | Home, venue |
| 3 | A near-black pill is the single primary action | Unambiguous next step | One filled forest button per view | All |
| 4 | Desktop results are rows: photo left, facts right | Facts align, so venues compare while scrolling | Rows with an aligned estimate column | Search |
| 5 | Results show capacity, inclusiveness, setting and sometimes a starting price | Deciding facts come before prose | Capacity, setting, style, then cost for *your* guest count | Search |
| 6 | Save heart sits on the photo, same place every time | One tap, no navigation | Save control fixed at the photo's top right | Search |
| 7 | Filter categories in a left column; result count and Sort above results | Power without clutter, immediate feedback | Filter column on desktop, drawer on small screens, live count and sort | Search |
| 8 | On mobile, results stack and a floating Filter button stays reachable | Thumb reach | Sticky filter and sort bar under the header | Search, 390px |
| 9 | Venue page opens with a photo mosaic and "View all" | Venues are judged by eye first | Three-photo mosaic with full-screen viewer; swipe strip on mobile | Venue |
| 10 | Breadcrumbs above the gallery | Orientation and a way back | Breadcrumbs on venue pages | Venue |
| 11 | Sticky side card with quote and save | The action never scrolls away | Sticky cost panel; bottom bar on mobile | Venue |
| 12 | Long content split by thin rules and plain headings | Scannable without boxes | Rules and space, not cards | Venue |

**Deliberately not adopted:** promotional banners, ratings, review quotes, award badges and booking
counts (we have no truthful data for them); vendor, registry and invitation navigation (out of scope).

**Not observed:** tablet layouts, expanded filter controls, the quote form and signed-in planning
tools. Our designs for those follow general practice, not Zola.
