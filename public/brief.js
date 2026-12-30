// Only mounted in the owner preview. The office demo keeps its own data.
let filter = -1, mode = 0, panel = 0, search = "", local = false;
const won = n => n.toLocaleString("ko-KR")+"원";
const diff = (x,y) => y>0 ? ((x-y)*100/y).toFixed(1)+"%" : "비교 불가";
const drop = s => s.values[7]>0 && s.values[0]>0 && s.values[7]<=s.values[0]*.8;
const empty = s => s.values[7]===0;
const people = groups.flat();
const face = name => avatar(likeness(people.find(p=>p.name===name)));
const dayText = i => shift(source.day,i-7).slice(5).replace("-","/");
const action = (text,code,cls="") => btn(text,"brief."+code,cls);
function bars(totals){
  const max = Math.max(1,...totals.map(Math.abs));
  return '<div class="trend">'+totals.map((v,i)=>`<div><i style="height:${Math.max(2,Math.round(70*Math.abs(v)/max))}px"></i>${dayText(i)}</div>`).join("")+'</div>';
}
function list(rows){
  const items = rows.filter(s=>[true,empty(s),drop(s)][mode] && s.name.replaceAll(" ","").includes(search.trim().replaceAll(" ","")))
    .sort((a,b)=>b.values[7]-a.values[7]);
  return items.map(s=>{
    const v=s.values;
    return `<details><summary><span>${esc(s.name)}<small>${esc(brandOf(s))}</small></span><span>${won(v[7])}<small class="${empty(s)||drop(s)?"loss":""}">${empty(s)?"0원 확인":diff(v[7],v[0])}</small></span></summary>
    <div class="values">${v.map((n,i)=>'<div>'+dayText(i)+' <b>'+won(n)+'</b></div>').join("")}</div></details>`;
  }).join("") || "<p>조건에 맞는 매장이 없습니다.</p>";
}
const subset = () => source.stores.filter(s=>filter<0||brandOf(s)===brands[filter]);
function show(){
  page=10;
  [frame, floorFrame, dayFrame].forEach(id=>cancelAnimationFrame(id));
  const rows=subset(), {total,week,zero,totals}=summary(rows);
  const down=rows.filter(drop).length;
  const notes=[
    ["신유나","경영분석팀",dayText(0)+" 대비 "+won(Math.abs(total-week))+(total>week?" 증가했습니다.":total<week?" 감소했습니다.":" 차이입니다.")],
    ["강민준","가맹관리팀",zero? "0원 "+zero+"곳은 휴무와 집계 누락 여부부터 확인해 주세요.":"0원으로 집계된 매장은 없습니다."],
    ["장서아","마케팅팀",down?"20% 이상 하락한 "+down+"곳의 영업시간과 품절 기록을 먼저 확인하고 광고 조정 여부를 검토해 주세요.":"0원을 제외하면 20% 이상 하락한 매장은 없습니다."]
  ];
  $("header").innerHTML='<b>SC F&amp;B <span>Office</span></b>'+action(icon("building-2",16)+" 사무실 데모","demo()","liveToggle");
  $("main").innerHTML=`<div class="brief">
    <div class="row"><h1>매출 브리핑</h1><b>${source.day.replaceAll("-",". ")}</b></div>
    <div class="tabs">${["전체",...brands].map((b,i)=>action(b,"brand("+(i-1)+")",filter===i-1?"on":"")).join("")}</div>
    <section class="overview"><div class="row"><b>리드데이타 · 순매출 · ${rows.length}개점</b>${face("신유나")}</div>
    <strong>${won(total)}</strong><div>전주 같은 요일 대비 <b>${diff(total,week)}</b></div>
    ${panel===0?bars(totals):""}</section>
    <div class="metrics">${["전체 매장","0원 매장","20%↓ 매장"].map((v,i)=>action(v+"<b>"+[rows.length,zero,down][i]+"곳</b>","open(1,"+i+")",panel===1&&mode===i?"picked":"")).join("")}</div>
    <p>하락 기준은 전주 같은 요일 대비 20% 이상이며 0원은 제외합니다.</p>
    ${panel===0?`<section><h2>브랜드별 실적</h2>${brands.map((b,i)=>{
      const arr=source.stores.filter(s=>brandOf(s)===b),r=summary(arr);
      return filter>=0&&filter!==i?"":action('<span>'+b+'<small>'+arr.length+'개점 · 0원 '+r.zero+'곳</small></span><span>'+won(r.total)+'<small>'+diff(r.total,r.week)+'</small></span>'+icon("chevron-right",16),"stores("+i+")","brandRow");
    }).join("")}</section>
    <section><h2>일별 순매출</h2>${totals.map((v,i)=>'<div class="row">'+dayText(i)+'<b>'+won(v)+'</b></div>').reverse().join("")}</section>`
    :panel===1?`<section><h2>${["전체 매장","0원 매장","20% 이상 하락"][mode]}</h2><input type="search" aria-label="매장명 검색" placeholder="매장명 검색" value="${esc(search)}" oninput="brief.find(this.value)"><p>매장을 누르면 8일치 매출이 열립니다.</p><div id="results">${list(rows)}</div></section>`
    :`<section><h2>부서별 확인 사항</h2><p>엑셀 수치로 만든 자동 요약 · 업무 전달 전</p>${notes.map(([n,t,m],i)=>`<div class="advice">${face(n)}<div><b>${t} · ${n}</b><p>${m}</p>${action(["전체 매장 보기","0원 매장 보기","하락 매장 보기"][i],"open(1,"+i+")","link")}</div></div>`).join("")}</section>`}
    <section><b>자료 기준 · ${source.day}</b><p>${local?"이 탭에서 선택한 자료입니다. 새로고침하면 처음 자료로 돌아갑니다.":"제공하신 두 엑셀의 마지막 날짜입니다. 자동 갱신은 연결 전입니다."}</p>
    <label class="pick">두 브랜드 엑셀 다시 선택<input type="file" accept=".xlsx" multiple onchange="brief.load(this)"></label><p role="status" id="fileStatus">선택한 파일은 이 기기에서만 분석합니다.</p></section>
    ${action("가상 사무실 열기 · 예시 데이터","demo()","primary")}</div>`;
  $("nav").innerHTML=["매출 요약","매장별 매출","팀 브리핑"].map((n,i)=>action(icon(["chart-column","store","users"][i],21)+n,"open("+i+",0)",panel===i?"active":"")).join("");
  icons();
  window.scrollTo(0,0);
}
window.brief={
  open(p,m){panel=p;mode=m;search="";show()},
  brand(i){filter=i;search="";show()},
  stores(i){filter=i;this.open(1,0)},
  find(q){search=q;$("#results").innerHTML=list(subset())},
  demo(){
    $("header").innerHTML='<b>SC F&amp;B <span>데모</span></b>'+action("실제 매출로","open(0,0)","liveToggle")+'<small class="tag">예시</small>';
    go(1);
  },
  async load(input){
    const files=[...input.files], status=$("#fileStatus");
    try{
      if(files.length!==2||files.some(f=>f.size>5000000||!f.name.toLowerCase().endsWith(".xlsx"))) throw Error();
      status.textContent="매출 자료 검증 중…";
      const parts=await Promise.all(files.map(async f=>parseBook(new Uint8Array(await f.arrayBuffer()))));
      const data=combine(parts);
      if(coverage(data.stores).length || parts.some(part=>new Set(part.stores.map(brandOf)).size!==1)) throw Error();
      if(!input.isConnected)return;
      source=data;local=true;filter=-1;this.open(0,0);
    }catch{
      status.textContent="파일을 열 수 없습니다. 같은 날짜의 8일치 엑셀을 브랜드별로 한 개씩 선택하세요. 기존 보고서를 유지합니다.";
      input.value="";
    }
  }
};
show();
