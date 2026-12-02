# Design direction (branch: design/swiss)

Portfolio of Putu Khana, backend and DevOps engineer. Readers are recruiters and clients who skim, then open the live sites.

**Direction:** Swiss. White, black and one red; square corners; hairline rules as structure; one grotesk family; oversized numerals as composition. This branch exists to compare against the monochrome sage version on `redesign/sage-portfolio`.

Dial: ENERGY 3 / RHYTHM 2 / MOTION 3

## Decisions and the reason for each

| Decision | Reason |
| --- | --- |
| White, black, Swiss red `#e4002b` (dark theme `#ff4d5e`) | The Swiss palette: neutral ground and one deliberate accent. Red is reserved for large type (the wordmark, project numerals, the footer line), the focus ring, the cursor and the active nav mark, because red small text on gray only reaches 4.41:1. |
| Buttons are solid ink, turning red on hover | Ink keeps the filled button calm; red on hover ties interaction to the accent. White on red is 4.85:1. |
| Inter Tight for everything | One family, as Swiss asks, with Helvetica Neue / Arial as fallback. |
| Square corners everywhere | Swiss geometry; radius tokens are set to 0. |
| Hairline rules in ink | The grid made visible: meta row, hero divider, project rows, facts strip, footer. |
| Hero: meta row, three-line headline, ruled action row, giant red "PORTOFOLIO" cropped by the section edge | Poster composition. The wordmark is decorative (aria-hidden); the h1 carries the message. |
| Project numerals 01, 02, 03 at display size | Numerals as composition elements, a Swiss signature. |
| ZENTIX row set in reverse (ink ground) | Breaks the rhythm of three rows; ZENTIX is the DevOps-only project, the "invisible" side of the work. |
| About poster: portrait cut-out with notes around it | The owner's reference. Grayscale suits Swiss photography and hides the cut-out's color fringe. |
| Links in ink, always underlined, red underline on hover | Never color alone. |

## Motion (MOTION 3)

| Motion | Purpose |
| --- | --- |
| Lenis smooth scroll on wheel and in-page links | Requested by the owner. Touch scrolling stays native; off for reduced motion. In-page links update the URL and move focus to the target. |
| Hero lines slide up out of masks, staggered 90 ms | The headline arrives as the first thing you read; supporting copy fades in after it. |
| Section headings wipe up from a mask | Marks the start of each section. |
| Wordmark drifts left with scroll | Ties the hero to the act of scrolling. |
| Project windows rise out of their row | Carries over from the earlier versions. |
| Timeline rule draws as the list scrolls | Shows progress through the roles. |
| Cursor ring trails the pointer, grows on links, shows "Open" on project shots | Requested by the owner. Mouse and trackpad only; the native cursor stays visible so the pointer affordance is never lost; hidden for reduced motion. |
| Magnetic primary buttons | A small pull toward the pointer on the two main actions. |

## Rules to keep

- No em dashes in page copy.
- Every number on the page comes from `lib/content.ts`, which mirrors the resume.
- Text contrast at least 4.5:1 in both themes (checked with the antislop-human contrast script).
- Tap targets at least 44px.
- Every motion stops under `prefers-reduced-motion: reduce`.
