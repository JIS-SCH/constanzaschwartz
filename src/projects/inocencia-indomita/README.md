# Inocencia Indomita

Client sources:
- Figma: https://www.figma.com/design/Qw9dq9yQxFm76yTLPbC79o/CONSTANZA-SCHWARTZ_Website?node-id=349-246
- Drive: https://drive.google.com/drive/folders/1iYfUBc3mbEErgdhlX0DO5UUvPLcrW_H3
- Spanish copy: `INOCENCIA INDOMITA . Texto Web.docx` (accented original filename in Drive).

`content.ts` retains the supplied Spanish copy. Approved English is pending;
the English route intentionally keeps the project article in Spanish (`lang="es"`).
Do not replace this with an automatic translation.

`public/projects/inocencia-indomita/` contains the 21 original client WebPs:
one cover, 15 body photographs and five making-of carousel images. Body images
retain their original aspect ratios. Until a dedicated mobile cover is supplied,
the same cover uses a centered crop on narrow screens. No video file was supplied.
The social preview is a 1200x630 JPEG derived from that approved cover.

The project reuses the existing parallax and carousel components without modifying
their shared behavior. Overlapping photographs move as one collage so scrolling
cannot change their relative positions or layer order. The CSS uses coordinates
from the 1440px desktop and 390px mobile visual references. Below 1201px the stacked
layout keeps long paragraphs out of the photographs; collages scale proportionally.
The center photograph in the three-image mobile group uses the reference's 2:3 crop.
The last two marquees overlay photographs on desktop, but are separated from them
on mobile, matching the two supplied frames.

The carousel repeats its five-photo sequence enough times to cover the current
viewport. All new composition styles are scoped to this module.

Assets are currently served with the static site; moving them to the existing CDN
can be done later by changing `assets.ts` once the files have been uploaded.
