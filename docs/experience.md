# SPUFO website

## Public scope

The SPUFO pages show fingerprints, shoeprints and palm prints. Fingerprint quality scores help officers judge whether to take another photo. NIST file export applies to fingerprint and palm print traces. Describe integrations as work we build for an agency’s systems. Keep the app interface, the full feature list, scoring methods, export parameters and step-by-step demonstrations for private conversations.

The pages identify Twojo and the Zurich Forensic Science Institute and quote Dominik Hänni from the existing site copy. Preserve the app and website privacy disclosures.

Only publish `dist/`. Vite copies the entire `public/` tree, including unlinked images. Text in translations, metadata, structured data, lazy chunks and company pages is also public. Review those surfaces and artwork together. A crawler can read anything a visitor can download. Removing material from the next release cannot retract old releases, cached copies or coverage on other sites.

## Design and navigation

The cover pairs the original app mark and partner logo with a gallery of three illustrative traces. Choose a plus sign on a trace to enlarge that area. The SVG lens uses the same image as the print, with sampling points defined in a common coordinate system. Use the previous and next buttons, the arrow keys while a control has focus, or a horizontal swipe to change traces. Motion is user-initiated and respects reduced motion.

The hand-drawn office in `#field` shows a fictional case. Its three markers select a print and location note. The fingerprint note includes a fixed example quality score on the app’s 100-point scale. The site performs no analysis. Keep this score specific to the fingerprint and independent of the comparison slider. All three features are readable without making a selection. Keep marker coordinates in the same viewBox as `public/assets/experience/scene.svg`.

The folder under `#integrations` illustrates the two trace types eligible for NIST export. Keep actual records, biometric files and case photos outside the public site.

The image example at `#comparison` shows two aligned views of the same illustrative fingerprint used on the cover. CSS illustrates how light ridges on a dark surface can appear as dark ridges against a light background after inversion and contrast adjustment. The direction follows [NISTIR 8017, section 2.8.1](https://nvlpubs.nist.gov/nistpubs/ir/2014/NIST.IR.8017.pdf#page=25). The slider changes only how much of each view is visible. Keep the example label in each language and avoid claims about measured results or actual app output.

The security section describes offline casework, local storage and device authentication. Address lookup is optional and uses an external service. Check the app privacy notice when changing any data handling claims. Keep manual address entry, exports, system file sharing and the limits of backup exclusion in scope. Avoid guarantees about encryption, backup prevention or authentication on unconfigured devices.

The language menu lists each language in its own spelling. It opens on the saved language and supports arrow keys, Home, End, initials, Enter, Escape and Tab. Opening it closes mobile navigation.

The product is available at `/spufo` and the studio at `/twojo` on every host. The root opens the studio on `twojo.ch` and `www.twojo.ch` and SPUFO elsewhere. This keeps the existing forwarding from `spufo.ch` to `twojo.ch/spufo` working. Older product links under `/spufo/` lead back to the overview through the static fallback. The app privacy route remains available at `/spufo/datenschutz_app`. The website privacy statement retains its original English text.

SPUFO and Twojo share the navigation, language menu, footer, layout and form components in `src/components/experience`. Twojo loads separately and applies a dark theme to these components. The route list in `src/components/twojo/routes.ts` also supplies the static entry points and sitemap. Each brand has its own typed copy in German, English, French and Italian.

The project form at `/twojo/contact` also appears beneath each service. Visitors supply the subject and can include a phone number. Both brands use the existing Web3Forms destination.

The header links between the two brands use the browser’s view transition when available and respect reduced motion. Both sites share the same website privacy statement and legal notice. Twojo’s forms and footer link to `/twojo/privacy` and `/twojo/impressum` so visitors stay in the company navigation. Only SPUFO links to the app privacy policy.

The contact page handles general enquiries, demos and integration requests through the existing Web3Forms integration. The `interest=demo` and `interest=integration` links select a matching heading, introduction and email subject. Other values open the general form.

## Cloudflare Pages

Use `npm ci` and `npm run build` in the website repository. Upload the contents of `dist/` with `index.html` at the archive root. For a Git-connected Pages project, the build command is `npm run build` and the output directory is `dist`. The GitHub Pages workflow is independent of Cloudflare Pages.

The build writes a directory entry for each public route and a root `404.html`. Cloudflare Pages serves those entries directly and preserves query strings when normalizing directory URLs. No catch-all rewrite is needed. Use `wrangler pages dev dist` to check direct navigation and refreshes before uploading.

## Verification

- `npm run build` type-checks and bundles the site. The postbuild tests check the output for retired URLs, known technical terms, superseded imagery and source maps. They catch specific regressions and cannot judge new copy or inspect image contents.
- `npm run lint` and `npm run format:check` check the source.
- `npm test` runs desktop and mobile Chromium checks for the gallery, print comparison, navigation, language changes, layouts, accessibility, and enquiry states. Web3Forms requests are intercepted. No email is sent.

## Artwork

The built-in image generation tool created the three illustrative prints below. They use no case material or app screenshots. The originals were encoded as WebP for the public build. The room, magnifier and case folder are original SVG illustrations.

### `public/assets/experience/fingerprint.webp`

Use case: ads-marketing. Square image, ultra-high-resolution macro scan for the cover of an expensive minimalist Swiss forensic design journal. ONLY the print on brilliant PURE WHITE #ffffff, a single huge strikingly real black powdered latent FINGERPRINT imprint at a lively diagonal, slants 32 degrees clockwise, fingertip toward the UPPER RIGHT, base toward the LOWER LEFT. Whole centered print fills 85 percent of square canvas with white margins on all sides. Strong oval thumb impression with exceptionally detailed curving LOOP WHORL centered in middle, tightly packed organic fine black friction ridges, real distinctive bifurcations, natural voids and pore dots. Deep rich charcoal-black against pure white. Crisp intricate linework with uneven pressure and exquisitely tactile black powder granules breaking apart and gently scattered like stardust around the edges, particularly along the trailing lower left, slightly smudged broken margins, ghostly imperfect wisps of ridge patterns fading away. Elegant, sophisticated forensics macro photography, stark, analog high resolution tactile ink-on-paper texture. 2D straight on. Never vector, never outline icon. No actual hand or skin, no objects, no text, no graphics, no border, no numbers, no watermark, no drop shadows, no color, no vignette, uniform pure white background.

### `public/assets/experience/footprint.webp`

Use case: ads-marketing. Square fine art forensic photography. On a perfectly pure flat white #ffffff background, a single black charcoal powder shoeprint, the isolated dry dusty imprint of a hiking sneaker outsole, sole of the shoe left in fine dark fingerprinting powder. Top-down forensic photograph, see the unique intricate, segmented geometric rubber tread impression in rich soot BLACK and irregular transitions to patchy grey-white. Analog, super high detail and natural abrasion, fading and missing patches, grainy dusty specks dispersed at the edges. This is just the vivid black two-dimensional contact impression, not a shoe. Single beautiful graphic centered diagonal composition with the toe pointing to the upper right and heel to lower left, 35 degrees clockwise tilt, entire print fills 88 percent of square, especially strong texture on ball of foot. Clean white space all around the print, no cropping. Minimalist stark monochromatic Swiss forensic design journal. No other objects, no floor texture, no logo, no text, no numbers, no border, no ruler, no shadows, no graphics or watermark.

### `public/assets/experience/palm.webp`

Use case: ads-marketing. A square high-resolution macro forensic scan for a minimal Swiss forensic design journal. Only one authentic-looking black powder PALM PRINT on pure flat white #ffffff. Show an isolated, complete adult open hand impression with the palm heel at the lower left, the fingertips reaching up toward the upper right, thumb spread on the left, the print angled approximately 22 degrees clockwise. Anatomically correct four naturally separated long fingers of different lengths and one shorter thumb. The full palm impression is very prominent with beautifully detailed organic skin friction ridges, tiny pores, distinct light branching creases, and characteristic uninked white voids in the concave areas, interrupted ink at finger joints. Strong dark charcoal-black areas. The whole mark fills 88% of the square canvas with clean white space around every fingertip, no cropping. Rich velvety black, irregular ink transfer and tiny granules and flecks of black forensic powder dispersed around the edges particularly at heel, like a real tactile dusty impression, high contrast sharp black and white print. Flat straight-on 2D top-down macro photograph. This is only a black mark on white, no physical hands, nails or visible skin, no wrist, no other objects, no vignette, no scene, no shadows, no border, no graphics, no letters, no logos, no numbers, no color. No outlined illustration, no vector.
