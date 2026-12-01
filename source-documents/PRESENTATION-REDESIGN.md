# Presentation redesign

Implemented the supplied Sol 3556 static redesign in the maintained public site.
The presentation changes the homepage, research page, styling and geometry
demonstration. It does not change the scientific paper, source imagery,
measurements, numerical scores, research downloads or frozen archive.

- Research links point to local verified downloads rather than GitHub raw URLs.
- The annotated context JPEG is labeled as an earlier illustration. The native
  calibrated DRXX frame remains available separately.
- `tools/build_geometry_display.py` generates full-precision crop coordinates
  and ellipse parameters from the canonical prediction JSON. The supplied
  rounded transcription is replaced by this reproducible generated file.
- The four steps separate observation, front/dorsal measurements, six-anchor
  positioning and eighteen withheld rear observations. Keyboard and touch
  controls support moving backward, restarting and hiding the marks.
- The original coordinates, orthogonal comparison locations and scores are
  independently checked against the frozen source. No model is fitted in the
  browser, and displayed residuals are not magnified.
- With JavaScript disabled, the photograph, research content and local static
  prediction-comparison link remain available; inactive controls are hidden.

The browser suite checks both pages at six widths in Chromium and Firefox,
including local links, payload hashes and no external runtime dependencies.
Scientific source recovery and image regeneration remain independently runnable.
Production deployment is separate from committing or pushing this source.
