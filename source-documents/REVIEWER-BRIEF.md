# Sol 3556: a geometric investigation

Justin Bogner / Cambrian Minds Media | 30 November 2026

## Observation and principal results

Curiosity Mastcam product **3556MR1025170721700585C00** shows a small, partly embedded object with a near rim, far arc and upper boundary. Source imagery: NASA/JPL-Caltech/MSSS. Quantitative investigation: Justin Bogner.

A common-section, common-axis image-plane model fits **85 stations at 0.3788 native image pixels RMS**: 35 front, 24 rear and 26 dorsal. In a separate test, the front/dorsal geometry is fixed and **six rear anchors** register the rear centre. The resulting curve predicts **18 withheld rear observations at 0.2084 native image pixels RMS**, equivalent to 61 micrometres at the imaging distance reported by NASA. RMS aggregates residual size across the scored observations. NASA reported 13 feet (3.96 m), consistent with the adopted 3.957 m; one pixel corresponds to 293 micrometres and the joint-fit RMS to 111 micrometres. The paper documents the attribution and scale.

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

## Regional prediction and collaboration

The guarded three-family test scores each of the 85 stations once. Pooling the recorded residuals separately gives **0.8456 px RMS for the near rim**, **0.5946 px for the far arc** and **0.6491 px for the upper boundary**. The largest absolute held-out errors are 2.8146, 1.2911 and 1.2904 px respectively. These results describe regional prediction under the stated five-fold protocol; the six-anchor transfer is a separate test.

The primary paper concerns boundary measurements and predictive geometry. The separate **physical reconstruction companion** collects existing body-model, independent-image and shadow calculations for readers pursuing physical interpretation.

Contributions from geology, planetary imaging, photogrammetry and related fields are welcome. The coordinated boundaries provide a specific measured configuration for others to examine and interpret.

## Access and reproduction

The accompanying manuscript is the **focused research edition of 30 November 2026**. The historical research archive is sol-3556-independent-review-2026-11-24.zip, **21,645,717 bytes**, 131 manifest-listed payload files plus the manifest. It preserves the earlier manuscript and complete technical records. SHA-256 is in the accompanying original checksum file and verification summary. Retain the ZIP and extract a working copy. Use CLAIM-INDEX.json to locate the calculations. From the extracted top-level directory:

```powershell
python verify_review.py
python -m venv .venv
.venv/Scripts/python.exe -m pip install -r reproduction/requirements.lock
.venv/Scripts/python.exe verify_review.py --recompute
```

Python 3.12 is the recorded runtime; use .venv/bin/python on Linux/macOS. Installing dependencies needs package access; calculations run offline in temporary copies. The local Windows/Python 3.12.7 rerun matched the recorded central values in the frozen archive. All 25 locked dependency versions matched; a clean installation and second-platform run were not performed.

**Review status, 30 November 2026:** no external independent review has occurred. Local computational reproduction is recorded separately.

A response in any convenient form is welcome: calculations examined, findings and numerical consequences, and questions still open. REVIEW-RESPONSE.md is an optional template. Return responses separately from the research archive.
