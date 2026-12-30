"""Offline fixtures for the sales page and scheduler. No customer data or credentials."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from openpyxl import Workbook
from datetime import date,timedelta
import io,base64

ext=Path(__file__).resolve().parents[1]/'tools/SCFB-Excel'
def fixture(brand,number):
    book=Workbook()
    s=book.active
    s.title='DailySales'
    s.append(['브랜드','매장명']+[str(date(2026,12,22)+timedelta(days=i)) for i in range(8)])
    s.append([None,None]+['순매출합계']*8)
    for i in range(number):
        s.append([brand,brand+str(i)]+[i*100]*8)
    buf=io.BytesIO()
    book.save(buf)
    return base64.b64encode(buf.getvalue()).decode()

with sync_playwright() as w:
    b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    p=b.new_page()
    p.set_default_timeout(4000)
    p.route('**/*',lambda r:r.fulfill(content_type='text/html; charset=utf-8',body="""
        <h1>일매출관리</h1><select><option>마라랑</option><option>파슐랭파스타</option></select>
        <input value="2026-12-21"><input value="2026-12-28">
        <button>엑셀 업로드</button><button disabled>엑셀다운</button>
        <button onclick="const a=document.createElement('a');a.href=window.URL.createObjectURL(new Blob([Uint8Array.from(atob(window.data[document.querySelector('select').value]),c=>c.charCodeAt(0))]));a.download='test.xlsx';a.click()">엑셀다운</button>"""))
    p.goto("http://localhost/?category=sales_day")
    p.evaluate("""data=>{
      window.data=data;
      window.mock={runtime:{onMessage:{addListener:cb=>window.send=step=>new Promise(reply=>cb({step,brand:'파슐랭파스타',day:'2026-12-29',from:'2026-12-22'}, {},reply))}}};
    }""",{'마라랑':fixture('마라랑',28),'파슐랭파스타':fixture('파슐랭파스타',9)})
    p.evaluate("(chrome=>{"+(ext/'panel.js').read_text()+"})(window.mock)")
    assert p.evaluate("send('brand')")['ok']
    assert p.evaluate("send('dates')")['ok']
    with p.expect_download() as result:
        assert p.evaluate("send('download')")['ok']
    assert base64.b64encode(result.value.path().read_bytes()).decode()==p.evaluate("data['파슐랭파스타']")
    p.add_script_tag(path=str(ext/'xlsx.full.min.js'))
    p.add_script_tag(path=str(ext/'sales.js'))
    p.evaluate("""()=>{
      const [a,b]=Object.values(data).map(d=>parseBook(Uint8Array.from(atob(d),c=>c.charCodeAt(0))));
      const full=combine([a,b]);
      const s=summary(full.stores);
      if(full.stores.length!==37||s.total!==41400||s.zero!==2)throw Error("totals");
      if(shift(kst(new Date('2026-12-31T15:00Z')).slice(0,10),-1)!=='2026-12-31')throw Error("kst");
      for(const test of [()=>combine([a,a]),()=>parseBook(Uint8Array.from(atob(data['마라랑']),c=>c.charCodeAt(0)),'2026-12-28')]){
        let rejected=false;
        try{test()}catch{rejected=true}
        if(!rejected)throw Error("failed to reject");
      }
    }""")
    p.evaluate("""async()=>{
       const db={enabled:true,time:"09:00"};let launches=0;
       const event={addListener:()=>{}};
       const chrome={runtime:{getURL:s=>s,onStartup:event,onInstalled:event},action:{onClicked:event},
         storage:{local:{get:async()=>db,set:async v=>Object.assign(db,v)}},tabs:{create:async()=>launches++},
         alarms:{onAlarm:event,get:async()=>true},downloads:{onDeterminingFilename:event}};
       let clock='08:59';
       const kst=()=> '2027-01-01T'+clock;
       const importScripts=()=>{};
    """+(ext/'worker.js').read_text()+"""
       await check(); if(launches)throw Error('early');
       clock='09:00'; await check();await check();
       if(launches!==1)throw Error("schedule");
    }""")
    b.close()
    print("Fixture export, two brands, duplicates, date validation, Seoul time and scheduler passed")
