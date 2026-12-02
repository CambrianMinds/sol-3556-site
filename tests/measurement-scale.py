"""Check explanatory conversions and common-scale SVG without refitting science."""
from pathlib import Path
from decimal import Decimal
import json
import math
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
assert Decimal(13) * Decimal('0.3048') == Decimal('3.9624')
assert Decimal('3.9624') - Decimal('3.957') == Decimal('0.0054')
for page in ['public/index.html', 'public/review/index.html']:
    text = (ROOT / page).read_text(encoding='utf-8')
    assert '13 feet' in text and '3.957' in text and '3.96' in text
    assert 'https://people.com/nasa-identifies-party-hat-shaped-object-found-on-mars-that-stumped-experts-11936714' in text
mm_per_pixel = 74e-6 * 3957
values = [1, 0.3788, 0.2084]
expected_mm = [0.293, 0.111, 0.061]
for px, expected in zip(values, expected_mm):
    assert round(px * mm_per_pixel, 3) == expected
assert round(0.2084 / 40 * 100, 2) == 0.52
# Full-precision canonical scores round to the same public equivalents.
scores = json.loads((ROOT / 'public/assets/prediction.json').read_text())['scores']
for name, expected in [('joint', 0.111), ('rear', 0.061)]:
    assert round(scores[name] * mm_per_pixel, 3) == expected
svg = ET.parse(ROOT / 'public/assets/measurement-scale.svg').getroot()
bars = svg.findall('.//{http://www.w3.org/2000/svg}rect')
assert [float(b.attrib['data-micrometers']) for b in bars] == [293, 111, 75, 61]
scales = [float(b.attrib['width']) / float(b.attrib['data-micrometers']) for b in bars]
assert all(math.isclose(s, scales[0]) for s in scales)
assert len({b.attrib['x'] for b in bars}) == 1
assert svg.attrib['role'] == 'img' and svg.attrib['aria-labelledby']
print(json.dumps({'passed': True, 'mm_per_pixel': mm_per_pixel,
                  'projected_mm': [px * mm_per_pixel for px in values],
                  'apparent_diameter_percent': 0.2084 / 40 * 100,
                  'svg_common_linear_scale': True}, indent=2))
