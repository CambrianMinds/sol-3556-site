# Local computational verification

Checked 30 November 2026. The research edition remains sol-3556-independent-review-2026-11-24.zip. Current runtime and checkout commit are recorded in verification/submission-verification.json; the site carries the same record as local-verification.json.

**PASS: no numerical or document mismatch with the frozen release verification.**

This record verifies the historical archive. The accompanying standalone manuscript is the focused editorial edition of 30 November; its current text, figure and PDF checks are recorded in source-documents/publication-verification.json in the public website source repository.

| Check | Result |
|---|---|
| Archive | 21,645,717 bytes |
| SHA-256 | a935946965fc7107b941192953abdcd12c8089598b46b5005f177f59f9dda35d |
| ZIP CRC, exact inventory and internal manifest | Pass; 131 payload files plus MANIFEST.json |
| Common-section/common-axis fit | 0.37882928820435463 native image pixels RMS; difference 0.0 |
| Six-anchor prediction of 18 withheld observations | 0.2084405296075429 native image pixels RMS; difference 0.0 |
| Guarded three-family prediction | 0.7232999715846828 native image pixels RMS; difference 0.0 |
| Historical shadow fits | Nine reproduced; maximum reference difference 0 |
| Shared-column shadow comparison | Same eight scores on 36 common columns |
| Geometry controls | Eight pass |
| Frozen documents | Eight local links; PDF page counts 2 / 5 / 16, hashes and text bounds pass |
| Preservation | All 171 protected review files remain byte-identical |
| Dependencies | All 25 pinned versions match the existing environment |

The actual archive was copied into temporary staging, extracted, and checked using its delivered verify_review.py --recompute. Calculations ran in a temporary reproduction copy. Original release logs, response templates and evidence were not overwritten.

Environment: Windows, Python 3.12.7, existing locked project environment. A clean dependency installation and second-platform run were not performed.

From this repository root, run:

```powershell
sol-3556-investigation-publication-revision/reproducibility/.venv/Scripts/python.exe submission-2026-11-30/verify_submission.py
```

The wrapper checks the protected baseline and outgoing manifests, then invokes the existing release validator against an exact archive copy. It stops on discrepancies and does not rebuild the frozen edition. Detailed current records are verification/submission-verification.json, verification/review-package-verification.json, verification/dependency-check.json and verification/review-recomputation-log.txt.
