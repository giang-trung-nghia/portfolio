# Skills & tools icons

The inline About section in `index.html#about` uses local SVG files in `assets/images/common/tools/`. Names are always visible below each logo/icon and available to screen readers. Existing case-study links are retained.

- Meta, Google Sheets, Google Apps Script, Google Gemini and Canva: [Simple Icons v13.0.0](https://github.com/simple-icons/simple-icons/tree/13.0.0/icons), CC0. The downloaded shapes use brand-colored SVG fills.
- CapCut: [SVG Repo](https://www.svgrepo.com/svg/515420/capcut), listed as CC0.
- Planning, research, automation, scriptwriting and production: original SVGs downloaded from [Lucide 0.468.0](https://github.com/lucide-icons/lucide/tree/0.468.0/icons), without changing their geometry or SVG bytes. See the retained [Lucide license](../assets/images/common/tools/LUCIDE-LICENSE.txt).

| Local file | Downloaded Lucide icon |
| --- | --- |
| `planning.svg` | [calendar-check.svg](https://raw.githubusercontent.com/lucide-icons/lucide/0.468.0/icons/calendar-check.svg) |
| `research.svg` | [users-round.svg](https://raw.githubusercontent.com/lucide-icons/lucide/0.468.0/icons/users-round.svg) |
| `automation.svg` | [workflow.svg](https://raw.githubusercontent.com/lucide-icons/lucide/0.468.0/icons/workflow.svg) |
| `scriptwriting.svg` | [file-pen-line.svg](https://raw.githubusercontent.com/lucide-icons/lucide/0.468.0/icons/file-pen-line.svg) |
| `production.svg` | [clapperboard.svg](https://raw.githubusercontent.com/lucide-icons/lucide/0.468.0/icons/clapperboard.svg) |

The earlier custom skill drawings have been replaced. Every icon currently used in this section comes from a downloaded library asset. Source URLs and hashes for the five replacements are recorded in [the download manifest](audit/tool-icon-sources.csv).

No new runtime dependencies, CDN requests or JavaScript were added. `css/pages/about.css` contains the page-specific tile and caption styling. Brand names identify existing tools and do not imply endorsement.

The Automation skill tile now uses the downloaded [n8n logo from Simple Icons v13.0.0](https://cdn.jsdelivr.net/npm/simple-icons@13.0.0/icons/n8n.svg) and the visible name `n8n`. The previous Lucide workflow asset is retained but no longer used by this tile.
