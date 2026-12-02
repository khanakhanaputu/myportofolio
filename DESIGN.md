# Design direction

Portfolio of Putu Khana, backend and DevOps engineer. Readers are recruiters and clients who skim, then open the live sites.

**Direction:** started as an Apple product-page style; the owner then supplied a reference that moved it to monochrome sage: sage-tinted neutrals, charcoal ink, a heavy geometric display face, a ghost watermark, black-and-white portrait.

Dial: ENERGY 2 / RHYTHM 2 / MOTION 2

## Decisions and the reason for each

| Decision | Reason |
| --- | --- |
| Monochrome sage palette, no hue accent | From the owner's reference. Buttons are filled with the ink color; links are ink and always underlined, so they never rely on color alone. |
| Hero on a sage surface with a ghost "PORTOFOLIO" watermark | Owner-supplied reference and spelling. The darker sage sets the hero apart from the lighter page below. |
| Hero is type only: three-line headline left, subline and actions on its baseline at right | The owner moved the portrait to About. Aligning the copy to the headline's baseline keeps the right column from reading as empty. |
| "you don't see." one step quieter than the first line | Keeps the idea of the headline: the second half is the part that recedes. |
| One button plus the real email address | One action and one direct contact. |
| About opens with a poster: cut-out portrait bottom right of centre, uppercase headline top left, short notes around it | Follows the owner's second reference (an editorial photo poster). The headline is kept clear of the portrait, because the cut-out's soft hair edge breaks any letters that cross it. Notes are real facts from the resume; on phones the side notes move under the poster. Grayscale matches the sage palette and hides the cut-out's color fringe. |
| Plus Jakarta Sans 800 for headings, system font (SF Pro / Inter) for body | Jakarta matches the heavy geometric face of the reference; body text stays on the system font for reading. |
| Tracking tightens and leading drops as type grows | Large display text looks loose at default spacing; body text needs the opposite. |
| Project screenshots in Safari-style windows (Work section) | The screenshots are desktop captures (1800 x 805). The window keeps their aspect ratio, so nothing is cropped or upscaled, and the address bar shows the real domain. |
| Windows move with scroll, everything else stays still | The identity motif. One kind of motion, tied 1:1 to the scroll position, so the page has one moving focal point per screen. |
| Glass only on the nav | Content scrolls under the nav; nothing else floats over content. |
| Nav is a thin full-width bar, clear at the top, glass with a hairline once scrolled | The material appears only where content actually passes under it. A floating pill nav is the template look. |
| Contact is the only filled item in the nav, as a small pill inside a 44px link | It is the one action a visitor takes from anywhere on the page; the small visual keeps the bar light while the tap area stays usable. |
| Mobile menu: large links in a panel, page dimmed behind it | Dimming keeps the menu the only thing in focus, and a tap on the dimmed page closes it. |
| Facts strip with hairlines under the hero, not cards | Three short facts read faster as one row than as three boxes. |
| Project tiles: copy on top, window rising from the bottom edge; ZENTIX tile is dark | Landscape shots need the full tile width. The dark tile breaks the rhythm of three similar tiles, and ZENTIX is the DevOps-only project, the "invisible" side of the work. |
| Backend and DevOps get large cards, Frontend and Tools a plain list | Matches the actual weight of the work. |
| Arrow icon only on links that leave the site | The arrow tells the reader a new tab is coming. Internal links and buttons don't need it. |
| Availability stated in words next to the Bali clock | It sits beside the time zone, where a remote client needs it. No status dot. |
| Light and dark themes, following the OS by default | No brand reason to force either; the toggle is in the nav. |

## Rules to keep

- No em dashes in page copy.
- Every number on the page comes from `lib/content.ts`, which mirrors the resume.
- Text contrast at least 4.5:1 in both themes (checked with the antislop-human contrast script).
- Tap targets at least 44px.
