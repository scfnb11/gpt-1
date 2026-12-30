"""The office should run on its own, without entering the day viewer."""
from playwright.sync_api import sync_playwright

with sync_playwright() as w:
    browser = w.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    p = browser.new_page(viewport={'width':390,'height':844}, is_mobile=True, has_touch=True)
    errors = []
    p.on('pageerror', lambda error: errors.append(str(error)))
    p.goto('http://127.0.0.1:3002/')
    p.tap('nav button:nth-child(2)')
    before = p.evaluate('JSON.stringify(db.jobs)')
    p.wait_for_selector('.colleague.walking')
    p.wait_for_selector('.speech[data-speaker="오준혁"]')
    p.screenshot(path='/workspace/SCFB-office-visit.png')
    p.wait_for_selector('.huddle.open')
    p.wait_for_selector('.speech[data-speaker="송아린"]')
    assert p.locator('.colleague:visible').count() == 3
    assert p.evaluate('JSON.stringify(db.jobs)') == before
    p.screenshot(path='/workspace/SCFB-office-live.png')
    for width in (320,390,768):
        p.set_viewport_size({'width':width,'height':900})
        for t in (16,20,24):
            p.evaluate('n=>ambientClock=n',t)
            p.wait_for_timeout(150)
            assert p.evaluate("""()=>{
              const speech=document.querySelector('.speech')
              const r=speech.getBoundingClientRect()
              const actor=[...document.querySelectorAll('.colleague')].find(a=>a.querySelector('b').textContent===speech.dataset.speaker)
              const head=actor.getBoundingClientRect()
              const tail=r.left+parseFloat(speech.style.getPropertyValue('--tail'))
              return !speech.hidden && r.left>=0 && r.right<=innerWidth && tail>=head.left && tail<=head.right
            }""")
    p.tap('.liveToggle')
    assert not p.locator('.colleague').count()
    p.tap('.liveToggle')
    for i in range(5):
        p.tap(f'.floorTabs button:nth-child({i+1})')
        p.evaluate('ambientClock=16')
        p.wait_for_selector('.huddle.open .liveTable')
        assert p.locator('.colleague:visible').count() >= 2
    assert not errors,errors
    print('Automatic visits, meetings, bubble placement, controls and all floors passed')
