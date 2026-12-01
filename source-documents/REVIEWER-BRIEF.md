# Sol 3556: a geometric investigation

Justin Bogner / Cambrian Minds Media | 30 November 2026

## Observation and principal results

Curiosity Mastcam product **3556MR1025170721700585C00** shows a small, partly embedded object with a near rim, far arc and upper boundary. Source imagery: NASA/JPL-Caltech/MSSS. Quantitative investigation: Justin Bogner.

A common-section, common-axis image-plane model fits **85 stations at 0.3788 native image pixels RMS**: 35 front, 24 rear and 26 dorsal. In a separate test, the front/dorsal geometry is fixed and **six rear anchors** register the rear centre. The resulting curve predicts **18 withheld rear observations at 0.2084 native image pixels RMS**. RMS aggregates residual size across the scored observations.

## What the geometry suggests

Separate visible boundary families agree with a shared geometric construction, and the rear arc can be tested against observations withheld from its registration. This coordination motivated the investigation into possible manufacture. Manufacture is a formation hypothesis; the measurements supply a quantitative basis for examining it.

## Requested review

Please examine extraction polarity, boundary correspondence, nearby-pebble exclusion, section and common-axis constraints, rear registration, separation of anchors and holdouts, residual definition and scoring. A focused review of the coordinate result is valuable.

The frozen claim index identifies **G1** (joint fit) and **G2** (rear prediction). Both refer to reproduction/reproducibility/runs/revision-final/workspace/audit/predictive-validation/results.json, at /full_m1_fit/total_rms_px and /sparse_rear_registration/test_rms_px respectively. Implementation: reproduction/reproducibility/cylinder_suite/science/core.py and baseline.py.

The prediction score uses signed orthogonal distances from observed stations to the registered ellipse. Displayed comparison locations are the feet of those distances at the observed sampling locations. Only the six anchors enter rear registration; front/dorsal measurements determine the fixed shape.

## Additional prediction protocols

The **guarded three-family prediction, 0.7233 px RMS**, splits each family's ordered stations into five contiguous blocks. Each fold withholds one block in all three families and excludes two neighbouring stations on either side from training. The model is refitted to the remaining stations; held-out residuals are pooled across folds.

**Guarded contiguous rear holdouts, 0.2429 px RMS**, apply the same five-block/two-neighbour guard to rear registration with fixed front/dorsal shape. **Entire dorsal family withheld, 1.9092 px RMS**, fits front/rear stations and scores the withheld dorsal family. These protocols are recorded beside G1/G2 in results.json; G3 indexes the guarded three-family result.

<!-- PAGEBREAK -->

## Open physical reconstruction questions

**Camera transfer.** Literal transfer using the DRCL CAHV and DRXX CAHVOR labels and historical nominal range differs from local correspondence by **12.748 px** at the historical front centre. Which transformation is justified, and what explains the discrepancy in camera centres, frames or range? See technical/reconciliation.md, section 2, and the camera-transfer claim-index entries.

**Lower boundary.** Is the selected diagonal a body/terrain contact or foreground occlusion? Contact equality and an occluding lip impose different depth constraints. Its ownership remains unresolved. See reconciliation section 3.

**Joint scene constraints.** The **28 Phase V configurations** did not jointly satisfy contact, visibility and finite-support gates under their tested assumptions. Which boundary assignments or scene constraints explain these outcomes? The per-configuration table is technical/phase-v-failures.md; the numerical decomposition is reproduction/audit/physical-reconstruction-reconciliation/phase-v-failures.json.

**Shadow and complete scene.** Nine historical shadow fits reproduce: at 85 DN, the fitted receiver rotation of 32.82 degrees gives 1.049 native image pixels RMS, versus 6.746 px for the flat receiver. On the same 36 columns, seven revised bodies also fit below one pixel after receiver rotation is fitted. Which independent terrain and camera constraints would establish a single boundary, contact, shadow and radiance reconstruction? A complete scene remains open; the historical executable defines a front rim and receiver rather than finite length and rear cap. See reconciliation sections 4-6 for the comparisons and fitted assumptions.

## Access and reproduction

Research edition: sol-3556-independent-review-2026-11-24.zip, **21,645,717 bytes**, 131 manifest-listed payload files plus the manifest. SHA-256 is in the accompanying original checksum file and verification summary. Retain the ZIP and extract a working copy. Read the manuscript, CLAIM-INDEX.json and technical/reconciliation.pdf. From the extracted top-level directory:

```powershell
python verify_review.py
python -m venv .venv
.venv/Scripts/python.exe -m pip install -r reproduction/requirements.lock
.venv/Scripts/python.exe verify_review.py --recompute
```

Python 3.12 is the recorded runtime; use .venv/bin/python on Linux/macOS. Installing dependencies needs package access; calculations run offline in temporary copies. The fresh local Windows/Python 3.12.7 rerun matched the recorded central values, nine shadow fits and 28 Phase V cases, and passed eight geometry controls. All 25 locked dependency versions matched; a clean installation and second-platform run were not performed.

**Review status, 30 November 2026:** no external independent review has occurred. Local computational reproduction is recorded separately.

A response in any convenient form is welcome: calculations examined, findings and numerical consequences, and questions still open. REVIEW-RESPONSE.md is an optional template. Return responses separately from the research archive.
