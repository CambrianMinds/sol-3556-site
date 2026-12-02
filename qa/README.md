# NASA distance attribution, 2 December 2026

The current release has 25 public files, including measurement-scale provenance.
The primary paper and companion each have six pages; the brief has two. The
People account of NASA spokesperson email correspondence is linked visibly
from the introduction and technical scale note. Canonical coordinates, images,
scale-graphic proportions and frozen archive bytes are unchanged.
All fourteen Chromium/Firefox viewport cases pass, including 320, 360, 390 and
430 px, local links, download hashes and all demonstration stages.
Desktop/mobile scale and demonstration screenshots were inspected. The
research release also verifies 171 protected review files, 82 frozen suite
files, 605 run-evidence files and nine release-safety tests.

The following sections describe earlier presentations and verification runs.

# Local verification output

## Quantitative explanation revision

The conversion check gives 0.292818 mm per original pixel, 0.1109194584 mm
for 0.3788 px, and 0.0610232712 mm for 0.2084 px. The apparent-diameter
comparison is 0.521%, rounded to 0.52%. All four SVG bars have a common origin
and one linear scale; hair diameter is explicitly representative.

The current browser suite covers fourteen Chromium/Firefox combinations at
320, 360, 390, 430, 768, 1024 and 1440 px. It exercises all four demonstration
stages, canonical coordinates, keyboard/touch, explanation anchors, static
fallback, direct-file offline operation, local links and all public HTTP hashes.
Focused screenshots are named `<browser>-<width>-findings.png`, `-compare.png`
and `-scale.png`; 320/1440 scale screenshots also have grayscale versions.
Capture-only styles hide the sticky header and skip link in focused screenshots
to prevent fixed controls obscuring the photographed section.

Scientific regeneration and the source-coordinate test pass: frozen scores and
coordinates agree within 1e-10 native pixels; source/comparison images are
byte-identical. Integrity verification checks all 131 archive payload files.
The original migration baseline is preserved. The previous sections below
describe earlier deliveries, rather than the current presentation inventory.


## Current presentation redesign

The redesign has 24 public files. The scientific images, canonical JSON, paper,
brief and all research downloads retain their pre-redesign hashes. The added
context JPEG is explicitly an earlier annotated illustration. Display data is
generated from the canonical JSON with full precision and checked by both the
source test and browser acceptance test.

`browser-tests.json` now checks the four-step demonstration in twelve
Chromium/Firefox viewport combinations, keyboard and touch operation, static
fallback, local links and all HTTP payload hashes. Current screenshots use the
redesigned markup. The original migration and relocation records below describe
the preceding presentation; their source data remain unchanged.

Tests and regeneration checks write their records and screenshots here. These are developer artifacts, outside the served public directory. Installed dependencies, browser binaries and generated QA are not part of the public source recommendation.

Verified delivery: 24 copied public files match the migration baseline; the frozen ZIP has the required SHA-256 and all 131 payload checks pass. `regeneration-check.json` records canonical data agreement and byte-identical generated images on Windows with the 25 pinned dependencies in a fresh environment.

`browser-tests.json` covers 12 Chromium/Firefox viewport combinations, local links/download hashes, keyboard/touch, static fallback, clipboard states and no external runtime asset requests. `relocation-test.json`, `relocated-browser-tests.json` and `relocated-regeneration-check.json` record the independent temporary-copy test with fresh dependency installs and original checkout access denied. The test shares only system toolchains, package cache and installed Playwright browser binaries.

Screenshots `relocated-360.png`, `relocated-430.png` and `relocated-1440.png` show the tested copy. No Safari, physical-device or second-OS coverage is claimed. The full 36-stage public-research clean-room release gate remains a recommendation in the separate review report; this verification concerns the standalone site and frozen measurement assets.
