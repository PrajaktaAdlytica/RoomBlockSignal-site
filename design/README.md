# RoomBlockSignal design files

- `logos/grand-entrance/` contains the approved editable logos, wordmarks, icon variants, favicon sizes and type license.
- `logos/initial-options/` and `logos/refined-options/` preserve the earlier logo explorations.
- `artwork/masters/` contains the original PNG plates for the arrival, reception and corridor. The site uses compressed equivalents plus the original illustrated Bellmere scene from `assets/images/`.
- `archive/` contains the concepts, design system, original walkthrough, architecture and research notes.
- `qa/` contains browser screenshots of the final build at 1440 px and 390 px, including both Pickup Forecast captures.

The build copies only `assets/` into the website output. The design archive lives alongside the source in GitHub.

## Final verification

Chromium rendered every one of the 35 routes at widths of 320, 390, 768, 1024, 1440 and 1920 px. The 210 renders were checked for horizontal overflow, page errors and missing images. Additional homepage sizes were checked. Static checks validated internal destination and asset references, anchor targets, unique IDs and disclosure target IDs.

At 1440 px and 390 px, the interactive checks covered the lobby chapters, reduced motion, navigation, the Friday comparison, the signed-agreement dialog, local reviewer actions, both case exports, the evaluation form and analytics exclusions. The forms and sign-in remain browser-local previews.
