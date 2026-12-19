# Portfolio V11 — persistent project rules

## Context and authority

This is Đàm Phương Thảo's marketing portfolio for Marketing Executive roles. The approved Portfolio V11 website is the source of truth for appearance, copywriting, company facts, metrics, media, hierarchy and interactions. This project is a structural refactor, not a redesign.

Read `README.md`, `docs/refactor-plan.md` and `docs/testing-results.md` for architecture, the approved scope, actual checks and remaining limitations. The audit originally found no Git repository; Git now exists, with original snapshot commit `349ef03`. The external pre-refactor archive is `/tmp/Portfolio_V11-original-2026-12-19.tar.gz`. Do not put source archives or temporary extraction tools inside the deployable site.

The current user's explicit instructions take precedence over these project conventions. Carry out routine, reversible work within the authorized scope. Obtain approval before a design change, rewritten approved copy, new case-study content, regenerated media, transcoding, asset deletion or a mandatory build process.

## Preserve the approved website

- Preserve the main Liquid Glass design, hero composition, portrait, font stacks, colors, spacing, cards, hover/focus treatments, responsive behavior and animations.
- Preserve each company's visual identity. Clever Group's approved hero has company information on the left and a constrained collage on the right. Keep explicit image dimensions/aspect ratios, clipping and grid containment.
- Hoàng Môn uses a warm Natural Editorial palette with earthy green and campaign red/yellow accents. Preserve its hero, four individual product photographs, campaign introduction image, five campaign gallery images and three grouped videos. Avoid duplicating the patriotic product image unnecessarily.
- Preserve Hoàng Môn's six original magazine pages in order: 1, 2–3, 4–5, 6. Maintain next/previous controls, keyboard traversal, animation and image enlargement.
- The approved refactor includes a minimal Hoàng Môn mobile containment/wrapping fix for the previously overflowing result tiles. It does not authorize a broader redesign.
- Preserve Thỉa và Ngáo's existing content and development status; do not fill unfinished sections. The user approved its visual hero with two preview windows into the existing TikTok screenshot and larger project typography, styled only in `css/pages/thia-va-ngao.css`. Keep the existing introduction line exactly as requested; do not invent new taglines, contributions or results.
- Preserve About, career timeline, education, skills, contact details and the existing CV. The user moved full About content into `index.html#about`: approximately 30% experience timeline on the left, 70% introduction/education/tools on the right; stack on narrow screens. The timeline light runs once on first scroll entry and respects reduced motion. `about.html` is a legacy redirect only. Keep contact destinations together in the homepage footer, without duplicate contact sections.

## Architecture

- Use semantic HTML5, CSS3, vanilla JavaScript and static assets. No React, Vue, Next.js, TypeScript, backend, database or unnecessary dependencies.
- Keep the website usable without a build step, on static hosting under a repository subdirectory, and under `file://` where the browser permits.
- Company pages and individual case studies have independent HTML documents with semantic content, meaningful titles and normal relative navigation. Projects, About and Contact are homepage anchors. All shared About navigation points directly to `index.html#about`; keep the legacy `about.html` redirect usable and do not turn the native #about anchor back into a router route.
- The company-first hierarchy is homepage → company → case. Tuyensinh247 has four existing case documents: Performance, Automation, Campaign and Content & Social Media. The user now selects three cards (Performance, Campaign and Content) for the overview, displayed as three equal flex items in a single row spanning the full container width using `css/pages/tuyensinh247.css`; do not restore the fourth card without a request. Do not invent independent Research or Event pages.
- Keep small shared header copies in static HTML. Update all canonical pages when navigation changes; do not introduce fetched partials or a custom SPA router. Keep `js/legacy-links.js` limited to old-link compatibility.
- No nested HTML documents, full-page iframes, Base64 media blobs or large complete-page HTML templates in JavaScript. Preserve the external Facebook testimonial embed as existing evidence.
- Keep the DOM usable before enhancement. Avoid duplicate IDs, excessive inline code and unnecessary globals. Page initialization must tolerate missing elements and avoid duplicate event listeners.
- Load only relevant styles and scripts. Use classic external scripts and ordered `defer` loading for DOM-dependent logic; keep preference initialization early. Do not require ES modules or fetched content to display local pages.

## CSS boundaries

The original CSS contains historical overrides. Preserve the latest effective styling and rule order. Repeated selectors are not evidence that a rule can be removed. Keep intertwined shared rules in `css/portfolio.css` unless a narrower extraction is verified to preserve rendering.

Scope company-specific rules to their content containers. Hoàng Môn and Campaign's broad styles must not reach the portfolio header. Shared company-card rules used on the homepage must remain available there. Reuse existing custom properties and design tokens without introducing unapproved typography, colors or layouts.

## Vietnamese content and theme

- The user explicitly changed the site to Vietnamese only. All documents use `lang="vi"`. There is no language switcher, translation runtime, dictionary directory, language event or stored language preference.
- Edit approved Vietnamese copy, page titles, captions, accessible labels and dialog controls directly in the corresponding HTML document. Keep brand/tool names and established technical identifiers intact.
- Dialog and gallery content is authored in static HTML or HTML templates. Page JavaScript manages interaction state and clones the authored elements; do not move copy into JavaScript or recreate complete pages in scripts.
- Use `window.Portfolio.preferences.get/set` only for guarded preferences such as `thao-theme` (`"light"`/`"dark"`). Theme controls must work when storage is denied. Do not restore multilingual behavior without a new user request.
- Browser-specific `file://` storage isolation can prevent cross-document theme persistence; document that limitation.
- Hoàng Môn retains its approved warm editorial palette while the shared shell follows the selected theme.

## Content confidentiality and evidence

Do not add internal spreadsheets, customer records, private business data or sensitive source materials. Do not invent results, sales, rankings, metrics, project scope or individual contributions. Preserve distinctions between personal work and team achievements.

Hoàng Môn's existing campaign results are `1.000+` participations and the original toplist wording. Do not invent a numeric ranking. Preserve Tuyensinh247's actual approved claims and evidence. Automation is an illustrative presentation; do not connect to business systems or activate unrelated dormant demo code without an explicit request.

## Assets

Original asset inventory and SHA256 values are in `docs/audit/asset-inventory.csv`. Moves are recorded in `docs/audit/asset-paths.csv`; campaign extraction/reuse is recorded in `docs/audit/extracted-media.csv`.

- Retain all original media, including duplicates and apparently unused files. Do not delete them without verified non-use and approval.
- Before moving or renaming, identify and update every HTML, CSS, JS, poster, dialog and dynamic-array reference. Verify source and destination hashes and relative paths.
- Organize images and videos by company/purpose. Documents belong in `assets/documents/`; the existing CV is `Dam_Phuong_Thao_Digital_Marketing_Executive.pdf`.
- No local machine paths, root-absolute asset paths or `<base>` workaround in runtime files.
- Preserve source bytes and image quality. No regeneration, crop, recompression or transcoding without approval. Lazy-load only below-the-fold images where appropriate; retain critical hero loading.
- Preserve native video controls, `playsinline`, correct aspect ratios and appropriate preload. Do not add autoplay. Original HEVC, AV1 and VP9 files may have browser/device compatibility limits; report observed limits without altering originals.

## Verification and documentation

Run checks appropriate to the change. For structural, styling or interaction work, compare against the original at 1440, 1280, 768 and 390 px. Check all affected Vietnamese pages in light/dark, with particular attention to Clever's hero and Hoàng Môn's mobile containment.

Verify navigation, direct URL access, refresh, back/forward, anchors and legacy links; stored and denied-storage preferences; CV opening; image/video paths; actual playback; image/video dialogs; Campaign controls; magazine traversal and zoom; console errors; failed requests; horizontal overflow; local files; HTTP; and subdirectory hosting. Loading video metadata is not a playback test. Distinguish third-party network restrictions from local broken references.

Record actual tests and limitations in `docs/testing-results.md`. Never claim a feature, browser or viewport was tested unless it was exercised. Keep README, page mappings, asset manifests and navigation instructions synchronized with the implementation. Do not add tests that simply duplicate a reversible cosmetic change; prioritize meaningful checks of behavior, paths and visual preservation.
