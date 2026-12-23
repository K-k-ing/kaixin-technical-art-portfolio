# Main homepage module contract

This document describes the main portfolio and its independent module boundaries. The previously approved main portfolio is published. On 2026-10-12, the user reviewed the local KIAN / EXPLORER integration (v9 code + v9 assets + v10 music) and explicitly approved GitHub Pages publication, including the default-on/manual-mute music change. The future standalone WORLDIR interactive module remains unimplemented.

## Ownership and generated output

The homepage source of truth is:

- `data/portfolio-content.json`: original bilingual biography, capabilities, experience, interests, contact, and homepage content.
- `data/projects.json`: five projects with categories, bilingual content, original media, and locale-specific detail URLs.
- `scripts/build-homepages.mjs`: dependency-free Node renderer for the three homepage routes.
- `design-tokens.css`: homepage design tokens, all prefixed `--kp-`.
- `homepage.css` and `homepage.js`: isolated homepage layout and behavior.
- `data/modules.json`: active Playground route and bilingual entry copy, plus inert future-module declarations.

The files `index.html`, `en/index.html`, and `zh/index.html` are generated. Do not edit them by hand: edit data or renderer and regenerate. Each generated file must include a notice naming `scripts/build-homepages.mjs`.

```powershell
node scripts/build-homepages.mjs
node scripts/validate-homepages.mjs
```

Both commands use the installed Node runtime and built-in modules only; no npm install or package dependency is required. Validation is read-only and performs no network requests. The generator writes the three homepages and four localized MATE compatibility redirects.

## Routes and language boundaries

| Route | Homepage language | Detail links | Resume HTML |
|---|---|---|---|
| `index.html` | English, default | `en/projects/*.html` | `en/resume-source.html` |
| `en/index.html` | English compatibility route | `projects/*.html`, relative to `/en/` | `resume-source.html` |
| `zh/index.html` | Chinese | `../projects/*.html` | `../resume-source.html` |

Existing `projects/*.html` stay Chinese and existing `en/projects/*.html` stay English. ROOT becoming English does not change the language of root detail or resume routes. The standalone MATE V2 project uses absolute HTTPS URLs in `data/projects.json`. Both `mate.html` and `asset-weathering.html` under each project's language directory redirect directly to that language's V2 page. The renderer maps legacy section IDs where possible. The Playground uses the same two destinations in `playground/projects-data.js`, chosen by `?lang=en` or the Chinese default. Keep the game simulation separate from the linked project.

Data stores asset and detail paths relative to the repository root, without a leading slash. The renderer rebases them for the output directory: `assets/...` becomes `../assets/...` in both nested homepages; `en/projects/worldir.html` becomes `projects/worldir.html` from the English compatibility homepage. Do not run literal string replacement over prose/HTML to rebase URLs.

The site is hosted under a GitHub Pages project subdirectory. Local `href`, `src`, `poster`, stylesheet, and script URLs must be relative to the containing file. Root-absolute `/assets/...` and `/projects/...` paths would incorrectly refer to the hosting domain root. Full HTTPS canonical/alternate metadata remains intentional; internal navigation does not use the deployment hostname.

English images are generally under root `assets/en/...`, but its PDF is under `en/assets/resume/Kaixin_Kang_Technical_Artist_Resume_EN.pdf`. The Chinese PDF and original DOCX are under root `assets/resume/`. Main-site rebuilds must preserve these standalone resume documents unless the user explicitly requests resume changes. The 2026-10-11 resume update places WORLDIR first in both HTML/PDF editions; the original DOCX remains archived unchanged.

Keep `#main`, `#work`, `#skills`, `#about`, `#interests`, and `#contact` in every generated route. Preserve root `#linkedin` as a compatibility target because unchanged Chinese detail pages link there. No real LinkedIn profile was supplied: never invent a URL or turn the existing placeholder into an external profile.

## Current and future module boundaries

| Module | Namespace | Phase 1 state | Navigation |
|---|---|---|---|
| Main portfolio | `kp-`; tokens `--kp-*` | Active homepage | Three generated routes |
| AI Playground | `playground-` integration; isolated document | `ready`, reviewed and approved for release on 2026-10-12 | Main navigation targets `#playground`; CTA opens `playground/space/index.html?lang=en` or `?lang=zh` |
| Future WORLDIR interactive module | `worldir-` | `coming-soon`, disabled | No href or route |

`data/modules.json` stores unimplemented future `href` values as JSON `null`, not dummy links. The `#playground` section now links to the independently integrated galaxy. Existing WORLDIR project detail links remain active and independent; the galaxy's WORLDIR station is explicitly a local simulation, not the real scene compiler.

### KIAN / EXPLORER integration (2026-10-12)

- Runtime entry: `playground/space/index.html`. Preserve the package's `space/` directory depth: three station modules import `../projects-data.js` and load recorded images from `../assets/evidence/`.
- Only required runtime JS/HTML/CSS, the image atlas, sky, atlas map, guarded music WAV, public project data and 14 recorded images are included. The legacy campus, tests, QA screenshots, private `.openai` hosting config, package manager files, music-generation tools and verification documents stay outside the public repository.
- No build, CDN, Three.js or server-side API is needed for this 2.5D Canvas experience. Main homepages do not preload its runtime/media.
- `portfolio-links.js` accepts only `lang=en` or `lang=zh` and maps return links to the matching homepage's `#playground`. No arbitrary return URL is accepted. Existing public case-study links are rebased to this site's locale-specific routes, including under the GitHub Pages project prefix.
- The supplied game UI remains Chinese. Both homepage entries disclose this, describe the four landings, and distinguish local simulations from live AI services. Returning to the English site does not claim an English game translation.
- `portfolio-integration.css` affects only this independent document. The existing game styles never load on the main portfolio. Navigating away releases the document; the game's station-specific cleanup stays intact.
- Per the user's 2026-10-12 follow-up, music is enabled by default and can be manually muted. Autoplay is attempted without overriding browser policy; if blocked, a trusted pointer/key interaction resumes it. A gesture on the mute control does not auto-unlock first, and manual mute survives station/visibility changes. Reload restores the default-on preference. Keep the supplied 68-second guarded WAV and its [2,66) loop; do not loop the whole file. Subjective listening and real-device audio output require user review.
- The prior `href="/"` legacy-game link is replaced with a real portfolio return, avoiding the GitHub Pages domain root. Portfolio returns are available in flight/NPC mode, the project menu and station footers.
- `ready` denotes an implemented entry, not blanket permission to deploy. This release was explicitly accepted by the user on 2026-10-12; later changes still require their own publication authorization.

Future integration, when separately authorized, must preserve these boundaries:

- A module owns a real route/container, namespaced CSS, namespaced data attributes, and its own assets. It must not replace main homepage content or claim global ownership of `body`, `window`, navigation, or lightbox behavior.
- A module receives explicit container/configuration inputs. Initialization must be idempotent and return a cleanup function for listeners, observers, timers, animation frames, and WebGL resources.
- Do not inject global CSS resets, alter legacy shared styles/scripts, or attach non-removable document-wide handlers. Any required document handler must be removed by the module's cleanup.
- Heavy media and runtime bundles load only after the user enters the module. Feature availability is determined by manifest state, never by treating a null href as a navigable target.
- Changing a future module to active requires an implemented route, keyboard/reduced-motion support, separate QA, and a new explicit scope decision. This Phase 1 manifest alone does not grant that authorization.

## Content and interaction contract

Five project identities must remain available in both languages: `worldir`, `mate`, `asset-pipeline`, `track-assembly`, and `ai-npc`. The asset-pipeline ID maps to the existing `ai-asset-pipeline.html` filename. Display ordering and categories are data-driven; do not duplicate descriptions inside the renderer.

Original project status and caveats remain visible. WORLDIR's real corridor screenshot and film are early experiment evidence, not proof of a completed generic production or v2 delivery chain. Screenshots are real project resources; do not use generated substitutes as project evidence. Preview videos expose controls, play only after user action, use `playsinline` and `preload="none"`, and retain useful still-image fallbacks. There are no dedicated Face Value or AI NPC videos in the existing media set.

The homepage remains useful without JavaScript. JavaScript enhances navigation, filtering, preview controls, and lightboxes; it must not be the only source of project links, content, or locale selection. New behavior belongs to `homepage.js`. Homepages must not load or modify the legacy `script.js`, WORLDIR/MATE/Track scripts, `styles.css`, `geometry.css`, or their localized copies.

## Validation and immutable baseline

`scripts/validate-homepages.mjs` checks:

- SHA-256 equality for 37 protected files. The original hashes remain intact. The `authorizedMateV2` entries pin only the four generated redirects, four pages with adjacent project links, and the two HTML and two PDF resumes with updated hyperlinks. The remaining case studies retain the approved theme-import exception.
- Three generated routes, correct HTML languages, generator notices, required compatibility anchors, and isolated assets.
- Every homepage local anchor/link, image, script, stylesheet, video/poster, source/srcset target, plus all protected detail/resume local anchor backlinks.
- The five locale-correct project links in every route; bilingual manifest entries, categories, media dimensions/alt text, and section completeness.
- `--kp-*` tokens, relative stylesheet resource paths, user-initiated videos, locale-aware Playground entry and inert unimplemented module state.

The portable protected baseline is stored at `scripts/protected-source-baseline.json`. It was copied from the read-only audit at baseline commit `ac675f8fe6b5dc1741f6a6de87a4322412055a1f`; it must not be regenerated from changed files. The original audit copy is also retained in the local task artifact directory outside the repository.

On another machine the default command uses the checked-in portable baseline. To use a separately retained trusted baseline, pass its location:

```powershell
node scripts/validate-homepages.mjs --baseline "C:/path/to/protected-source-baseline.json"
node scripts/validate-homepages.mjs --protected-only
node scripts/validate-homepages.mjs --json
```

The `PORTFOLIO_PROTECTED_BASELINE` environment variable is an alternative to `--baseline`. Validation fails when the baseline is unavailable, a protected file changes, or a local target/anchor is missing. Static validation does not replace browser checks of desktop/mobile layout, keyboard operation, focus restoration, media controls, contrast, reduced motion, and no-JavaScript access.

## Rollback boundary

The audited main baseline commit is `ac675f8fe6b5dc1741f6a6de87a4322412055a1f`. Initial homepage hashes are:

- `index.html`: `23495CA91017977ADD79374800A2C7BFA373415491CA11191D9E7C59F99E1957`.
- `en/index.html`: `1FB720D10B652E69878DDE849EF4F68532F8F1E85B6BE0EB0AD870C7BF99148D`.

Rollback is a separate, explicitly requested operation. First preserve current homepage work in a commit or recoverable copy. Restore only the two original homepage files from the baseline commit; do not reset or clean the workspace. The added Chinese route, isolated styles/scripts, manifests, renderer, QA, and this document can remain unlinked for recovery. Remove newly added files only after confirming they are unused and the user has authorized deletion. Never restore/overwrite unrelated user changes.

After restoring the original HTML, verify both hashes above and run the protected-only check. Re-run the renderer only when returning to the redesigned module, since it intentionally replaces those generated homepage outputs. No command in this document automatically pushes or deploys anything.
