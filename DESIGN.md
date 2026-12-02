# Design direction (branch: design/swiss)

Portfolio of Putu Khana, backend and DevOps engineer. Readers are recruiters and clients who skim, then open the live sites.

**Direction:** Swiss, after the owner's reference https://swiss-design.fun/ (measured from the rendered page: Neue Montreal 500 for display, 400 for text; ink `#131313`, red `#ef2936`, white). White, ink and one red; red display headings; red blocks printed over black-and-white photographs; a field of red dots; pale red bars behind section titles; ruled sub-sections; square corners. This branch exists to compare against the monochrome sage version on `redesign/sage-portfolio`.

Dial: ENERGY 3 / RHYTHM 2 / MOTION 3

## Decisions and the reason for each

| Decision | Reason |
| --- | --- |
| White, ink `#131313`, reference red `#ef2936` (dark theme `#ff5a66`) | Taken from the reference. Red is 4.17:1 on white, so it is used only for display headings (24px and up), blocks, dots, rules, the focus ring and the cursor. Small text on a red block is near-black `#0d0d0d` (4.67:1). |
| Buttons are solid ink, turning red on hover | Ink keeps the filled button calm; red on hover ties interaction to the accent. White on red is 4.85:1. |
| Inter Tight for everything, headings at weight 500 | The reference uses Neue Montreal, a commercial face; Inter Tight is the closest open grotesk. One family, as Swiss asks. |
| Square corners everywhere | Swiss geometry; radius tokens are set to 0. |
| Hairline rules in ink | The grid made visible: meta row, hero divider, project rows, facts strip, footer. |
| Hero: two-line red heading; meta text on a red dot field; a red block with the TISS Valley photograph printed over it and "Portofolio" crossing the block edge | The reference's opening composition, built from real material (a site the owner built). The photo uses `mix-blend-mode: luminosity`: gray over the page in both themes, red over the block. The crossing word is two copies, the white one clipped to the block's 55% edge, so the switch is exact at every width. |
| Section headings in red with pale red bars and a + mark | The reference's "Creative inspiration" treatment. |
| What I work with: group title and count on the left, a modular grid of equal cells on the right (index, name, logo) | Every item gets the same cell whether or not it has a logo, so the rhythm never breaks. Logos sit in grayscale so brand colors don't fight the red, and return to color on hover. The lattice is drawn by cell borders, so a short last row leaves space, not a gray block. |
| Desktop nav on the 12-column grid: name and role, live Bali time and availability, numbered links, Contact | Fills the bar with real information instead of empty space. A red marker slides to the active link; a red rule along the bottom shows how far down the page you are. |
| Nav hides while scrolling down, returns on any upward scroll, near the top edge, on keyboard focus, and right after a nav click | Keeps the pinned work gallery clear while still being one gesture away. |
| About poster on a red ground, portrait in plain black and white | The red ground is the reference's; the owner asked for the face to stay gray rather than printed red. Small notes on red are near-black. |
| About poster on phones: notes stacked in the left column, portrait anchored bottom right, white dot field behind it, section number "02" in the corner | The phone version showed only a headline and a photo. The notes (role, mentor, study) move into the poster instead of under it, the dots are the reference's motif, and "02" matches the About index in the nav. Fixed 560px height: an aspect ratio plus a min-height widened the box past the poster. |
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
| Selected work scrolls sideways: the panel pins and vertical scroll moves the project cards horizontally, with a red progress rule | Requested by the owner. The section is exactly as tall as the track's travel, so one pixel of scroll moves the cards one pixel. Reduced motion and no-JS get a native swipe strip with snap points; keyboard focus on an off-screen card scrolls it into view. |
| Timeline rule draws as the list scrolls | Shows progress through the roles. |
| Hero red block slides in from the left | The block arrives under the photograph, as if it were being printed. |
| Cursor ring trails the pointer, grows on links, shows "Open" on project shots | Requested by the owner. Mouse and trackpad only; the native cursor stays visible so the pointer affordance is never lost; hidden for reduced motion. |
| Magnetic primary buttons | A small pull toward the pointer on the two main actions. |

## Scroll sync

Every scroll-linked effect reads one signal (`lib/scroll.ts`). With Lenis running, effects update inside Lenis's scroll callback, in the same frame the page moves; a native `scroll` event would arrive a frame late and make pinned or moving parts trail the page. Scroll-linked transforms have no CSS transition of their own, because Lenis already eases the scroll. A test samples 240 frames of wheel scrolling and checks the gallery is never more than 1px from where it should be.

## Rules to keep

- No em dashes in page copy.
- Every number on the page comes from `lib/content.ts`, which mirrors the resume.
- Text contrast at least 4.5:1 in both themes (checked with the antislop-human contrast script).
- Tap targets at least 44px.
- Every motion stops under `prefers-reduced-motion: reduce`.
