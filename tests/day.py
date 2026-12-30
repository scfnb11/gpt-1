"""Exercise the public demo and all job scenarios on a touch viewport."""
from playwright.sync_api import sync_playwright

with sync_playwright() as w:
    browser = w.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    p=browser.new_page(viewport={'width':390,'height':844}, is_mobile=True, has_touch=True)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.set_default_timeout(5000)
    p.goto('http://127.0.0.1:3002/')
    p.tap('text=자리 방문')
    p.wait_for_selector('.person.moving')
    p.wait_for_selector('.person.speaking:not(.seated)')
    p.tap('.playDay')
    p.screenshot(path='/workspace/SCFB-visit.png')
    assert '오준혁' in p.locator('#saying').inner_text()
    p.evaluate('jump(27)')
    assert '정수아 → 오준혁' in p.locator('#motion').inner_text()
    assert p.locator('.person:not(.seated)').count()==1
    p.tap('.chapters button:nth-child(5)')
    p.wait_for_selector('.person.moving')
    p.wait_for_selector('.person.speaking')
    assert p.locator('.person.seated').count()==0
    p.tap('.playDay')
    p.screenshot(path='/workspace/SCFB-meeting.png')
    assert p.locator('.dialogues article').count()==9
    for i in range(4):
        p.tap('nav button:nth-child(4)')
        p.select_option('[name=topic]',str(i))
        p.fill('textarea','<b>시연</b>')
        p.tap('.callMeeting')
        assert '회의실' in p.locator('#phase').inner_text()
        p.tap('.playDay')
        assert p.evaluate('viewing.paused')
        p.reload()
        p.tap('nav button:nth-child(4)')
        p.tap('#records button:first-child')
        p.tap('text=협업 장면 보기')
        assert p.locator('.playDay').inner_text()=='재생'
        for width in (320,390,768):
            p.set_viewport_size({'width':width,'height':844})
            assert p.evaluate('document.body.scrollWidth<=innerWidth')
        p.evaluate('jump(67)')
        assert p.locator('.dialogues article').count()==15
        p.evaluate('jump(35);jump(67)')
        assert p.evaluate('viewing.logs.length')==16
        p.tap('.forward')
        assert '대표 보고' in p.locator('#phase').inner_text()
        p.tap('.forward')
        assert '퇴근' in p.locator('#phase').inner_text()
        p.tap('.forward')
        assert p.evaluate('viewing.logs.length')==19
        p.tap('text=결재 검토')
        assert '최종 보고' in p.locator('main').inner_text()
        assert '<b>시연</b>' in p.locator('main').inner_text()
        p.tap('text=회의 다시보기')
        p.tap('text=돌아가기')
        assert p.evaluate('db.jobs[0].logs.length')==19
    assert not errors,errors
    print('Visits, meetings, 4 job topics, replay, persistence and reports passed')
