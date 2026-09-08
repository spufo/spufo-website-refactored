# SPUFO experience

The visual direction is Swiss editorial precision: graphite, warm white, signal orange, generous typography, real product photography, and restrained motion. The hero occupies the available viewport below the header. Its pointer-operated lens magnifies conceptual fingerprint artwork; it does not demonstrate a biometric analysis feature.

## Architecture

The SPUFO experience owns `/`, `/spufo`, capability, contact and legal routes. The retained Twojo pages load separately. Secondary pages are lazy loaded; navigation focus and scroll restoration run after route content commits. The four locale files share one typed content shape. Fonts are self-hosted with their OFL licenses.

Motion respects the browser's reduced-motion preference and responds to preference changes. The opening sequence stops and reveals its content when motion is reduced. Touch interaction does not depend on hover effects. Workflow tabs support arrow keys, Home and End; the mobile menu supports Escape and focus return.

The evidence workbench carries one illustrative fingerprint through four stages, using a persistent image card with animated transforms. Capture guides, a genuine browser-rendered before/after comparison, detail magnification and an original-file selection demonstrate the workflow. Controls retain their values across stages. The untouched image remains represented throughout. The workbench uses the generated conceptual hero art; no private biometric test fixtures, fabricated quality scores or simulated heatmaps are used. It performs no forensic analysis.

Dominik Hänni's testimonial and role are restored from the original website's existing translations. The two original excerpts are displayed as separate attributed quotations, with the efficiency quotation given visual prominence. They are not combined into a newly invented continuous statement.

The details section contains three interactive instruments. The reference view zooms into an actual ArUco ruler in the existing public `About_Image.jpg` product photograph. A keyboard- and touch-operated lens magnifies the shared brand macro artwork by 2.1, with consistent image coordinates. Photographic sheets unfold to show overview, trace and illustrative history using the product photo and its crop. Each illustration has a native control, persistent state, reduced-motion behavior and a separate capability link. No measurements, quality scores or evidentiary records are generated. Shared base resets use low specificity so component typography and spacing remain authoritative.

The contactless section presents an existing product screenshot as one hand view, four selectable presentation crops and a closer individual view. The original overview remains visible. Motion changes card layout; the action stays in the scene and precedes the newly available images in keyboard order. This is an explicitly labelled illustration, not live biometric processing. The guided capture sequence is right fingers, right thumb, left fingers, left thumb (4 + 1 + 4 + 1), verified against the prototype's person capture slots and review screens. Four guided groups do not guarantee exactly four photographs or ten automatically accepted images.

## Product claims

Copy was checked against the sibling `for-prototype` documentation and plugin READMEs, especially camera, export, architecture and quality/security documentation. iOS support, Android development, supported ruler scaling, original retention, image edits, quality assessment, local storage, export formats and contactless beta status are distinguished explicitly. Quality assessment is not identification. The site makes no certification, universal resolution, immutable audit, encryption or Android parity claims.

## Assets

- `public/assets/experience/trace-hero.webp`: generated conceptual artwork, optimized from a 1536 × 1024 PNG.
- `spufo-devices.webp`: optimized from the repository's existing HeroMockup product artwork.
- `field-capture.webp`: optimized from the existing field photography.
- `contactless-capture.jpg`: real screenshot from the sibling prototype repository.

Hero artwork prompt: “Use case ads-marketing. Conceptual brand art for SPUFO. One cinematic extreme macro latent fingerprint revealed by fine orange/copper forensic powder on near-black graphite glass. 3:2, 1536 × 1024. Fingerprint entirely in the right 55%, diagonal from bottom right to upper center right, cropped at the bottom. Left 45% almost pure #111310 negative space. Scientific precision, luxury editorial photography, tactile, studio side light, restrained #fa6039 copper and silver flecks. No hands, people, devices, text, logos, UI, grid, smoke, neon, decorative objects or watermarks.”

## Verification

`npm run build` checks TypeScript and creates the production bundle. `npm run lint` checks source. `npm test` runs desktop and mobile Chromium interaction checks, including tall viewports, motion preferences, localization, keyboard navigation, route focus, FAQs, accessibility scans and contact form states. Screenshots are written to Playwright test output for visual review.

Contact submissions use the existing Web3Forms integration. Automated QA intercepts requests and verifies failure, retry, pending and success behavior without sending enquiries. Live email delivery and physical iOS/Android device testing have not been exercised. Product capabilities described here are those documented in the supplied source; this website work does not qualify or certify the mobile app.

The static build emits route entrypoints and a fallback page for direct navigation on static hosts. The optional Sites manifest associates this checkout with its private hosted preview. The GitHub origin is kept separate from that hosting destination.
