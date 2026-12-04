# Inocencia Indomita: Composition QA

Scope: the new project only. Existing projects, shared motion tokens, video players,
the tunnel and language transitions were not modified in this revision.

## Evidence

- Source: the supplied Figma file, desktop 1440px and mobile 390px frames.
- Source captures: `/private/tmp/inocencia-layout/mobile-01.png` through
  `mobile-14.png` (mobile at 100% zoom), and `desktop-*.png` (desktop at 50%).
- Implementation: `/private/tmp/inocencia-layout/mobile-after-final.png`, 390x900;
  `/private/tmp/inocencia-layout/desktop-after-final.png`, 1440x1200.
- Focused side-by-side comparisons (Figma left, implementation right):
  `/private/tmp/inocencia-layout/stairs-comparison-final.png` and
  `/private/tmp/inocencia-layout/installation-comparison.png`.
- Mobile comparison is normalized to 390x503 CSS pixels. Desktop installation
  comparison is normalized to 720x263, matching Figma's 50% zoom. Crops exclude
  browser chrome; the mobile source group is reconstructed from consecutive pans.
- Visual checks used Chrome responsive viewports, not physical iOS/Android devices.

## Findings And Corrections

- P1: later DOM elements incorrectly covered earlier images. Explicit local layers
  now preserve the top portrait in the second, third, fourth and final collages;
  the middle image of the three-image group covers its two neighbors.
- P2: uniform column widths and negative margins changed photo sizes, offsets,
  overlaps and edge alignment. Each collage now scales from its reference frame.
- P2: mobile marquees overlapped the bottom photographs. Mobile flow now reserves
  40px around these marquees; desktop retains its intentional overlays.
- P2: the two final mobile photographs were too large, inset and too overlapped.
  They now use 200px widths, x=0/190 and y=0/96 at the 390px reference size.
  Final client clarification: the lower-right photo is on top on both mobile and
  desktop. This layer-order correction changes no sizes, margins or coordinates.
- P2: separate parallax translations altered overlap amounts. The shared hook now
  translates the entire collage, keeping the internal composition stable.
- P2: long copy crossed photographs at intermediate widths. A stacked layout is
  used through 1200px; the long right column is widened between 1201 and 1439px.
  A subsequent 1201px check confirmed roughly 60px clearance from photo 8.
- P2: the middle mobile photograph's natural ratio differed from the reference.
  Its mobile frame now uses the reference's 2:3 crop. The final focused comparison
  confirms the corrected widths, step offsets and layer order.

## Required Surfaces

- Typography: existing font families, sizes and animation speeds preserved.
- Layout: section-specific spacing, mobile edge alignment and all six collage
  compositions checked against source captures. Text/image overlap and horizontal
  overflow checked at 320, 390, 768, 1024, 1200, 1201, 1440 and 1920px.
- Colors: existing black background and white text retained.
- Images: supplied WebPs preserved; no new compression, blur or replacements.
- Copy: client Spanish content unchanged; approved English remains pending.
- Interactions: collage scroll movement retained, shared carousel unchanged.
  Final browser error log was empty.

## Verification And Limits

TypeScript, scoped ESLint, production build and all nine content/language tests pass.
The focused comparisons show the requested composition corrections. Figma's
anonymous view does not expose numeric layer inspection, so measurements come
from visual captures; a subpixel-perfect export comparison is not claimed.
Real-device Safari/Android validation and client acceptance remain outstanding.

final result: passed
