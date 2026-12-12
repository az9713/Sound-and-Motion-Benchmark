"""Verify the Phase 1 publication without private credentials, receipts or paid requests."""
import json
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
base = sys.argv[1] if len(sys.argv) > 1 else root.as_uri() + '/'
source = (root / 'phase1/data.js').read_text(encoding='utf8').strip()
report = json.loads(source.removeprefix('const phaseOne = ').removesuffix(';'))
films = report['films']
scores = [(sum(d['answer'] == d['expected'] for d in f['decisions']), len(f['decisions'])) for f in films]
assert scores == [(9, 9), (3, 3), (12, 12), (9, 10), (1, 1), (4, 4), (7, 7), (4, 4)]
assert sum(a / b for a, b in scores) / len(scores) == .9875
assert [f['number'] for f in films if f['identicalToPractice']] == [8]
reads = [r for f in films for r in f['reads']]
assert len(reads) == 38
assert sum(r['audio'] and r['frames'] > 0 for r in reads) == 21
assert sum(r['audio'] and not r['frames'] for r in reads) == 16
assert sum(not r['audio'] and r['frames'] > 0 for r in reads) == 1
for f in films:
    assert any(x['frames'] for x in f['reads']) and any(x['audio'] for x in f['reads'])

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome', headless=True)
    page = browser.new_page(viewport={'width': 1400, 'height': 1000})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_default_timeout(15000)
    page.goto(base + 'index.html', wait_until='domcontentloaded')
    page.locator('.result-link[href="results.html"]').click()
    page.wait_for_selector('#films button')
    page.wait_for_function("document.querySelector('video').readyState > 0")
    assert abs(page.locator('video').evaluate('v=>v.duration') - 4) < .03
    assert page.locator('.item.miss').count() == 1
    page.locator('#slow').click()
    page.wait_for_function("document.querySelector('video').currentTime > .04")
    assert page.locator('video').evaluate('v=>v.playbackRate') == .25
    page.locator('[data-t="20.85"]').click()
    page.wait_for_function("Math.abs(document.querySelector('video').currentTime-.85)<.01")
    for width in (1400, 390):
        page.set_viewport_size({'width': width, 'height': 940})
        page.evaluate('scrollTo(0,0)')
        (root / 'cache').mkdir(exist_ok=True)
        page.screenshot(path=root / 'cache' / f'report-{width}.jpg')
        for i, f in enumerate(films):
            page.locator('#films button').nth(i).click()
            assert page.locator('#filmName').inner_text() == f['title']
            assert page.locator('.item').count() == len(f['decisions'])
            page.locator('#expand').click()
            assert page.locator('.item[open]').count() == len(f['decisions'])
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.locator('.cases a').nth(1).click()
    assert page.locator('#filmName').inner_text() == films[4]['title']
    with page.expect_download() as request:
        page.locator('#download').click()
    assert json.loads(request.value.path().read_bytes()) == report
    assert not errors, errors
    browser.close()
print('Passed: 50 labels, 38 reads, replay, seeking, all film panels, mobile and desktop layout, JSON export.')
