# Original V11 baseline testing

Captured 19 December 2026, before implementation. The website source and original assets were unchanged throughout the audit.

Browser: installed CocCoc Chromium **156.0.8078.102**, automated using Playwright-core installed in a temporary directory outside the project. No project dependencies or build tooling were introduced. All audit browser and local-server processes were closed afterward.

## Checks actually performed

| Check | Result and scope |
| --- | --- |
| Route rendering | All 13 current hash identifiers loaded over HTTP: index, companyts, performance, automation, campaign, creative, clever, hoangmon, about, companyclever, companyhoangmon, companytiktok, tiktok. |
| Responsive measurement | Each identifier measured at 1440, 1280, 768 and 390px: 52 samples. No top-level document horizontal overflow; top-level visible images loaded. This does not imply every embedded document fits. |
| Clever hero | Separate text/collage columns at 1440/1280/768px; stacked at 390px. No measured overlap. Post-image dialog opened. |
| Hoàng Môn inner layout | Fits at outer widths 1440/1280/768px. **Existing overflow at 390px:** iframe width 358px, inner document scroll width 433px. |
| Magazine | Traversed page 1 → 2–3 → 4–5 → 6 → 4–5 → 2–3 → 1. All six images loaded; endpoint buttons disabled correctly. Zoom opened and Escape closed it. |
| Original local videos | All 18 MP4 files briefly played muted through the existing page video elements. Playback time advanced and readyState 4 was observed. These checks exclude the campaign's separate embedded video. |
| Preferences | VI/EN and light/dark selections persisted across HTTP reload/navigation from Clever to Tuyensinh247. Existing company iframe language/theme gaps remain as described in the plan. |
| History / refresh | Company overview → Performance → Back → Forward, then Performance refresh, retained the expected route/content. |
| Local files | Home, Clever and Hoàng Môn wrapper loaded through `file://`; visible Home/Clever images loaded, and Hoàng Môn iframe content/first magazine page appeared. |
| Real documents / CV | `index.html` and `hoang-mon.html` returned HTTP 200. The existing CV returned HTTP 200 with `application/pdf`. PDF popup rendering was not tested. |
| Missing independent pages | companyts.html, performance.html, automation.html, campaign.html, creative.html, clever.html and about.html returned HTTP 404, as expected for the current hash architecture. |
| JavaScript runtime | No JavaScript `pageerror` event observed. Console was not clean; see below. |

The Hoàng Môn overflow originates in the results `.tile` containing `.stat` text **Toplist**. At a 358px inner viewport, the tile occupies x=238.8…432.9px. The 48px stat text imposes a minimum content width, and the grid expands past the viewport. The outer iframe masks this problem. A narrowly scoped responsive containment/wrapping correction is included in the proposal for approval; no fix has been applied.

Console/network observations: a missing `favicon.ico` returned 404; the external Facebook embed emitted a Content Security Policy violation. Changing routes also aborted pending media/Facebook requests. Do not report those aborted requests as missing local assets or claim that the baseline console is error-free.

## Retained evidence

- [52 route/viewport measurements and initial interactions](browser-measurements.json)
- [Completed supplementary checks](browser-supplemental.json)
- [Hoàng Môn mobile overflow measurements](hoang-mobile-overflow.json)
- [All original assets and checksums](asset-inventory.csv)
- [Embedded campaign media and extraction actions](embedded-media-inventory.csv)

The initial measurement report ends with a test-harness timeout: it attempted to press Next after the magazine correctly disabled Next at page 6. The supplementary report uses the corrected traversal and completes it successfully. The timeout is not a website bug.

Seven before screenshots are retained:

| Page | Desktop | Mobile |
| --- | --- | --- |
| Home, full page | [1440px](baseline/index-1440.png) | [390px](baseline/index-390.png) |
| Clever, full page | [1440px](baseline/clever-1440.png) | [390px](baseline/clever-390.png) |
| Hoàng Môn, first 1000px of viewport | [1440px](baseline/hoangmon-1440.png) | [390px](baseline/hoangmon-390.png) |
| Campaign, first 1000px of viewport | [1440px](baseline/campaign-1440.png) | Not captured |

The JSON evidence retains original local test URLs and temporary artifact paths as historical measurement data. These are not deployment paths or website code.

## Source/media inspection

Both HTML files and the decoded campaign document were inspected for routes, content, CSS order, scripts, translations, preference handling, asset references and interactions. All 67 original media files were inventoried with format/size/checksum and applicable dimensions/video metadata. All six original magazine images were visually inspected; their printed page numbers agree with the array order 1–6. All 21 literal Hoàng Môn asset paths exist.

The original MP4s use H.264, HEVC, AV1 and VP9. Successful playback starts in this installed browser do not establish support in other browsers or devices, nor full-duration playback/audio correctness. No media were transcoded or modified.

## Not tested / pending after approval

- Any refactored site or before/after comparison: implementation has not been authorized yet.
- Exhaustive Campaign rail/carousel/caption/lightbox interactions or its embedded-video playback.
- Facebook video playback availability.
- Denied/unavailable storage behavior, or cross-document `file://` preference persistence.
- Every anchor, outbound link, image dialog item or keyboard path.
- CV popup behavior and browser PDF rendering.
- Full video duration, audio quality or seeking.
- HTTP repository-subdirectory deployment.
- Other browser engines, operating systems, physical devices or touch interaction.

These are verification tasks for implementation, not passed checks. Additional original screenshots/states should be captured before the corresponding runtime code changes.
