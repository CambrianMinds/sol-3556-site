# Local verification output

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
