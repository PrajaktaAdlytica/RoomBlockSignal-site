# RoomBlockSignal

Through the Lobby is the approved visual direction. The full-bleed illustrated split-screen hero follows the approved Entrance, Reception and Friday decision chapters. Scroll or use the chapter buttons to open the brass doors, approach the desk and pan toward the lift. The rest of the site follows the room allocation to the corridor and revenue office. The meeting room introduces the paid evaluation. The Grand Entrance logo, favicon, typefaces and approved color roles are stored locally.

## Open and build

Open `dist/index.html` in a browser. Routes work from disk and on a static host. Rebuild with Node.js 20 or newer using `npm run build`. No dependency install or environment variables are required. The generated `dist/` includes all 35 HTML pages, the CSS and JS, images, fonts and sample data. To preview over HTTP, run `python3 -m http.server 5173 --directory dist` and open `http://localhost:5173`. Vercel can use this folder as its project root, with the build command and output directory defined in `vercel.json`. Configure the approved domain and absolute social metadata before public launch.

- `src/content.mjs` contains product scope, roles, evaluation criteria and the two fictional cases.
- `src/home.mjs` and `src/ui.mjs` assemble the hotel story and shared UI. `src/pages.mjs` defines the main IA.
- `assets/site.js` handles Lenis, GSAP ScrollTrigger, reduced motion, navigation and forms. The desktop lobby and lift directory use separate scroll sequences. Lobby controls map to positions on the camera timeline. The motion toggle releases the pins, and the same chapter controls work with touch and reduced motion.
- `dist/examples` provides a JSON Schema and matching reviewed and unresolved sample exports.
- `dist/demo/pickup-forecast/index.html` opens the convention case. The wedding is accessible from the queue or via `?case=RBS-032`. A separate simulated account lives on `dist/demo/commercial-preview/index.html`.

## Project boundaries

The browser saves simulated decisions and history for the session. All data are fictional. Real inventory changes require hotel approval and occur in the hotel's booking system. No AI inference service, property-system integration, contact delivery or identity provider is connected. Pilot, guided demo and contact forms validate and confirm in the browser. Their contents are neither sent nor persisted by the site. The authentication screens preview an email-link flow.

The preview analytics allowlist admits `offer_view`, `demo_start`, `reviewer_interaction`, `pilot_cta_click` and `qualified_request`. It keeps a browser-session log and emits a local `roomblocksignal:event` CustomEvent for integration. Each event includes a name and timestamp and may include a public module slug. The qualification example requires a valid evaluation preview, opted-in follow-up and data-owner access availability. Personal details, case data, source IDs and reviewer notes never enter this event log. Connect a first-party delivery and consent workflow before collecting live requests.

The annual $24,000 hotel-group license and separate paid evaluation fee remain commercial hypotheses. The latter is quoted for one property in discovery. Confirm budget and renewal owners, permissioned timestamped reservations and holds, signed release terms, and a named reviewer. Agree on current workflow, scoring, adverse outcomes and threshold before replaying the 60 original decisions.

## Research and design references

- [HousingRelay](https://housingrelay.com) moves from the building scale into one unresolved record, and separates the review from the pilot pitch. RoomBlockSignal moves from the photographic hotel to an inspectable Friday allocation and then to pricing.
- [CivicSubmittal](https://civicsubmittal.com) pairs a schematic drawing with source status and an evidence panel. RoomBlockSignal uses a hotel corridor plan, an aggregate allocation legend and an inspectable source list.
- [Tines on Mobbin](https://mobbin.com/sites/sections/b1a679c2-6fe9-4666-a58c-a1935e551b3c) pairs selectable workflow stages with a supporting graphic. [Clerk on Mobbin](https://mobbin.com/sites/sections/6716a237-837a-4634-8aa7-c0592e15e2f6) visibly separates enterprise consultation from plans. [Intercom’s CTA on Mobbin](https://mobbin.com/sites/sections/a67d0392-6287-4d9a-9347-d2cfe0420a56) provides a distinct next action for each visitor intent. [Stripe’s footer on Mobbin](https://mobbin.com/sites/sections/bb332c54-0717-4314-9dd9-3361ccc1960a) gives routed choices clear groups. Reference imagery and trade dress are absent from the delivered assets.
- The [shared Fruitful page](https://mobbin.com/sites/fruitful-4e5b26d2-0886-42ab-a1f8-4b5f18371451) redirected this browser to Mobbin's sign-in page. The section connector returned usable static design references. Live motion and scroll composition were inspected on the two named sites.
- [Groups360's official GroupSync Housing overview](https://groups360.com/hotel-solutions/housing/) supplies public market context. The preview makes no measured competitive or performance claims.

The photographic hotel plates are original ImageGen images made from the approved RoomBlockSignal storyboard and encoded locally as WebP. Prompt set: an eye-level 16:9 blue-hour approach to partly open aged-brass doors, shadowed left and inviting interior right; a matched interior with walnut reception desk, limestone inlay and brass elevator; a matched guest corridor with walnut doors, narrow sconces and a muted plum carpet. All plates were requested as clean architectural photography with no people, text or interface overlays. Diagrams and product UI are site code. Font and Lenis license notices are in the asset folders. GSAP and ScrollTrigger retain their distributed version and license notices.

### Lobby motion and interaction refinement

- The homepage uses the original Bellmere illustration from the selected Through the Lobby prototype. Its three scenes share a single architectural perspective. The entrance plaque and hinged doors give way to the reception snapshot and then the signed-terms card. The camera timeline holds each scene long enough to read, reverses with scroll and has a direct skip link.
- [metic. on Mobbin](https://mobbin.com/sites/sections/613ca301-1276-4a89-ba1c-c68549f1240c) shows a vanishing-point composition with visible phase labels. [Sunday on Mobbin](https://mobbin.com/sites/sections/e8714fa3-9716-45f1-80a8-ec75f10465c1) shows an always-available selector beside changing imagery. These are visual references for camera framing and explicit chapter controls. Scroll mechanics follow the official [GSAP ScrollTrigger guide](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) and [label-to-scroll example](https://www.gsap.com/docs/v3/Plugins/ScrollTrigger/labelToScroll()/).
- [Dovetail on Mobbin](https://mobbin.com/sites/sections/4d16efe4-3ace-4ac0-b2e7-5dd95aa3cfc0) uses a filled action beside a quieter outlined action in a dark setting. RoomBlockSignal applies that hierarchy with ivory and warm bronze. Hover adds a short highlight and a small directional cue on pointer devices. Press, keyboard focus and reduced-motion states follow [Carbon’s button specifications](https://www.carbondesignsystem.com/building-blocks/core/components/button/specifications), [Adobe Spectrum’s state guidance](https://spectrum.adobe.com/foundations/behavior/states) and [MDN’s reduced-motion reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion).
- Navigation, chapter buttons, footer groups and linked destinations use the same labeled line icons. The icons support scanning. Labels supply the destinations and actions.

## Commercial handoff

Use the annotated Friday decision in outreach to hotel revenue consultants and group-sales directors. Test the tagline against the annotated-decision offer, tracking qualified meetings, data permission and paid evaluation interest, with ad spend and consent logged separately. Compare the decision against a past case with its owner. At the annual pricing hypothesis, 42 equivalent customers yield approximately $1M ARR. Treat price, reach, renewal and implementation effort as variables to validate. Test consultant and property-system partner distribution. Use only permissioned histories for event-type benchmarks.

For subsequent pipeline tracking keep buyer, named operator, integration owner, pilot module, data permission, baseline, success threshold, pilot quote, signed scope, decision, source links and rights, demo URL, screenshot verification and next action. Before launch connect authorized intake and access, approve legal copy and verified profile destinations, confirm the approved domain, and submit the reviewed build to the intended GitHub/Vercel projects.

## Browser verification

Chromium rendered all 35 routes at 390 px and the home page at seven additional widths from 320 px to 1920 px. The 1440 px and 390 px journeys covered menus, the Friday comparison, source inspection with keyboard focus return, reviewer actions, session history, the unresolved wedding case, JSON downloads, the pilot preview and analytics payload exclusions. Desktop checks also exercised the entrance scroll motion, lift directory, motion toggle and local sign-in preview. Static checks resolved all internal links, anchors and asset targets.

The desktop and mobile Pickup Forecast captures show the simulated convention decision to hold 20 Friday rooms, with both alternatives, the signed agreement source, its date, the open upper-range question and the reviewer action. The mobile image captures the full workbench. The build and screenshots are local. Hosting and live delivery integrations remain launch work.

The refined lobby was verified through desktop wheel scrolling, chapter jumps, reverse camera movement, keyboard activation, the motion switch and skip link. CTA hover and pressed states were checked in Chromium. The 390 px touch layout was verified with reduced motion enabled.

See [the design archive and final QA evidence](design/README.md) for the editable logo sets, source artwork, and browser captures.
