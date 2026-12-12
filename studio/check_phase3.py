"""Check the public practice player on disk or on Pages. No API key needed."""
from pathlib import Path
import sys, json
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
base = sys.argv[1] if len(sys.argv) > 1 else root.as_uri() + '/'
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome', headless=True)
    for width in (1366,390):
        page = browser.new_page(viewport={'width':width, 'height':900})
        page.set_default_timeout(15000)
        errors = []
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(base+'index.html',wait_until='domcontentloaded')
        page.locator('.reports a[href="phase3.html"]').click()
        page.wait_for_function('document.querySelector("video").readyState>0')
        assert page.locator('video').evaluate('v=>v.duration') == 12
        assert page.locator('#plot').is_hidden()
        assert '105' in page.locator('#results h1').inner_text()
        assert page.locator('.curve tbody tr').count() == 10
        assert page.locator('.curve circle').count() == 10
        with page.expect_download() as result:
            page.locator('#results a[download]').click()
        report = json.loads(result.value.path().read_bytes())
        assert report == json.loads((root/'phase3/results.json').read_bytes())
        assert sum(x['hits'] for x in report['bins']) == 105
        assert report['bins'][0]['fitted'] == .75
        page.locator('a[href="#practice"]').first.click()
        for i,(key,delay) in enumerate(zip('ABA',['300 ms early','100 ms late','450 ms late'])):
            page.click('#play')
            page.wait_for_function('t=>document.querySelector("video").currentTime>t+0.06',arg=i*4)
            page.click('#pause')
            assert page.locator('video').evaluate('v=>v.paused')
            page.select_option('#rate','.5')
            assert page.locator('video').evaluate('v=>v.playbackRate') == .5
            page.click('#choose'+key)
            assert delay in page.locator('#why').inner_text()
            assert page.locator('#score').inner_text().startswith(str(i+1))
            assert page.locator('#plot .mark').count()==4
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            page.click('#next')
        assert page.locator('#score').inner_text()=='0 correct'
        page.click('#chooseB')
        assert page.locator('#score').inner_text()=='0 correct'
        page.click('#reset')
        assert page.locator('#plot').is_hidden()
        assert not errors,errors
        (root/'cache').mkdir(exist_ok=True)
        page.screenshot(path=root/'cache'/f'phase3-{width}.jpg')
        page.close()
    browser.close()
print('Passed practice video, pause, rate, all answers, timing feedback, restart, desktop and mobile.')
