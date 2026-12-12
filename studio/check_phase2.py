"""Offline or GitHub Pages checks for the public three-condition report."""
import json
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
base = sys.argv[1] if len(sys.argv) > 1 else root.as_uri() + '/'
data = json.loads((root / 'phase2/data.js').read_text(encoding='utf8').strip().removeprefix('const phaseTwo = ').removesuffix(';'))
rows = data['items']
assert len(rows) == 50
for row in rows:
    assert len(row['answers']) == len(row['evidence']) == 3
    assert ''.join(str(int(a == row['target'])) for a in row['answers']) == row['code']
assert [sum(r['code'][j] == '1' for r in rows) for j in range(3)] == [43, 30, 31]
assert [sum(r['answers'][j] == ('silent' if r['item'] == 'Metronome' else r['target']) for r in rows) for j in range(3)] == [44, 29, 31]
assert list(map(sum,zip(*data['readCountsByFilm']))) == [77, 21, 15]
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome', headless=True)
    page = browser.new_page()
    errors = []
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.set_default_timeout(15000)
    page.goto(base + 'index.html',wait_until='domcontentloaded')
    page.locator('.reports a[href="phase2.html"]').click()
    for width in (1366,390):
        page.set_viewport_size({'width':width,'height':880})
        page.select_option('#film','0')
        page.select_option('#pattern','100')
        assert page.locator('details').count() == 7
        page.click('#reset')
        assert page.locator('details .grid p').count() == 150
        page.select_option('#film','4')
        page.select_option('#pattern','010')
        page.click('summary')
        assert 'Correction' in page.locator('details[open]').inner_text()
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        for t in [12,20,32]:
            page.click(f'[data-at="{t}"]')
            page.wait_for_function("document.querySelector('video').currentTime > 0.05 && !document.querySelector('video').paused")
            assert abs(page.locator('video').evaluate('v=>v.duration')-4)<.03
    with page.expect_download() as download:
        page.click('#download')
    assert json.loads(download.value.path().read_bytes()) == data
    page.goto(base + 'results.html#correction',wait_until='domcontentloaded')
    assert '48/50' in page.locator('#correction').inner_text()
    assert not errors, errors
    browser.close()
print('Phase 2 passed. Scores, correction, mobile, desktop, filters, three replays and export.')
