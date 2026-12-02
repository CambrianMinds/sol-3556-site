# Sol 3556 standalone site

This folder contains the current Sol 3556 site, its downloads, its own tests and tools, and the locked dependencies needed to regenerate the measurement assets. The original migration copied 24 public files; its immutable baseline remains in `bundle-manifest.json`. The current distribution includes the focused boundary-measurement paper, the separate physical reconstruction companion and the reviewer brief. Document page counts and regional prediction summaries are updated by the research release exporter. `integrity-manifest.json` identifies the current bytes.

The presentation follows the supplied Sol 3556 redesign: an enlarged native photograph, annotated scene context, a four-step Observe / Measure / Predict / Compare demonstration, a research page and collaboration links. The annotated context JPEG is an earlier illustration, explicitly captioned; the complete calibrated native frame remains a separate download. The demonstration uses full-precision canonical coordinates translated into the crop, with no fitting or rescoring in the browser. All research links and runtime assets are local, so the site works offline. The original supplied redesign remains unchanged outside this repository.

Make future site edits here. The previous site-v01 folder remains a preserved working snapshot; there is no automatic synchronization between the two copies.

Public source repository: https://github.com/CambrianMinds/sol-3556-site. Live site: https://sol-3556.netlify.app. Netlify deployment settings and instructions are in [NETLIFY.md](NETLIFY.md). The publish directory is `public/`; no build command is required.

## Preview

From this folder, run:

```powershell
python tools/serve.py
```

Open **http://127.0.0.1:8766**. Python 3.12 is installed on the delivery computer. Serving uses only Python's standard library; Node and scientific packages are unnecessary for normal viewing. The server binds only to loopback and serves only `public/`. `/review/` is the technical pathway.

The public directory is the complete static distribution. Its archive, paper and other downloads are local files; no deployment, CDN, account or external font service is needed for local viewing. Keep this directory's contents together when copying it to a static host.

Some unchanged scientific documents describe commands and paths from the historical research checkout. Use the standalone commands below for this folder; the frozen archive also contains its own extraction/recomputation instructions.

## Folder contents

- `public/`: current pages, local assets, prediction data and approved research downloads.
- `tools/`: local server, integrity checks and regeneration from the included frozen archive.
- `tests/`: browser acceptance and canonical source checks.
- `source-documents/`: editable current reviewer brief and verification summary, outside the served directory.
- `bundle-manifest.json`: immutable original migration baseline for 24 public files.
- `integrity-manifest.json`: current reviewed public-file inventory and hashes.
- `requirements.lock`: the original frozen package's 25 pinned Python dependencies.
- `qa/`: generated check records and screenshots; not served and normally excluded from source control.

The superseded supplied HTML, essay, exploratory tool, reviewer contact research and outreach drafts are excluded. Historical source references inside the preserved scientific documents remain provenance, rather than runtime links to another local checkout.

## Browser tests

Node and npm are needed only for the developer tests. Playwright is pinned in the lockfile.

```powershell
npm ci --ignore-scripts
npx playwright install chromium firefox
npm test
```

The test runner starts and stops its own loopback server on port 8767. It checks Chromium and Firefox at desktop/tablet widths and at 320, 360, 390 and 430 px, including mobile introduction/photo order, all four demonstration steps, six anchors and eighteen withheld observations, full-precision overlay coordinates, keyboard/touch controls, static fallback, every local link and every public file's HTTP hash. Runtime requests outside the local server are blocked. Set `SOL3556_TEST_PORT` to change the test port.

## Regenerate measurement assets

Create a Python 3.12 environment in this folder and install the pinned requirements. A separate environment has already been installed for this delivery; it is generated and ignored, not a dependency on the former research environment.

```powershell
python -m venv .venv
.venv/Scripts/python.exe -m pip install -r requirements.lock
.venv/Scripts/python.exe tools/regenerate.py --check
.venv/Scripts/python.exe tests/prediction-source.py
python tools/verify_bundle.py
python tests/measurement-scale.py
```

On Linux/macOS, use `.venv/bin/python`. Package installation requires package access or a populated package cache. Reproduction itself reads the bundled unchanged ZIP and runs offline in temporary staging. Browser binaries are installed developer dependencies, not files copied from the original workspace.

Check mode is the default and does not change the public files. It regenerates native/cropped images, context image, comparison figure and prediction data; compares the canonical values and coordinates within 1e-10 native pixels; and records the result under `qa/`. The source test also perturbs withheld observations and checks that the registration centre remains unchanged.

`assets/geometry-display.js` is generated from `assets/prediction.json` so the four-step display also works when opening the HTML directly. To rebuild only that display file, run `python tools/build_geometry_display.py --write`; omit `--write` to check it. Full asset regeneration also verifies or refreshes this file. The builder translates source coordinates by the crop origin and preserves their full precision.

`--write` explicitly replaces regenerated presentation assets after the canonical checks pass. It never edits or repackages the frozen archive. The new export-command metadata identifies this local tool; the original copied prediction JSON retains its historical export command until explicitly regenerated.

After reviewing intentional site edits, run `python tools/refresh_integrity.py --write` to update the current integrity manifest, then rerun verification and tests. Without `--write`, that command only reports the file count. It refuses a changed frozen archive or central scores. The original `bundle-manifest.json` remains the immutable migration baseline; verification reports separately whether the site still matches that original copy.

Windows uses its installed Arial face for comparison-figure captions. Other systems use the Vera face supplied by ReportLab. Font fallback can change caption pixels; measurement data, image pixels and overlay coordinates remain checked separately. This delivery was verified on Windows, not a second OS.

## Relocation test

```powershell
python tools/relocate.py
```

This creates a temporary source-only copy, installs fresh Python/npm dependencies there, denies Python file access to both private checkouts and the original standalone folder, and runs integrity, regeneration, source and browser checks. It uses the machine's Python/Node, package cache and installed Playwright browser cache. No virtual environment or node_modules directory is copied. The temporary copy is removed after the test; results are retained in `qa/`.

## Frozen evidence and credits

The archive is `public/resources/sol-3556-independent-review-2026-11-24.zip`, 21,645,717 bytes, with 131 manifest-listed payload files plus the manifest. SHA-256:

```text
a935946965fc7107b941192953abdcd12c8089598b46b5005f177f59f9dda35d
```

Source imagery: NASA/JPL-Caltech/MSSS. Analysis, original code and figures: Justin Bogner/CambrianMinds. Code is MIT; manuscript and original figures are CC BY 4.0, as recorded by the frozen package. License notices are included at the project root. The authorized response address remains justinbogner@outlook.com.

The public-repository recommendations concern a separate full-study research release. They are private preparation material, not part of this site's public resources. Research documents are maintained in the private martian-revision workspace and
exported here through an explicit one-way allowlist. Website design stays maintained
in this repository. Do not copy the private site-v01 snapshot over this site.

Commit authoring changes in their owning repositories, then run
`python scripts/release_publication.py --publish` from martian-revision. That command
builds the current publications, exports approved resources, checks both repositories,
pushes their master branches and deploys the verified public directory to Netlify.
The default invocation compares only; --apply builds/exports/checks locally. See
PUBLIC-RELEASE.md in the research workspace for prerequisites and failure recovery.
GitHub pushes alone do not deploy this site. No Git continuous deployment is enabled.

## Quantitative explanation revision

The homepage distinguishes the 85-point joint fit from the six-anchor / eighteen-point
rear prediction. It explains RMS before using the term, gives physical equivalents
at the imaging distance reported by NASA, and compares the rear prediction with
a representative hair.
The common-scale SVG uses 293, 111, 75 and 61 micrometers. The technical scale note
under measurement protocols documents both instrument references, the original
focus-distance provenance and NASA's public 13-foot statement. The physical
companion discussion retains the separate product-camera transfer limitation.
Canonical pixel results are unchanged. The current paper, companion and brief
include the distance attribution; the frozen research archive remains unchanged.

Run `python tests/measurement-scale.py` to verify the conversions and proportional
SVG bars. `npm test` covers fourteen Chromium/Firefox viewport combinations,
including 390 px, all four stages through direct-file offline viewing, keyboard/touch,
explanation links and every public download's HTTP hash. Focused desktop/mobile
screenshots of findings, the final demonstration and the scale (including grayscale)
are generated in `qa/`. See `qa/README.md` for this revision's verification record.
