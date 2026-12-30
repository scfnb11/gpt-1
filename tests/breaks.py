"""Exercise walking, rest, recall on assignment and automatic return."""
from playwright.sync_api import sync_playwright

with sync_playwright() as w:
    browser=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    p=browser.new_page(viewport={'width':390,'height':940},is_mobile=True,has_touch=True)
    p.set_default_timeout(5500)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto('http://127.0.0.1:3002/')
    p.wait_for_selector('.seat')
    p.tap('.autoBreak')
    assert p.locator('.autoBreak').get_attribute('aria-pressed')=='false'
    p.tap('.breakNow')
    p.wait_for_selector('.walker')
    start=p.locator('.walker').bounding_box()
    p.wait_for_selector('.walker.rest')
    assert p.locator('.walker').bounding_box()['y']>start['y']
    assert p.locator('.away .status').inner_text()=='휴식 중'
    p.screenshot(path='/workspace/SCFB-rest.png')
    p.tap('.breakNow')
    p.wait_for_selector('.walker',state='detached')
    assert not p.locator('.away').count()
    # The second person in the office is the second recipient of a sales review.
    p.tap('.breakNow')
    p.wait_for_selector('.walker.rest')
    assert p.locator('.away b').inner_text()=='정수아'
    p.evaluate("""()=>{const j=newJob(1,2,'');next(j);next(j);db.jobs.unshift(j);draw()}""")
    p.wait_for_selector('.walker',state='detached')
    assert p.locator('.seat[data-name="정수아"] .status').inner_text()=='업무 중'
    p.evaluate('()=>{db.jobs.shift();draw()}')
    p.tap('.autoBreak')
    p.wait_for_selector('.walker.rest',timeout=8000)
    p.wait_for_selector('.walker',state='detached',timeout=12500)
    assert not p.locator('.away').count()
    assert not errors,errors
    print('Walking, rest, manual return, assignment recall and auto return passed')
