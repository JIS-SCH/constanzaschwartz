# El Tateti Irrealizable

Client sources:
- Figma: https://www.figma.com/design/Qw9dq9yQxFm76yTLPbC79o/CONSTANZA-SCHWARTZ_Website?node-id=349-246
- Drive: https://drive.google.com/drive/folders/158xzUxjCX6t1-4mkWbHrkV1w5zAS0cKg
- Spanish: `EL TATETI IRREALIZABLE . Texto Web.docx` (accented original filename).
- English: `THE UNATTAINABLE TIC-TAC-TOE . English Web Text.docx`.

Editorial paragraphs in `content.ts` are copied from the supplied documents.
English marquees reuse exact phrases from the supplied English paragraphs.
Technical labels are UI translations; names, date and dimensions are unchanged.
The material description uses the approved English wording from the body text.
Exhibition context is included in the cover's accessible caption; the visual
composition follows Figma without adding an unrequested title overlay.

Media: 17 body WebPs, two separate desktop/mobile cover WebPs, seven carousel
WebPs and two original three-frame GIFs (500ms per frame). Static first-frame
WebP posters are used when reduced motion is requested. All assets are local to
`public/projects/el-tateti-irrealizable`; the social preview derives from the cover.

The collage coordinates follow the 1440px desktop and 390px mobile references.
Related photographs move together through the existing parallax hook. Shared
players, carousels, motion tokens and existing project compositions are untouched.
The control marquee appears on desktop only, as in the supplied frames; the same
sentence remains in the editorial paragraph on both devices.

Verification: `npm run build`, followed by
`node --test scripts/check-i18n.mjs scripts/check-inocencia.mjs scripts/check-tateti.mjs`.
