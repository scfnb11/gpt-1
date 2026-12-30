from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
 p.set_default_timeout(3000)
 p.on('pageerror',lambda e:print(e))
 p.goto('http://127.0.0.1:3002/')
 p.wait_for_selector('.seat')
 p.evaluate('document.fonts.ready')
 p.screenshot(path='/workspace/SCFB-mobile.png')
 p.tap('.seat')
 p.tap('text=진행 상황')
 assert '결재 대기' in p.locator('.bubble').last.inner_text()
 p.tap('nav button:nth-child(2)')
 for n in range(1,6):
  p.locator('.floorTabs button').nth(5-n).tap()
  assert p.locator('.seat').count()>0
 p.tap('nav button:nth-child(3)')
 assert p.locator('.card').count()==37
 p.tap('.card')
 p.tap('text=발주 점검 지시')
 p.tap('text=업무 시작')
 p.tap('.chapters button:last-child')
 p.tap('.forward')
 p.tap('text=결재 검토')
 p.tap('text=보류')
 p.tap('text=수정 요청')
 for _ in range(4):p.tap('text=다음 단계 보기')
 p.get_by_text('승인',exact=True).tap()
 p.reload()
 p.tap('nav button:nth-child(5)')
 assert '승인' in p.locator('.card').first.inner_text()
 p.tap('nav button:nth-child(1)')
 p.tap('nav button:nth-child(3)')
 p.tap('text=로열티 계산')
 p.select_option('select','3')
 assert '60만원' in p.locator('main').inner_text()
 for width in [320,360,412,1280]:
  p.set_viewport_size({'width':width,'height':820})
  assert p.evaluate('document.body.scrollWidth<=innerWidth')
 print('mobile workflow passed')
 for width in [320,390,768]:
  p.set_viewport_size({'width':width,'height':840})
  p.tap("nav button:nth-child(2)")
  visited=set()
  for floor in range(5):
   p.locator('.floorTabs button').nth(floor).tap()
   rooms=p.locator('.room')
   assert rooms.count()==[1,3,3,3,1][floor]
   assert p.evaluate('document.body.scrollWidth<=innerWidth')
   if floor==3:
    assert rooms.nth(0).get_attribute('aria-label').startswith('가맹관리팀')
    assert rooms.nth(1).get_attribute('aria-label').startswith('구매물류팀')
    assert rooms.nth(0).bounding_box()['x']<rooms.nth(1).bounding_box()['x']
    if width==390:
     p.set_viewport_size({'width':390,'height':1100})
     p.locator('.plan').screenshot(path='/workspace/SCFB-floor.png')
     p.set_viewport_size({'width':390,'height':840})
   for room in rooms.all():
    title=room.get_attribute('aria-label')
    assert room.locator('.seat').count() in (2,3)
    assert all(t==title for t in room.locator('.plate span').all_inner_texts())
    visited.update(room.locator('.plate b').all_inner_texts())
    assert room.evaluate("""r=>{
     const boxes=[...r.querySelectorAll('.seat')].map(el=>el.getBoundingClientRect())
     const outer=r.getBoundingClientRect()
     return boxes.every((a,i)=>a.width>=44 && a.left>=outer.left && a.right<=outer.right && a.bottom<=outer.bottom &&
      boxes.slice(0,i).every(b=>a.left>b.right||a.top>b.bottom)) &&
      [...r.querySelectorAll('.plate span')].every(s=>s.scrollWidth<=s.clientWidth)
    }""")
  assert len(visited)==24
  p.locator('.floorTabs button').nth(3).tap()
  p.locator('.sign').nth(1).tap()
  assert p.locator('.room').count()==1
  assert p.locator('.seat b').all_inner_texts()==['오준혁','이나경']
  p.locator('.seat').last.tap()
  assert '이나경 · 구매물류팀' in p.locator('h1').inner_text()
  p.tap('text=‹ 사무실')
  p.tap('text=층 전체')
  name=p.locator('.seat b').first.inner_text()
  p.locator('.staff').first.tap()
  assert name in p.locator('h1').inner_text()
 print('24 desks on all floors checked at 320, 390 and 768 px')
 p.set_viewport_size({'width':390,'height':844})
 p.tap('nav button:first-child')
 p.tap('.greeting .link')
 p.screenshot(path='/workspace/SCFB-briefing.png')
 for i,count in enumerate([37,30,7]):
  for idx in range(3):
   p.tap('nav button:first-child')
   p.locator('.tabs button').nth(i).tap()
   assert f'집계 {count}곳' in p.locator('.brief').first.inner_text()
   button=p.locator('.issue').nth(idx)
   expected=button.locator('b').inner_text()
   button.tap()
   assert expected==str(p.locator('.shop').count())+'곳'
   if idx==1: assert all('매출' in t for t in p.locator('.shop .tag').all_inner_texts())
   if idx==2: assert all('미발주' in t for t in p.locator('.shop .tag').all_inner_texts())
 print('brand and issue drill-downs passed')
