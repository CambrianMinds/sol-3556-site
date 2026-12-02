# Computational verification and publication roles

The current primary article reports boundary measurements and withheld predictions. The separate physical reconstruction companion collects the existing body-model, independent-image and registered-shadow comparisons. Both are the focused research edition of 30 November 2026.

The frozen November 24 archive preserves the historical manuscript and original computational records. Its contents and interpretation scope differ from the current article.

| Recorded result | RMS / native image pixels |
|---|---|
| Common-section/common-axis fit, 85 stations | 0.37882928820435463 |
| Six-anchor rear transfer, 18 withheld | 0.2084405296075429 |
| Guarded three-family prediction | 0.7232999715846828 |
| Guarded rear registration | 0.24289444017569542 |
| Entire upper boundary withheld | 1.909232282397178 |

The regional five-fold results pool the same held-out residuals by family: near rim 0.8456 px, far arc 0.5946 px, upper boundary 0.6491 px RMS. These are distinct from the six-anchor rear transfer.

The local Windows/Python 3.12.7 computational rerun matched the frozen archive's coordinate predictions and original recorded checks. This is computational reproduction; no external independent review has occurred. The existing environment matched all 25 locked dependency versions. A fresh installation and second-platform run were not performed.

## Archive identity and reproduction

The archive contains 131 manifest-listed payload files plus MANIFEST.json, 21,645,717 bytes. SHA-256:

```text
a935946965fc7107b941192953abdcd12c8089598b46b5005f177f59f9dda35d
```

Extract a working copy, then run from its top-level directory (Windows example):

```powershell
python verify_review.py
python -m venv .venv
.venv/Scripts/python.exe -m pip install -r reproduction/requirements.lock
.venv/Scripts/python.exe verify_review.py --recompute
```

Use Python 3.12; on Linux/macOS use .venv/bin/python. Dependency installation requires package access; calculations run offline in temporary copies. The current PDFs and their checksums are listed separately in the website resource manifest. The website source repository includes the current document verification records in source-documents/.

## Imaging scale (2 December 2026)

NASA publicly reported 13 feet (3.96 m), consistent with the adopted 3.957 m.
At 74 microradians per pixel, one pixel corresponds to 293 micrometres; joint-fit
and withheld rear-prediction RMS values correspond to 111 and 61 micrometres.
Canonical pixel scores and the November 24 archive remain unchanged.
The current paper documents the public attribution and calibration references.
