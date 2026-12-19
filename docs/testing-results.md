# Refactor results — 19 December 2026

> Current site: Vietnamese-only content is stored directly in HTML. The earlier bilingual test results below are historical. See the Vietnamese-only update at the end for current checks.

The approved structural refactor is implemented. The site remains HTML, CSS and vanilla JavaScript with no mandatory build or new runtime dependencies. Open `index.html`, or serve the directory with `python3 -m http.server 8000`.

## Delivered architecture

Ten canonical documents replace the hash-rendered pages. Projects and Contact remain homepage anchors. Small duplicated static headers provide consistent navigation without fetched partials. Legacy hashes and `hoang-mon.html` forward to the real documents. Each document contains its approved content before JavaScript runs.

Shared styles preserve the original intertwined cascade in `css/portfolio.css`; contiguous Performance, Automation, Content, Clever, Campaign and Hoàng Môn styles load only on relevant pages. Campaign/Hoàng Môn classes and canvas styles are isolated. Container queries preserve their former iframe viewport typography and breakpoints. No empty page stylesheets were created.

External classic scripts separate storage, theme, translations, navigation, dialogs, video coordination and page interactions. Dictionaries contain the existing Vietnamese/English strings. No full-page JavaScript templates or local-document iframes remain. The existing external Facebook video embed remains.

All 67 original assets were moved into company/purpose folders without changing their bytes; all original files, including apparently unused files and duplicate logos, are retained. Seventeen unique campaign media were extracted losslessly; two embedded matches reuse existing files. The result is 84 media files. Source-to-target media references pass 86 checksum checks (67 originals plus 19 embedded references). See [asset paths](audit/asset-paths.csv) and [extracted media](audit/extracted-media.csv).

The homepage HTML decreased from 13,725,110 to 6,905 bytes by externalizing content, styles, scripts and campaign media. This is document size, not a claim about total site download size.

## Page mapping

| Old hash/document | Current file |
| --- | --- |
| index / #index | `index.html` |
| #index/work, #work | `index.html#work` |
| #index/contact, #contact | `index.html#contact` |
| #about | `about.html` |
| #companyts | `pages/tuyensinh247/index.html` |
| #companyts/ts-work | `pages/tuyensinh247/index.html#ts-work` |
| #performance | `pages/tuyensinh247/performance-marketing.html` |
| #automation | `pages/tuyensinh247/marketing-automation.html` |
| #campaign | `pages/tuyensinh247/campaign-marketing.html` |
| #creative | `pages/tuyensinh247/content-marketing.html` |
| #clever / #companyclever | `pages/clever-group/index.html` |
| #hoangmon / #companyhoangmon / hoang-mon.html | `pages/hoang-mon/index.html` |
| #tiktok / #companytiktok | `pages/thia-va-ngao/index.html` |

## Fixed problems

- Major pages and case studies now have real direct-access URLs, native history and refresh behavior.
- Removed whole-page Campaign/Hoàng Môn iframe height and modal-coordinate dependencies.
- Removed the homepage's embedded campaign document/Base64 media and unreachable historical demo/rendering helpers. Automation remains the original static illustration.
- Corrected legacy nested-hash anchor access by forwarding to ordinary document anchors.
- Removed Clever's inline close handler; scoped page scripts initialize only on relevant pages.
- Preferences persist between real pages and use guarded in-memory fallback when storage is denied.
- Fixed Hoàng Môn's existing mobile Toplist result clipping by stacking its two result tiles only below a 400px canvas width, preserving the 48px typography.
- Corrected a Campaign container-query syntax issue found during implementation testing; all target widths now fit.

## Tests actually performed

Environment: installed CocCoc Chromium 156.0.8078.102, using temporary Playwright-core tooling outside the project. No browser-test package or mandatory test/build dependency was added to the site.

| Test | Result |
| --- | --- |
| Static integrity | `python3 tools/check_site.py` passes: 10 pages, local links/anchors, IDs, original/extracted media hashes and CSS URLs. |
| JavaScript syntax | `node --check` passes for every shared, page and translation script. |
| Responsive pages | All 10 pages at 1440/1280/768/390px: 40 measurements, no document horizontal overflow, loaded images, one semantic main per page. |
| Language | VI/EN control exercised on all 10 pages; existing translated page titles update. Hoàng Môn editorial content intentionally remains VI. |
| Preferences | Language/theme persist across actual HTTP pages and reload; toggles work with localStorage denied. |
| History | Browser Back/Forward and refresh preserve the expected pages. |
| Static subdirectory | HTTP checks run under `/Portfolio_V11/`, including links, interactions, media and CV. |
| Local files | Home, Clever, Hoàng Môn and Campaign load with content through `file://`. |
| Legacy access | `#companyts/ts-work` reaches the real section; old Hoàng Môn document redirects successfully. |
| Galleries | Performance evidence dialog loads the organized image and closes/removes on Escape; Clever image enlargement works. |
| Magazine | Page sequence 1 → 2–3 → 4–5 → 6 and back; image zoom and Escape pass. |
| Campaign | All five posts, initial second-image state, image/caption/proof dialogs, arrow keys, Escape, English heading/caption pass. |
| Video | All 19 local videos, including extracted Campaign video, start muted and advance playback time. This does not establish full-duration/audio/cross-browser correctness. |
| CV | Existing PDF returns HTTP 200 with PDF MIME type. |
| JavaScript runtime | No pageerror events during final page and interaction runs. External Facebook requests were blocked in root checks to avoid third-party loading interference. |

Evidence: [page measurements](audit/refactor-pages.json), [interaction/media checks](audit/refactor-interactions.json), [Campaign layout and interaction verification](audit/campaign-verification.json), [original baseline](audit/baseline-testing.md).

### Visual comparison

Before/after screenshots preserve exact image dimensions for the homepage and Clever at desktop/mobile:

| Page / width | Screenshot dimensions | Pixels differing by more than 8 RGB levels |
| --- | --- | --- |
| Home 1440 | 1440 × 1648 | 0% |
| Home 390 | 390 × 1821 | 0.45% |
| Clever 1440 | 1440 × 4211 | 0.021% |
| Clever 390 | 390 × 5656 | 0.257% |

Small nonzero differences remain in rendered screenshots; the comparison does not establish pixel identity in every state. Campaign's hero, headings, active story, social section and results match original computed width/height/font/padding/gap/display/grid values at all four target widths, evaluated at the original frame widths. Campaign screenshots are retained at all four sizes.

Before screenshots: [baseline directory](audit/baseline/). After screenshots: [after directory](audit/after/).

## Known limits and untested scope

- Hoàng Môn's source has no full English editorial translation or approved dark editorial palette. Its navigation respects preferences while the editorial canvas remains Vietnamese and uses its approved warm palette.
- Browser-specific file-URL storage isolation can prevent cross-file preference persistence. HTTP persistence and safe file loading were checked; file persistence across every browser is not guaranteed.
- Other browser engines, physical touch devices, full video duration/audio/seeking, Facebook playback, all outbound links, every gallery item and CV popup/PDF rendering were not exhaustively tested.
- The original media use H.264, HEVC, AV1 and VP9; preserve originals. Playback in the tested browser does not guarantee support elsewhere.
- Not every language/theme/viewport combination has an exported screenshot comparison. The original baseline recorded third-party Facebook CSP errors; availability of that external embed remains outside local-site control.
- Shared CSS intentionally retains historical overrides to preserve appearance. Further cleanup requires visual comparison.

Original working files remain in Git snapshot `349ef03` and the external archive `/tmp/Portfolio_V11-original-2026-12-19.tar.gz`. The temporary archive may be cleaned by the operating system; Git provides the durable original snapshot. No commit, deployment or publishing action was performed by this refactor.

## Skills & tools follow-up

At the user's request, About's tool lists were replaced with 12 icon tiles using 11 local SVG assets (Meta is reused for Ads Manager and Business Suite). Brand tools use logos; non-brand skills use line icons. Original names remain in accessible labels and hover/focus tooltips, and all case-study links remain. Styles load only on About via `css/pages/about.css`. [Icon sources](tool-icons.md).

Checks performed: static site integrity passed; all 12 displayed icons loaded in CocCoc; the affected page fit at 1440/1280/768/390px across VI/EN and light/dark states (16 combinations); keyboard focus exposed the tooltip; no page JavaScript errors occurred. Desktop/mobile section screenshots were captured in temporary test output; the mobile screenshot was visually inspected. No new runtime package or network requirement was introduced.


### Downloaded-icon correction

At the user's request, the five custom skill drawings were replaced with original downloaded Lucide 0.468.0 SVGs. Brand logos remain the downloaded Simple Icons/SVG Repo assets. Geometry is not hand-drawn or regenerated. Download URLs and SHA256 values are recorded in `docs/audit/tool-icon-sources.csv`; Lucide's license is retained with the assets. All five SVG documents parse successfully and match their recorded download hashes; static site integrity passes. The existing page markup, CSS, tooltips and case-study links are unchanged. No additional browser run was performed for this asset-only correction.

### Visible logo captions

Per the user's request, every current logo/icon on About now has its name displayed underneath, replacing hover-only tooltips. The page currently contains 10 icons; existing user content edits and project links were preserved. Browser checks passed at 1440/1280/768/390px in light/dark: all 10 captions are visible below their corresponding icon, every image loads, and no horizontal overflow or JavaScript errors were observed. The static integrity check also passed.


### n8n skill tile

Replaced the About skill tile label Marketing Automation with n8n and its downloaded local SVG logo. Existing case-study links and styling remain unchanged. The downloaded SVG parses successfully and identifies n8n; static site integrity passes. No additional browser run was performed for this icon/text replacement.

### Contact button colors

At the user's request, the footer Email button now has a strong blue gradient and the telephone button a coral-red gradient, both with white text and a subtle shadow/hover treatment. Rules are scoped to footer contact actions, shared by Home and Thỉa và Ngáo. Browser checks passed on both pages at 1440/1280/768/390px in light/dark: computed button backgrounds/text match the requested palette and neither document overflows horizontally. Static site integrity also passes. Links and content are unchanged.

## Vietnamese-only update

The user explicitly requested removal of all internationalization and direct editing of Vietnamese content in HTML. This supersedes the original bilingual architecture and earlier language-maintenance requirements.

Implemented:

- Removed the language switcher from every canonical page, all translation bindings, the translation runtime and the ten dictionary scripts. The old language storage preference is no longer read or written.
- All documents declare Vietnamese. Page titles and general interface headings/navigation use Vietnamese; brand/tool names, campaign titles, technical identifiers and approved metrics remain intact.
- Existing Vietnamese case-study content, campaign captions, accessibility copy and dialog labels are authored directly in HTML. Media viewers clone static HTML templates. Campaign's static modal controls and media descriptors are in its HTML. All six magazine images/alt labels are authored in its HTML template, with a single cover visible before JavaScript runs.
- JavaScript only handles interactions, media selection and guarded theme preferences. No full-page JavaScript content rendering, dictionaries or language events remain.
- Renamed the theme button's shared styling class from `lang` to `nav-toggle`. Theme switching and stored `thao-theme` preferences remain.
- Updated README, AGENTS, the directory tree and static integrity checks for the Vietnamese-only architecture. Historical audit/test records remain labeled as historical.

Validation in CocCoc Chromium:

- All 10 pages at 1440/1280/768/390px in light and dark: **80 states**, no horizontal overflow and no JavaScript page errors.
- Stale stored English preference does not change Vietnamese document language. No language controls or translation bindings remain.
- All 10 pages display static Vietnamese content under `file://` with JavaScript disabled. Hoàng Môn has exactly one initial magazine cover.
- Performance image viewer loads its image and closes with the Vietnamese control; the UGC video viewer starts playback from its HTML-authored dialog template.
- Magazine traverses page 1 → 2–3 → 4–5 → 6 and back with loaded images; zoom/Escape pass.
- All five Campaign posts, photo/caption/proof dialogs, next/previous controls and keyboard navigation pass.
- Interactive Campaign and magazine also pass through local file URLs. HTTP checks ran under the `/Portfolio_V11/` subdirectory.
- `python3 tools/check_site.py` and syntax checks for every remaining script pass. All original media checksum checks still pass.

Evidence: [Vietnamese-only browser checks](audit/vietnamese-only-checks.json). Facebook requests were blocked during automated HTTP checks; third-party video availability, other browser engines, all outbound links and full-duration playback were not re-tested. The pre-change source backup is outside the deployable project at `/tmp/Portfolio_V11-before-vietnamese-only.tar.gz`.

### Tuyensinh247 three-card row

The company overview now keeps the user's three selected cards on one compact row. Page-only rules in `css/pages/tuyensinh247.css` cap the row at 1080px, use three equal columns and reduce typography/arrow spacing for narrow screens. The user's latest labels, links and three-card selection are preserved. A missing closing anchor in the edited first card was repaired.

Browser checks passed at 1440/1280/768/390px in light/dark: exactly three sibling card links, matching row positions, contained titles/labels, and no document horizontal overflow. Desktop/mobile section screenshots were captured and visually inspected; mobile number spacing was adjusted after inspection to avoid arrow overlap. Static integrity checks pass. Other page grids remain unchanged.

### Full-width flex correction for the three cards

The user clarified that the three cards should fill the entire row. The earlier 1080px cap and three-column grid have been replaced with a full-width, non-wrapping flex container and three equal `flex: 1 1 0` items. Original desktop title scaling is restored; narrow-screen containment remains.

Browser verification passed at 1440/1280/768/390px in light/dark: container width equals its parent, first/last cards align with the row edges, all three cards have equal widths and the same row position, text remains contained and the document has no horizontal overflow. At 1440px, cards are now approximately 427px wide instead of 347px. Static integrity checks also passed.

### Tuyensinh247 hero images without captions

At the user's request, removed all three figure captions and source links from the company overview hero. Images and alt text are retained. Page-scoped styling replaces the caption panels/padding/shadows with a 2px white frame around each image, preserving existing image ratios and arrangement. Static integrity and original-media checks pass; no additional browser run was performed for this cosmetic update.

### Clever selected-work heading style

The two numbered selected-work headings now use italic text and `var(--cg)` (#139bb8), matching the contribution subtitle. Styles are scoped to the two `h2.cg-work-title` elements; other headings are unchanged. Static site integrity passes. No browser run was performed for this cosmetic change.

### Thỉa và Ngáo visual opening

The user authorized a layout update to make this page's first section more visual while preserving project content. The user explicitly chose to keep the existing introduction line; it is unchanged.

The new static hero pairs prominent project typography with two photographic windows into the original TikTok screenshot. Either preview opens the complete original evidence image. The source media files are untouched; previews use CSS positioning only. The existing TikTok channel link is moved into the hero alongside an anchor to real evidence. Original context/contribution text, metrics and qualifications, insight, evidence descriptions, video captions and both videos remain. The following sections use a cleaner context/result layout and two-column video presentation on desktop. Page-only styling is in `css/pages/thia-va-ngao.css`; shared pages/navigation are unchanged.

Verification:

- Eight responsive/theme states (1440/1280/768/390px, light/dark): images load, no horizontal overflow and no JavaScript page errors.
- DOM text comparison with the pre-change page confirms identical overview/contribution copy, evidence headings/descriptions, video captions, metric text and introduction. Original video sources/posters also match.
- Both hero previews open the full original screenshot; original evidence lightbox and Escape close behavior pass.
- Both existing videos start playback inline and in enlarged dialogs. No autoplay was added.
- Hero evidence anchor, local files and HTTP subdirectory hosting pass.
- Static integrity and original-media checksum checks pass.

Evidence: [layout/interactions](audit/thia-va-ngao-layout.json), [preserved content](audit/thia-va-ngao-content.json), [desktop opening](audit/after/thia-va-ngao-1440.png), [mobile opening](audit/after/thia-va-ngao-390.png). The two retained screenshots show the first 1000px of the viewport and were visually inspected. No cross-browser, full-duration-video or external TikTok-availability claim is made.

## About merged into the homepage

The user requested replacing the homepage About preview and separate About content page with a full inline section. `index.html#about` now contains a desktop 30/70 layout: the five existing experience entries on the left; introduction, education, CV and ten tool labels/logos on the right. Small screens stack the columns. Existing personal facts, dates, role descriptions, education text, tool labels and CV destination match the prior About page. The existing homepage introductory paragraph is retained. The portrait remains in the existing homepage hero.

`css/pages/about.css` now scopes the integrated design to #about. `js/pages/home-about.js` uses IntersectionObserver to reveal the timeline light once on first entry; its downward sweep lasts 2.8 seconds and respects reduced motion. Content stays visible without JavaScript. All portfolio headers now link directly to the homepage anchor. `about.html` remains a small redirect/fallback link for old URLs, and the old hash compatibility script no longer treats #about as a separate route. The existing contact footer retains Email/phone and now also includes the previous About Facebook destination.

Checks performed in CocCoc:

- Four widths (1440/1280/768/390), light/dark: desktop columns measured in a 3:7 ratio; mobile stacked; all ten tool labels present; no document overflow or JavaScript page errors.
- Content comparison against the immediately previous About page: all five timeline entries, education text, role, tool labels and CV target match. All three contact destinations remain in the single footer.
- Timeline starts on entry, has one animation iteration, completes with the light hidden, and remains revealed on returning. Reduced-motion content is visible without the animation.
- Old About URL redirects correctly; direct #about has no redirect loop; navigation from the nested Clever page reaches the homepage section.
- Local static content works with JavaScript disabled. Static checks pass for nine canonical pages plus two legacy entries, including anchors, local assets and original media hashes. New page script syntax passes.

Evidence: [checks](audit/inline-about-checks.json), [desktop section](audit/after/home-about-1440.png), [mobile section](audit/after/home-about-390.png). Both viewport screenshots were visually inspected. The pre-change code backup is `/tmp/Portfolio_V11-before-inline-about.tar.gz`; no original media were modified. Checks do not establish behavior in other browser engines.
