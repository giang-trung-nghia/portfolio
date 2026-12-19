# Portfolio V11 — audit and proposed refactor

Date: 19 December 2026. Status: **approved and implemented; subsequently changed to Vietnamese-only content at the user’s request**.
> Current architecture: the user subsequently requested Vietnamese-only HTML. Translation dictionaries, language controls and the language runtime were removed. The original audit/proposal below records the earlier bilingual state. See README and testing results for current maintenance rules.


The user approved this proposal on 19 December 2026. The sections below retain the original audit and proposed architecture as historical context. Implementation is complete; see [testing results and final changes](testing-results.md) and [README](../README.md) for the actual final structure and verification. This is a structural refactor of the existing approved design and content.

## 1. Current project

```text
Portfolio_V11/
├── index.html             13,725,110 bytes
├── hoang-mon.html             10,150 bytes
└── assets/                67 original files, 149,127,511 bytes
```

At the original audit there was no Git repository, package manifest, build process, framework, external script dependency or local project guidance file. Git snapshot `349ef03` was present before implementation and preserves the original site. Existing font stacks use locally available fonts. Main portfolio typography resolves to Arial/Segoe UI; Hoàng Môn uses Georgia headings and system-ui body text. The embedded campaign uses Arial.

The asset directory contains 42 WebP images, 6 JPEG images, 18 MP4 videos and the existing CV PDF. The [asset inventory](audit/asset-inventory.csv) records every original asset's size, SHA-256 checksum, format, dimensions, video metadata and reference classification. No assets will be deleted.

Source fingerprints before any implementation:

| File | SHA-256 |
| --- | --- |
| `index.html` | `c248c68ae7c5ec9c5ca0b9c99dfff7182130280a27f9dd0ac4ce1071535b850f` |
| `hoang-mon.html` | `b0d549c3ae1a8c9ad46776a629f0421ebf27fe6ff7b04898460714393233154a` |

### Rendering and navigation

`index.html` initially contains an empty `#app`. One inline script supplies the content, translations, rendering, navigation, media handling and page interactions. Its `resolveMarkup()` function (`index.html:197`) converts normal-looking `.html` template links into hash routes. Physical files such as `about.html` and `performance.html` do not exist.

Seven project records and four company records feed the renderers (`index.html:199–200`). The live site has thirteen hash route identifiers including aliases, representing ten distinct pages. Tuyensinh247 has exactly four current case studies: Performance, Automation, Campaign, and Content & Social Media. Event Marketing and Research have no separate existing route and will not receive invented pages.

Home contains the hero, expertise shortcuts, company cards, About preview and Contact footer. About has its own Contact section. Other pages deliberately omit the generic footer in several cases; the refactor must preserve this to avoid duplicate contacts.

Hoàng Môn is a separate HTML document, currently embedded in the main site through `#hoang-frame` (`index.html:253–254`). It can also be opened separately at `hoang-mon.html`. Campaign is another complete HTML document encoded inside the main script and rendered through `#campaign-frame` using `srcdoc` (`index.html:251,254`). Both use parent/child messages for document heights and dialog positioning.

### CSS and interactions

Two inline stylesheet blocks in `index.html` contain 51,072 characters. Their historical override order is meaningful: base → Liquid Glass → V3 → V4 → V6 → Performance → Tuyensinh247 → Social → editorial covers → Clever. Repeated selectors include `.navlinks`, `.cover` and `.wrap`; deduplicating them by selector would change the design.

The final Clever collage constraints and clipping rules (`index.html:193`) and the responsive hero grid (`index.html:192`) are essential. Tuyensinh247 card styles are also used by the homepage, so they cannot all be moved to a stylesheet loaded only by the company page.

Existing interactive behavior to preserve:

- Home company-card hover/focus treatments and existing animations.
- VI/EN translations, dynamic labels and theme switching.
- Image evidence dialogs, video dialogs, native video controls and pausing other videos when one starts where currently implemented.
- Clever Group post-image enlargement, including keyboard activation.
- Campaign's five-post rail, image groups, caption dialog, screenshot dialog, image navigation and arrow keys.
- Hoàng Môn's galleries and six-page magazine: page 1 → pages 2–3 → pages 4–5 → page 6, then reverse, with keyboard navigation and zoom.

Automation currently displays a **static illustrative dashboard** and explanatory workflows. Older dashboard filter and registration-validation demo helpers remain in the script but are unreachable from the current renderers. The refactor will preserve the current static presentation rather than activate those unused demos.

### Preferences and content gaps

The main site already guards localStorage access. Preserve the keys and values: `portfolio-lang` uses `"0"`/`"1"`; `thao-theme` uses `"light"`/`"dark"` (`index.html:202,254,259`).

Campaign receives the parent's initial language and contains its own language control, but its original header/control is hidden by the document's final CSS. Hoàng Môn's current document has Vietnamese content only, with some English headings; it does not receive the portfolio's language or theme. Neither embedded document inherits the parent's dark theme.

The proposed shared shell will persist both preferences on every page. Existing company content and palettes remain authoritative. This proposal does **not** authorize inventing full Hoàng Môn English translations or a new dark editorial palette: absent source translations will be listed as a pre-existing coverage gap. The existing main-site Hoàng Môn summary contains some bilingual strings, but not translations of the full independent page. Under an English preference, its shared navigation will switch while the editorial container remains explicitly `lang="vi"`. Theme will affect the shared shell while the approved light editorial palette remains intact.

### Asset findings

The main script's `MEDIA` registry has 47 entries. Forty-six are empty historical entries whose files already exist externally. The remaining entry is `campaign-approved.html`: 13,603,644 Base64 characters representing a 10,202,731-byte HTML document.

That decoded campaign contains 19 embedded media payloads: 18 images and one video. Two match existing assets byte for byte (`ts247-logo.webp` and `campaign-cover.webp`). The remaining 17 payloads need lossless extraction to external files: 16 images and one video, totaling 7,425,964 bytes. The [embedded-media inventory](audit/embedded-media-inventory.csv) records their checksums and reuse/extraction actions. This will preserve original bytes, with no recompression or regenerated media.

All 21 literal Hoàng Môn asset paths resolve. `cg-event.webp` and `launch-3.webp` appear to be referenced only by the unused MEDIA registry; retain them. `assets/hoang-mon-2.jpg` is a missing **dormant** project cover reference, bypassed by the active Hoàng Môn renderer. Do not treat it as a currently broken visible image or substitute a new image. The two existing Hoàng Môn logo files are byte-identical; retain both unless deletion is separately approved.

Original videos use H.264, HEVC, AV1 and VP9. All 18 local MP4s briefly played in the available browser, but this does not establish cross-browser codec support. Preserve originals; transcoding is outside this proposal.

## 2. Proposed page mapping

Canonical links will be ordinary relative HTML links. The company-first hierarchy stays intact.

| Existing location | Proposed independent file |
| --- | --- |
| `index.html`, `#index` | `index.html` |
| `#work`, `#index/work` | `index.html#work` |
| `#contact`, `#index/contact` | `index.html#contact` |
| `#about` | `about.html` |
| `#companyts` | `pages/tuyensinh247/index.html` |
| `#companyts/ts-work` | `pages/tuyensinh247/index.html#ts-work` |
| `#performance` | `pages/tuyensinh247/performance-marketing.html` |
| `#automation` | `pages/tuyensinh247/marketing-automation.html` |
| `#campaign` | `pages/tuyensinh247/campaign-marketing.html` |
| `#creative` | `pages/tuyensinh247/content-marketing.html` |
| `#clever`, `#companyclever` | `pages/clever-group/index.html` |
| `#hoangmon`, `#companyhoangmon`, `hoang-mon.html` | `pages/hoang-mon/index.html` |
| `#tiktok`, `#companytiktok` | `pages/thia-va-ngao/index.html` |

Keep Projects and Contact as homepage anchors. Do not create empty `projects.html`, `contact.html`, Event or Research pages. The existing `#impact` handler has no corresponding live section; do not create content for it.

A small compatibility script on the homepage will translate known old hashes into canonical document URLs, including their real anchors. It will not render content or intercept normal links. Keep `hoang-mon.html` as a small compatibility entry with an ordinary fallback link to the canonical Hoàng Môn page. There is no evidence that the other old `.html` template names were independently deployed, so they do not need a second set of physical alias pages.

## 3. Proposed directory structure

```text
Portfolio_V11/
├── index.html
├── about.html
├── hoang-mon.html                 # legacy entry only
├── pages/
│   ├── tuyensinh247/
│   │   ├── index.html
│   │   ├── performance-marketing.html
│   │   ├── marketing-automation.html
│   │   ├── campaign-marketing.html
│   │   └── content-marketing.html
│   ├── clever-group/index.html
│   ├── hoang-mon/index.html
│   └── thia-va-ngao/index.html
├── css/
│   ├── portfolio.css              # shared tokens, base, layout, components, themes
│   └── pages/
│       ├── home.css
│       ├── about.css
│       ├── tuyensinh247.css
│       ├── performance.css        # also loaded by Automation where needed
│       ├── automation.css
│       ├── campaign-marketing.css
│       ├── content-marketing.css
│       ├── clever-group.css
│       ├── hoang-mon.css
│       └── thia-va-ngao.css        # only if existing unique rules justify it
├── js/
│   ├── preferences.js
│   ├── theme.js
│   ├── i18n.js
│   ├── navigation.js
│   ├── legacy-links.js            # homepage compatibility only
│   ├── gallery.js
│   ├── video.js
│   ├── translations/
│   │   ├── shared.js
│   │   └── [existing page translations].js
│   └── pages/
│       ├── campaign-marketing.js
│       ├── clever-group.js
│       └── hoang-mon.js
├── assets/
│   ├── images/
│   │   ├── common/
│   │   ├── tuyensinh247/
│   │   ├── clever-group/
│   │   ├── hoang-mon/
│   │   └── thia-va-ngao/
│   ├── videos/
│   │   ├── tuyensinh247/
│   │   ├── clever-group/
│   │   ├── hoang-mon/
│   │   └── thia-va-ngao/
│   └── documents/
├── docs/
│   ├── refactor-plan.md
│   └── audit/
├── README.md
└── AGENTS.md
```

This is the proposed final structure, not a claim that it has been implemented. Create only files with real responsibilities; no empty stylesheets, font folder, framework files or mandatory build tooling.

### HTML and shared navigation

Each canonical page will contain its complete semantic content in the HTML file, initially Vietnamese. JS will enhance translations and interactions, rather than generate entire pages. Extract the exact effective content from the existing dedicated renderers, not unused project-data fallbacks.

Duplicate the small static portfolio header where needed, with correct relative links and identical controls. Keep a single documented navigation checklist in README for updating all headers. Do not use fetched partials or a custom main-page router.

Hoàng Môn will contain its existing editorial content directly, preserving the hero, four product photographs, introduction image, grouped videos, design gallery and magazine. Its editorial canvas will be isolated from shared navigation. Campaign will similarly become normal page content, retaining its own approved composition and in-content anchor links. Keep its currently hidden legacy header hidden rather than reveal an extra navigation bar. Remove full-document iframes and their resize/modal-coordinate messages after the replacements work. The external Facebook testimonial video embed is separate evidence and must remain.

### CSS extraction and preservation

First extract both main CSS blocks byte-for-byte in their original order and verify them. Then separate contiguous, demonstrably page-specific blocks incrementally, keeping relative rule order and checking computed styles/screenshots before removing anything.

`portfolio.css` will initially keep the intertwined shared cascade together, with documented sections for existing custom properties, typography, layouts, components and light/dark rules. This conservative boundary avoids a token/base/theme split that would silently reorder historical overrides. Shared homepage company-card rules, including Tuyensinh247's card, remain shared. Further splitting is conditional on evidence that rendering is unchanged.

Load only relevant page styles. Keep Clever rules scoped to its `.cg` page container and preserve the final collage sizing rules. Scope Hoàng Môn and Campaign's broad selectors to their content containers, keeping shared navigation outside those selectors. Preserve existing dimensions, breakpoints, colors, typography and animations. Any necessary visual alteration outside these agreed structural changes requires a separate explanation and approval.

### JavaScript, translations and preferences

Use classic external scripts with ordered `defer` loading. No ES-module or translation-fetch requirement, so local `file://` loading stays possible. Keep initialization guarded against absent DOM elements.

- `preferences.js`: guarded storage and in-memory fallback, retaining current keys.
- `theme.js`: initialize and persist the existing theme, with early preference application where needed to avoid flashes.
- `i18n.js` and page dictionaries: map existing VI/EN text, accessible labels and attributes to static markup. No large complete-page HTML strings; small interaction fragments remain acceptable.
- `navigation.js`: shared control behavior only; ordinary links provide navigation, refresh, back and forward.
- `gallery.js` / `video.js`: reusable evidence dialogs and existing playback coordination, loaded on pages that use them.
- Page scripts: existing campaign rail/dialogs, Clever zoom and Hoàng Môn magazine/zoom. Automation receives no new live integrations or invented interactions.

Campaign will use the visible shared portfolio language control; any retained hidden legacy control must read the same preference. Theme and language switching must not replace page containers wholesale or duplicate listeners.

### Asset paths and confidentiality

Create an explicit old-path → new-path manifest before moving assets. Retain original filenames where possible; organize by company/purpose. Common assets include the portrait, logos used across pages and CV. Extract embedded campaign payloads losslessly, reusing byte-identical existing files.

Resolve every reference from its actual document or stylesheet: root pages, nested company pages, CSS URLs, posters and JS media arrays all need correct relative paths. No root-absolute URLs, local machine paths or `<base>` workaround. Verify deployment at a repository subdirectory as well as at the server root and under `file://`.

Preserve videos and native controls; keep no-autoplay defaults, correct aspect ratios and appropriate preload behavior. Preserve critical hero-image loading and apply lazy loading only where it will not affect the approved initial layout.

No internal spreadsheets, customer records, source business systems or new performance claims will be added. Preserve exact public results and their individual/team attribution. Retain all original media, including apparently unused files; no deletions without verified non-use and approval.

## 4. Incremental implementation after approval

1. Create a dated complete backup **outside the deployable project directory**, with source and media checksums. There is no existing Git history to protect the original. Capture remaining before screenshots and interaction baselines before runtime edits.
2. Extract shared styles and scripts conservatively; verify the original rendering before further separation.
3. Extract the complete homepage, About and static shared navigation. Preserve Projects/Contact anchors and add legacy-link compatibility.
4. Extract Tuyensinh247 overview and its four real case studies. Decode Campaign, externalize embedded media and replace its full-page iframe. Verify direct URLs and existing interactions after each page.
5. Extract Clever Group, preserving its left-copy/right-collage hero and all evidence.
6. Extract Hoàng Môn directly, preserving its editorial layout, grouped videos, six-page magazine order and zoom behavior. Keep the legacy entry URL usable.
7. Extract the existing Thỉa và Ngáo page without expanding its content or development status.
8. Complete the asset move manifest, update every affected reference and verify byte preservation. Remove only source helpers proven unreachable after the new equivalents pass checks; retain original media.
9. Complete the test matrix, fix confirmed technical regressions within scope, and document unresolved issues. Write README and AGENTS around the actual final implementation.

## 5. Verification and acceptance

The [baseline testing record](audit/baseline-testing.md) distinguishes source checks from browser checks. Before/after comparison is pending implementation; no refactor has been tested or completed yet.

After approval, compare original and refactored pages at widths **1440, 1280, 768 and 390 px**, covering all ten unique pages, VI/EN and light/dark states. Prioritize Clever hero containment and Hoàng Môn editorial layout. Compare screenshots, content, effective typography, spacing and media dimensions; do not hide regressions by changing the baseline.

Verify every local link and asset, direct document access, refresh, browser back/forward, real anchors and legacy routes; check the CV opens the existing PDF. Exercise all galleries, keyboard paths, Campaign controls, magazine traversal in both directions and image viewing. Check media metadata and actual video playback separately. Record console errors, HTTP failures, broken images and horizontal overflow.

Repeat relevant checks under local files, an HTTP server and a subdirectory URL. Test stored preferences across page navigation and denied localStorage access. Browsers may isolate `file://` storage by document; preserve safe per-page operation and document any browser-specific persistence limit instead of promising a guarantee the platform does not provide. External Facebook/TikTok content and links need network availability and may impose third-party restrictions.

Final deliverables after implementation: working static site, final directory tree, old/new URL and media mappings, architecture summary, actual bug-fix list, evidence-based test results, known limitations, README and AGENTS. AGENTS will preserve design constraints, company-first architecture, static/local compatibility, confidentiality and testing rules. README will cover local use, static deployment, company/case creation, content/media updates, translations, shared navigation and validation.

## 6. Problems targeted, not yet fixed

- Independent major-page/case URLs do not currently exist; content and rendering are mixed in one script.
- Campaign's embedded document and Base64 media inflate the homepage and mix unrelated responsibilities.
- Whole-page iframes complicate heights, modals and preference propagation.
- Company CSS depends on frame boundaries or shared historical overrides.
- Direct initial nested hash URLs such as `#index/work` do not explicitly scroll after rendering; the scrolling logic only runs on `hashchange`.
- Hoàng Môn's 390px embedded mobile layout has an inner scroll width of 433px inside a 358px frame, clipping content. The result tile containing the 48px “Toplist” stat forces the grid beyond the viewport. The proposal includes a minimal responsive containment/wrapping correction after extraction, preserving the approved typography, colors and desktop layout. See the baseline record for measurements.
- Hoàng Môn lacks full existing English translations and a source-defined dark editorial theme. Preserve and report these gaps without inventing content/design.

The audit itself made no runtime changes. The approved implementation is recorded in the testing results. Approval does not permit redesign, rewritten copy, new case studies, generated media or fabricated results.
