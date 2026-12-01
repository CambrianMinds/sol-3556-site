# Sol 3556 physical reconstruction reconciliation

The historical shadow experiment now reproduces independently. Its result and
Phase V's failures test different scene constraints. The recovered executable
projects a front-rim contour onto a fitted receiver; it does not define the
finite body, rear cap or longitudinal terrain intersections required by Phase V.

All 48 supplied manifest checks pass. The 61-point rim fit and all nine archived
shadow fits reproduce exactly at their published precision: at 85 DN, rotation
32.82 degrees gives 1.049 native-pixel RMS versus 6.746 px flat. The nine-fit
span remains 0.753--1.049 px. These are now **reproduced compatibility results**,
not merely reported values. Receiver rotation remains fitted, not surveyed slope.

Source, hashes and logs: [recovery inventory](../reproduction/audit/physical-reconstruction-reconciliation/historical-recovery.json),
[numerical verification](../reproduction/audit/physical-reconstruction-reconciliation/historical-results/verification.json),
[retained original code/data](../reproduction/audit/physical-reconstruction-reconciliation/historical-source/), and
[complete cross-tests](../reproduction/audit/physical-reconstruction-reconciliation/recovered-two-way-comparison.json).
The supplied package supersedes the earlier missing-input finding.

## 1. What prevents the Phase V models from passing?

The [28-configuration table](phase-v-failures.md) and
[per-station/root decomposition](../reproduction/audit/physical-reconstruction-reconciliation/phase-v-failures.json) reproduce exactly.
Near-side lower-diagonal roots often give a close plane fit while that plane
buries the observed terminal rims. Alternate real roots fall beyond the rear
cut; some tapered configurations also lack real roots for selected rays.
For example, the all-26 side-generator cylinder's near branch has contact
RMS 0.18210 px, but visible-front/rear RMS 26.74888/6.73566 px and 57/59
terminal constraints buried. The opposite branch retains only 11/26 contacts.

All configurations also fail the 25/26 half-pixel inward-support gate. Even
without terrain, the same frozen bodies support only 19--22 probes. At one
pixel inward they support 25--26. This gate is sensitive to probe distance,
finite body fit and boundary assignment; it does not independently measure
terrain. The validator accepts junction/assignment arguments but does not use
them for the probes. Removing the four reassigned junction stations still
leaves only 17--19/22 supported at half a pixel. Removing any single gate
rescues zero configurations, so there is a separate contact/visibility conflict.

The 1000-px values are empty-visible-curve penalties, not observed displacements.
No historical boundary selection, threshold or baseline gate was changed.

![Reproduced Phase V gate outcomes](gate-diagnostics.png)

## 2. Does the failure contradict the historical reconstruction?

No. Test A loads the original front geometry and receiver at 32.82 degrees
without refitting. After an independently fitted cross-product image transform,
the corrected front stations have visible-rim RMS
0.3045 native DRCL px and
zero selected front stations buried. The historical solution therefore passes
that available front-visibility check.

The finite-side-contact count, rear visibility, dorsal finite-body support and
held longitudinal contact-plane gap are **undefined in the original executable**:
it specifies no finite body length, rear cut or longitudinal contact sample.
Adding those now would create a new reconstruction, not test the original one.
The script deprojects the fitted front ellipse into a face plane and raycasts
that contour.

There is also a specific coordinate-transfer obstacle. Both product labels say
ROVER_NAV_FRAME, but their camera centres differ by
89.478 mm. Literal transfer of the
historical 3.957-m front centre into the DRXX camera differs from the empirical
image correspondence by 12.748 px.
Under the literal label/nominal-range transfer, the old annotated chord does not
intersect any revised front rim twice; the original frozen receiver produces no
above-receiver casting boundary from those bodies. These are recorded failures
of that particular cross-product scene transfer, not a shadow-based shape verdict.
The source of this product-camera/nominal-depth inconsistency is not independently
calibrated here.

For the separate image-registered comparison, SIFT matches exclude the target
rectangle and every fifth match is withheld. The 81 withheld matches within
120 pixels of the target have RMS 0.1997 px
and median 0.1553 px. This supplies
the local pixel correspondence used for the shadow comparison.

## 3. Is the lower diagonal assigned the wrong physical role?

Phase V enforces equality: every selected diagonal ray must intersect the finite
body side, and the receiving plane is fitted through those 3D intersections.
That is appropriate only for a true common body/terrain intersection. Foreground
burial can instead give an occluder lip whose depth is strictly less than the
body depth. The retained known-geometry regression demonstrates that distinction.
A smooth shared surface actually intersecting the body can still justify contact
equality; burial alone does not prove the assumption wrong.

The recovered historical experiment imposes only the annotated front chord,
not equality at all 26 longitudinal diagonal stations. Neither experiment proves
the entire diagonal's physical ownership. A cast-shadow boundary is a receiver
point whose Sun ray meets the body; an internal texture/brightness transition
need imply neither contact nor foreground depth. These four entities remain
distinct. Applying the stronger Phase V equality to a foreground-lip interpretation
would be an unjustified additional constraint, not a valid universal rejection.

## 4. Can the shadow result and revised geometry coexist?

Test B freezes all seven revised bodies and fits only one receiver rotation,
about the original observed chord intersected with each body's front rim.
The full finite-body shadow is projected, including the rear and side extent;
front-only scores at the same angle are retained separately. The same archived
DRCL profiles and original vertical lower-envelope rule are used. No DRCL DN
threshold is compared with DRXX radiance.

Under image registration, all seven bodies achieve close shadow matches.
The original score permits up to four uncovered columns: its 85-DN score actually
uses 37 of 38 columns. Revised 85-DN fits use 36 or 37 of 38. A smaller RMS on a
different column set is not a fair shape advantage. The additional comparison
below fixes the identical 36 columns x=42..77 and refits only receiver rotation
for every model, including the historical rim. All columns are then covered.

| Frozen geometry | Identical-column RMS px | Receiver rotation deg |
|---|---:|---:|
| historical_front_rim | 0.9021 | 32.321 |
| side_generator-cylinder | 0.6265 | 15.502 |
| side_generator-frustum | 0.8652 | 16.586 |
| junction_rim-cylinder | 0.7930 | 23.558 |
| junction_rim-frustum | 0.9071 | 23.144 |
| junction_envelope-frustum | 0.9011 | 22.474 |
| oblique-cylinder | 0.8804 | 28.776 |
| oblique-frustum | 0.8773 | 28.449 |

Every model fits one receiver parameter. The shadow result does not uniquely
select cylinder, taper or terminal cut. Neither the original nor revised fits
cover every profile column under the original scoring rule.

For the fitted registered receivers, side-generator and junction-rim cylinders
can preserve both selected terminal rims while fitting the shadow. However,
their lower-diagonal intersection RMS remains about 9--12 px and half-pixel
support remains 19--21/26. The oblique/tapered alternatives also retain support,
contact or rear-burial failures. Thus shadow and visible-rim compatibility can
coexist in a partial physical scene; a complete scene reproducing the entire
diagonal, finite boundary support and camera transfer has **not** been established.
The remaining obstacle is these specific contact/visibility/support constraints
and product-camera transfer, not absence of the recovered shadow data.

![Matched shadow diagnostics](recovered-shadow-comparison.png)

## 5. What is constrained and what remains unidentifiable?

The directly observed pixel transitions, brightness structure and metadata are
preserved. The 35 front, 24 rear and 26 dorsal station selections, common-axis
fit 0.3788 px RMS, and six-anchor prediction of 18 withheld rear stations at
0.2084 px RMS retain their measured/predictively validated status. The corrected
historical 3.8-px boundary discrepancy and defective original M4 tangency are
not reinstated.

The recovered historical fit now adds independently reproduced shadow
compatibility. Its receiver slope is still fitted. Radius and orientation remain
range/section/camera-dependent; burial, terminal cuts and terrain are model
assumptions. The available shadow comparisons do not uniquely identify taper,
cap/cavity identity or complete terrain topology. A quadratic terrain
receiver cannot repair a missing finite-body root; a foreground occluder changes
the boundary equation, and was not arbitrarily fitted here.

There is one demonstrable historical input discrepancy. Re-extracting the exact
checksum-verified crop matches eight profiles, but the archived 80-DN profile
contains three boundary pixels whose re-extracted grayscale values are 90, 82
and 85 DN at x=59,63,67. They cannot be members of the stated <=80-DN component.
The archived contour at x=59 also drops from y=59 at 80 DN to y=58 at 85 DN.
The inputs are preserved separately; no reason for this archival inconsistency
is invented. Re-extraction changes the historical 80-DN fit from rounded 0.877
to about 0.867 px. The 85-DN profile and headline 1.049-px result are unaffected.

## 6. What should change in the manuscript?

Replace “reported, not independently reproduced” for this specific historical
shadow experiment with “independently reproduced from the recovered package.”
Retain its conditional receiver-fit interpretation, state the original score's
uncovered-column allowance, and record the three 80-DN archival discrepancies
in the technical supplement. Do not describe the historical executable as a
validated complete finite-cylinder reconstruction.

Keep the 28 Phase V failures, but name their conditional longitudinal-contact,
planar-receiver and inward-probe assumptions. State that registered frozen
cylinder, tapered and oblique bodies all match the shared shadow columns below
one pixel, so this test does not resolve physical shape. Retain the literal
camera-transfer mismatch and the absence of a complete lower-diagonal scene.
The coordinate/predictive results require no numerical correction.

The scientific changelog links this report as the superseding assessment.

## Completion

The apparent disagreement has been traced to reproducible differences: front-rim
shadow projection versus finite-body scene gates; longitudinal contact equality
versus possible foreground occlusion; probe-sensitive finite support; and a
literal product-camera transfer that disagrees with image registration. The
archived numerical experiment is reproduced and two-way tests are performed
where the original defines the required geometry. Undefined original finite-body
properties are identified as absent parameters, not unavailable files. Remaining
physical-scene uncertainty has specific measured causes; it does not negate the
successful image-coordinate or shadow compatibility results.
