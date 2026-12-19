# Đàm Phương Thảo — Marketing Portfolio

A static, company-first portfolio for Marketing Executive roles. The site uses semantic HTML, CSS and vanilla JavaScript. There is no package installation, framework, backend or mandatory build step.

The approved Portfolio V11 content and visual design remain the source of truth. This refactor separates pages, styles, interactions and media. See the [approved architecture and original audit](docs/refactor-plan.md), [original browser baseline](docs/audit/baseline-testing.md) and [implementation testing record](docs/testing-results.md). The testing record states which checks were actually performed and any remaining limitations.

## Pages and structure

```text
index.html                              Homepage; Projects, About and Contact anchors
about.html                              Legacy redirect to index.html#about
hoang-mon.html                          Compatibility entry for the old URL
pages/
  tuyensinh247/
    index.html                          Company overview
    performance-marketing.html
    marketing-automation.html
    campaign-marketing.html
    content-marketing.html
  clever-group/index.html
  hoang-mon/index.html
  thia-va-ngao/index.html
css/
  portfolio.css                         Shared design and preserved CSS cascade
  pages/                                Styles for the relevant company or case
js/
  preferences.js                        Storage access with an in-memory fallback
  theme.js
  navigation.js
  legacy-links.js                       Homepage compatibility for old hash URLs
  gallery.js
  video.js
  pages/                                Homepage, company and case interactions
assets/
  images/{common,tuyensinh247,clever-group,hoang-mon,thia-va-ngao}/
  videos/{tuyensinh247,clever-group,hoang-mon,thia-va-ngao}/
  documents/                            Existing CV PDF
docs/
  refactor-plan.md
  testing-results.md
  audit/                                Inventories, mappings and baseline evidence
README.md
AGENTS.md
```

Projects and Contact remain homepage sections; there are no separate empty pages for them. Tuyensinh247 has four existing case studies. Research and Event Marketing do not have independent source pages, so this refactor does not create them.

## Open locally

Open `index.html` directly in a browser. Classic scripts enhance the static Vietnamese HTML without fetching page content. Individual HTML files also open directly.

For an HTTP preview, run this from the project directory:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. Stop the server with Ctrl+C. This preview is optional and adds no project dependency.

Preference storage under `file://` varies by browser and may be isolated per document. If storage is blocked, controls still operate using the current page's in-memory fallback; cross-page persistence cannot be guaranteed in that situation. HTTP hosting provides a consistent origin for stored preferences. External Facebook/TikTok evidence requires network access and remains subject to the external service's availability.

## Static hosting

Publish the directory as static files on GitHub Pages, Netlify, Cloudflare Pages or another static host. No build command is required. Configure the host's publish directory to the directory containing `index.html` and preserve the nested folders.

All site links and media URLs must remain relative. A nested page uses paths such as `../../index.html` and `../../assets/images/...`. Avoid leading `/`, local machine paths and a global `<base>` tag: these break repository-subdirectory hosting or local files. Before release, preview both a root URL and a path such as `/portfolio/`, and open nested pages directly.

Publish only the website and intended documentation. The original-source archive is outside the project, and temporary scripts and source extracts are not deployment files.

## Update existing content

Edit the canonical page's HTML. Complete page content is present in the document; JavaScript enhances interactions and theme controls. Preserve semantic headings, existing media, approved wording, results and individual/team attribution.

Vietnamese content, captions, accessible labels and document titles are edited directly in the HTML. Brand/tool names remain intact.

Do not activate old illustrative demo helpers, add unfinished project content or invent case studies. The current Automation presentation is illustrative; it does not connect to business systems. Keep the existing Thỉa và Ngáo scope and development status.

## About content on the homepage

The full About content is part of `index.html#about`. Edit its experience timeline, education, tool labels/logos, CV and project links directly in `index.html`. The desktop layout uses a 30/70 split; narrow screens stack the columns. Styling is scoped in `css/pages/about.css`, loaded by the homepage.

`js/pages/home-about.js` plays the timeline light once on first entry using IntersectionObserver and respects reduced-motion preferences. Content remains visible without JavaScript. All portfolio headers link directly to `index.html#about` with the appropriate relative path; `about.html` is only a legacy redirect. Keep Contact in the existing footer, including the preserved Facebook destination.

## Vietnamese content and theme preferences

The site uses Vietnamese only. There is no language switcher or translation subsystem. All page content, document titles, media descriptions, campaign captions and dialog labels live in their HTML document. Edit them there; no dictionary synchronization is required.

Shared media dialogs use `#media-dialog-template` in the relevant page. Campaign controls/media are authored in its HTML, and Hoàng Môn magazine pages are authored in `#hm-magazine-pages`. Scripts only clone elements and manage interaction state.

Use `window.Portfolio.preferences.get(key, fallback)` and `.set(key, value)` for guarded storage. `thao-theme` stores `"light"` or `"dark"`. The earlier stored language setting is ignored. Hoàng Môn's editorial canvas keeps its approved warm palette while the shared navigation follows the chosen theme.

## Maintain shared navigation

Each canonical page contains a small static copy of the portfolio header. This is intentional so navigation works without fetched partials, including under `file://`.

When changing navigation, update **every canonical page listed above**. Preserve the Home, Projects, About, Contact and CV destinations, and the theme control. Keep control IDs and accessible labels consistent, and set each relative path from its own document's location. Do not add a second contact section to pages that already have one.

`js/legacy-links.js` translates known old homepage hashes into canonical document URLs; it is compatibility logic, not the main router. `hoang-mon.html` preserves the former standalone entry. Update the compatibility map only when an existing address needs to keep working.

## Add a company or case study

1. Confirm the content, evidence and design are approved. Use only public-safe material and real results.
2. Add a complete HTML document under `pages/<company>/`. A company overview is `index.html`; a case study has a descriptive filename beside it.
3. Copy the existing static portfolio header and correct all relative links. Give the document a meaningful title and language attribute.
4. Load `css/portfolio.css`, relevant page styles and only the scripts needed by the page. Use existing page conventions; do not introduce a build requirement.
5. Add approved text to a page dictionary. Load classic scripts in their required order; use `defer` for scripts that depend on the DOM. Keep preference initialization early, as in existing pages.
6. Add company assets to their company folders and link the new page from the existing company-first hierarchy. Keep related-case and back links consistent.
7. Run the relevant checks below and record the results. Update the page list and navigation checklist when a new canonical page is added.

Adding a case means adding an HTML file and an overview link, not adding a custom route or a full-page JavaScript template.

## Styles and approved appearance

`css/portfolio.css` preserves a historical cascade whose later rules override earlier ones. Repeated selectors are not automatically redundant. Do not reorder or deduplicate them without comparing the effective result. Keep shared tokens, typography, navigation, buttons, company-card hover behavior and light/dark behavior consistent.

Keep company rules scoped to their content containers. Clever Group's left-copy/right-collage hero depends on explicit grid sizes, aspect ratios and clipping. Hoàng Môn and Campaign have their own approved composition and must not apply broad selectors to the shared header. Preserve the main Liquid Glass identity, existing font stacks, colors, spacing, responsive breakpoints, media geometry and animations.

## Images, videos and CV

Place images in `assets/images/<company>/`, videos in `assets/videos/<company>/`, and documents in `assets/documents/`. Common imagery belongs in `assets/images/common/`. Keep descriptive relative URLs and existing filenames when moving originals.

Before moving an asset, identify **all** HTML, CSS, JavaScript, poster and dynamic-array references. Update the path manifest and validate every affected URL. Do not delete original media, even apparently unused files or duplicates, without separate approval. Do not regenerate, recompress, crop or transcode approved media as part of routine cleanup.

Preserve native video controls, `playsinline`, appropriate preload behavior and source aspect ratios. Do not add automatic playback. Some originals use HEVC, AV1 or VP9; browser/device codec support varies. Preserve the originals and document an actual compatibility limitation before proposing an alternative format.

The CV link must open `assets/documents/Dam_Phuong_Thao_Digital_Marketing_Executive.pdf`. Recheck all header and in-content CV links after any change.

Media preservation records:

- [Original inventory](docs/audit/asset-inventory.csv): 67 original files and checksums.
- [Original-to-current paths](docs/audit/asset-paths.csv): moved files, retaining original bytes.
- [Embedded-media inventory](docs/audit/embedded-media-inventory.csv) and [extraction mapping](docs/audit/extracted-media.csv): campaign payloads extracted without recompression or replaced by byte-identical existing files.

All 67 originals remain. Campaign extraction adds 17 unique media files; the other two embedded references reuse exact original matches. The resulting asset tree contains 84 files.

## Verify changes

Use [docs/testing-results.md](docs/testing-results.md) for the actual test results and unresolved issues. The following is a maintenance checklist, not a claim that every environment has been tested.

- Compare affected pages with the approved baseline at 1440, 1280, 768 and 390 px. Check horizontal overflow, typography, spacing, hover/focus behavior, Clever's hero and Hoàng Môn's editorial layout.
- Check every local link, image, video/poster, CV destination and meaningful anchor. Exercise direct URLs, refresh, browser back/forward and legacy entry links.
- Check Vietnamese content and light/dark, navigate between pages, and verify stored theme preference and unavailable storage behavior.
- Exercise image/video dialogs, keyboard controls, Campaign's post/image/caption interactions, and Hoàng Môn's magazine in both directions. Magazine order is page 1, pages 2–3, pages 4–5, page 6.
- Check native video metadata and actual playback separately; loading metadata alone is not proof of playback.
- Inspect console errors, failed requests and broken images under HTTP, a repository subdirectory and local files. Separate third-party network failures from missing local assets.
- Recheck original asset hashes against the manifests when changing paths. Document any untested browser, viewport, feature or external service explicitly.

## Original snapshot

The audit began without a Git repository. Git was subsequently initialized; commit `349ef03` preserves the original working website. A complete pre-refactor archive was also created outside the deployable directory at `/tmp/Portfolio_V11-original-2026-12-19.tar.gz`. Temporary archives are not a replacement for durable source control. The audit's statement that no repository existed describes the initial audit state.
