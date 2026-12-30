const $ = (s) => document.querySelector(s);
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const icon = (name, size = 18) =>
  `<i data-lucide="${name}" width="${size}" height="${size}"></i>`;
function icons() {
  lucide.createIcons({ attrs: { "stroke-width": 1.8 } });
}
const colors = ["#b093ff", "#61c5ff", "#ff93bf", "#62dfb4", "#ffbb69"];
const names = ["루나", "카이", "미아", "레오", "노바"];
function portrait(i) {
  const hair = ["#69415a", "#393950", "#d97165", "#60413a", "#ecaf58"][i];
  const skin = ["#ffe1cc", "#ffd3b4", "#ffdeca", "#dfa07c", "#ffdab8"][i];
  const ink = "#472f42";
  const oval = (x, y, w, h, c, line = "none", width = 1.6) =>
    `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" stroke="${line}" stroke-width="${width}"/>`;
  const both = (fn) => [-1, 1].map(fn).join("");
  const path = (d, c, line = "none", width = 1.7) =>
    `<path d="${d}" fill="${c}" stroke="${line}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const back = [
    oval(11, -26, 13, 11, hair, ink) +
      path("M0 -24 Q13 -30 20 -19", "none", colors[i], 4),
    "",
    both((s) => oval(23 * s, 12, 10, 14, hair, ink)),
    "",
    path("M-27 -3 L-30 18 Q-31 26 -10 25 H21 Q34 25 28 13 L26 -6Z", hair, ink),
  ][i];
  const bangs = [
    "M-26 10 Q-34 -22 -9 -24 Q25 -31 26 9 Q13 3 9 -13 Q-4 1 -20 0 L-23 13Z",
    "M-25 9 L-29 -9 L-24 -8 Q-19 -28 6 -23 L1 -29 Q16 -28 22 -17 L29 -19 L25 9 L19 -4 L12 -1 L12 -9 Q3 0 -13 0 L-9 -6 L-20 -1 Z",
    "M-26 8 Q-32 -26 0 -24 Q32 -26 26 8 L21 3 L19 -3 L8 -3 L5 -11 L5 -3 L-12 -3 L-13 -10 L-16 -2 L-21 -2Z",
    "M-26 7 Q-34 -3 -26 -9 Q-30 -20 -17 -20 Q-11 -31 1 -25 Q15 -31 20 -21 Q34 -19 26 8 L20 -3 Q8 1 4 -7 Q-6 -1 -11 -6 L-20 -3 Z",
    "M-26 12 Q-33 -23 3 -24 Q30 -25 25 12 L20 -1 Q3 -3 -7 -14 Q-8 -1 -21 3 L-23 14Z",
  ][i];
  const extra = [
    path("M12 -13 L22 -17 L21 -7 Z M12 -13 L4 -19 L3 -9 Z", "#c6a4ff", ink, 1) +
      oval(12, -13, 3, 3, "#ffe591"),
    path("M-27 6 C-32 -38 32 -38 27 6", "none", "#79bdec", 4) +
      both((s) => oval(s * 26, 7, 5, 10, "#7ecfff", ink)),
    path(
      "M-28 -13 Q-26 -33 4 -32 Q31 -32 28 -14 Q0 -20 -28 -13Z",
      "#fc92ad",
      ink,
    ) + oval(6, -33, 4, 3, "#ffafba", ink),
    both((s) => oval(s * 11, 7, 9, 8, "none", ink, 2)) +
      path("M-2 6 H2", "none", ink),
    path("M-21 -11 L-14 -6 M-17 -14 L-10 -9", "none", "#fff4da", 3),
  ][i];
  return (
    back +
    oval(0, 0, 28, 26, hair, ink) +
    both((s) => oval(s * 24, 10, 5, 6, skin, ink)) +
    oval(0, 6, 24, 21, skin, ink) +
    path(bangs, hair, ink) +
    path("M-17 -13 Q-14 -16 -10 -16", "none", "#ffffff44", 3) +
    both(
      (s) =>
        oval(16 * s, 13, 5, 3, "#ff9e98") +
        oval(10 * s, 7, 3, 4.2, ink) +
        oval(10 * s - 1, 5, 1, 1, "white"),
    ) +
    path("M-4 13 Q0 18 4 13", "none", ink, 1.8) +
    extra
  );
}
function avatar(i) {
  if (i < 0) return '<span class="me">나</span>';
  return `<span class="avatar" style="--tone:${colors[i]}"><svg viewBox="-34 -39 68 72">${portrait(i)}</svg></span>`;
}
const defaultRoles = ["팀 리더", "리서처", "디자이너", "개발자", "QA 엔지니어"];
function team(name, roles = defaultRoles) {
  return {
    name,
    people: names.map((name, i) => ({ name, role: roles[i] })),
    jobs: [],
  };
}
const phases = ["plan", "work", "work", "work", "review", "report"];
const sender = [0, 1, 2, 3, 4, 0],
  recipient = ["전체", 4, 4, 4, 0, "나"];
const stamp = () =>
  new Date().toLocaleTimeString("ko-KR", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
  });
function job(title, ai = false) {
  return { title, ai, step: 0, logs: [], created: Date.now(), paused: false };
}
function initial() {
  const teams = [
    team("프로덕트 팀"),
    team("마케팅 팀", [
      "팀 리더",
      "시장 분석가",
      "카피라이터",
      "마케터",
      "에디터",
    ]),
    team("리서치 팀", ["팀 리더", "자료 조사원", "분석가", "전략가", "검토자"]),
  ];
  const j = job("랜딩 페이지 리뉴얼");
  j.sample = true;
  j.step = 2;
  j.logs = [
    [
      0,
      "전체",
      "랜딩 페이지 리뉴얼을 시작할게요. 각자 맡은 작업을 진행하고 여기서 공유해 주세요.",
    ],
    [
      1,
      0,
      "경쟁사 랜딩 페이지 5곳을 분석했어요. 첫 화면에서 핵심 가치를 명확하게 보여주는 게 중요해요.",
    ],
    [
      2,
      1,
      "분석 자료 고마워요! 그 내용을 바탕으로 히어로 섹션 시안을 작업 중이에요.",
    ],
    [
      3,
      2,
      "시안이 나오면 공유해 주세요. 먼저 반응형 레이아웃 구조를 잡아둘게요.",
    ],
    [0, 4, "노바, 모바일 환경을 중심으로 테스트 항목을 정리해 주세요."],
  ].map(([from, to, msg], i) => ({
    from,
    to,
    msg,
    stage: i === 0 ? "업무 배정" : i === 4 ? "검토 요청" : "팀원 공유",
    time: "10:0" + (i + 1),
  }));
  teams[0].jobs.push(j);
  return { teams, index: 0 };
}
const key = "orbit-v1";
function restore() {
  try {
    return JSON.parse(localStorage.getItem(key)) || initial();
  } catch {
    return initial();
  }
}
const state = restore();
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    if (!$(".warning"))
      document.body.insertAdjacentHTML(
        "beforeend",
        '<div class="warning">기록을 저장할 수 없습니다. 현재 탭에서만 유지됩니다.</div>',
      );
  }
}
const drafts = new WeakMap();
let room = true,
  page = 0,
  zoom = 1,
  enabled = false,
  busy = false,
  filter = -2,
  selected = 0;
const current = () => state.teams[state.index];
const active = () => current().jobs[selected];
const person = (t, i) =>
  typeof i === "string" ? i : i < 0 ? "나" : t.people[i].name;
const status = (j) =>
  !j ? "대기 중" : j.step === 6 ? "완료" : j.paused ? "일시정지" : "진행 중";
const nav = ["협업 보드", "에이전트", "작업 기록"];
function draw() {
  const t = current(),
    j = active();
  $("aside").innerHTML =
    `<div class="brand"><svg width="34" height="34" viewBox="0 0 36 36" fill="none" stroke="#aa94ff" stroke-width="3"><circle cx="18" cy="18" r="11"/><ellipse cx="18" cy="18" rx="19" ry="6" transform="rotate(-38 18 18)"/></svg>Orbit</div>
 <small>워크스페이스</small>${nav.map((n, i) => `<button class="${page === i ? "on" : ""}" onclick="navigate(${i})">${icon(["layout-dashboard", "bot", "history"][i])}${n}</button>`).join("")}
 <small>내 팀<button aria-label="팀 추가" onclick="editTeam(true)">${icon("plus", 16)}</button></small>
 ${state.teams.map((a, i) => `<button class="${a === t ? "chosen" : ""}" onclick="switchTeam(${i})"><b class="square" style="background:${colors[i % 5]}"></b>${esc(a.name)}${a === t ? icon("chevron-right", 15) : ""}</button>`).join("")}
 <div class="space"></div><button onclick="settings()">${icon("settings")}설정</button><div class="profile"><span class="me">S</span><div>scfnb11<em>워크스페이스 관리자</em></div></div>`;
  $("header").innerHTML =
    `<button aria-label="메뉴" onclick="document.body.classList.toggle('toggle')">${icon("panel-left")}</button><span class="crumb">${nav[page]} ${icon("chevron-right", 14)}</span><b>${esc(t.name)}</b><div class="space"></div><button class="mode" onclick="settings()">${icon("flask-conical", 15)}${j?.ai ? "AI 모드" : "데모 모드"}</button><button class="primary" onclick="newJob()">${icon("plus", 17)}새 작업</button>`;
  $("#heading").innerHTML = page
    ? `<h1>${nav[page]}</h1><button class="outline" onclick="editTeam(false)">${icon("settings-2", 16)}팀 편집</button>`
    : `<h1>${esc(j?.title || t.name)}</h1><span class="badge ${j && !j.paused && j.step < 6 ? "live" : ""}">${status(j)}</span><div class="space"></div>${j && j.step < 6 ? `<button class="outline" onclick="pauseJob()">${icon(j.paused ? "play" : "pause", 15)}${j.paused ? "계속하기" : "일시정지"}</button>` : ""}<button class="outline" aria-label="팀 편집" onclick="editTeam(false)">${icon("users", 16)} 5 ${icon("chevron-down", 14)}</button>`;
  $("#content").className = page ? "list" : "";
  $("#content").innerHTML =
    page === 1
      ? t.people
          .map(
            (p, i) =>
              `<button onclick="detail(${i})">${avatar(i)}<b>${esc(p.name)}</b>${esc(p.role)}<div class="space"></div>${icon("chevron-right")}</button>`,
          )
          .join("")
      : page === 2
        ? t.jobs
            .map(
              (a, i) =>
                `<button onclick="openJob(${i})">${icon("file-text")}<b>${esc(a.title)}</b><div class="space"></div>${a.ai ? "AI" : "데모"} · ${status(a)} · ${new Date(a.created).toLocaleDateString()}</button>`,
            )
            .join("") || "<p>작업 기록이 없습니다.</p>"
        : `<section class="panel map"><div class="bar"><button class="${room ? "tab" : ""}" onclick="room=true;draw()">${icon("building-2", 16)}사무실</button><button class="${room ? "" : "tab"}" onclick="room=false;draw()">${icon("workflow", 16)}협업 맵</button><div class="space"></div><span class="legend">작업 중</span><span class="legend idle">대기 중</span></div><div class="canvas"><div class="scene"></div><button class="mobileChat" onclick="openChat()">${icon("message-circle", 16)}채팅</button><div class="tools"><button aria-label="축소" onclick="scaleMap(-.1)">${icon("minus", 16)}</button><output>100%</output><button aria-label="확대" onclick="scaleMap(.1)">${icon("plus", 16)}</button><button aria-label="원래 크기" onclick="scaleMap(0)">${icon("scan", 16)}</button></div></div></section>
 <section class="panel talk"><div class="bar">${icon("messages-square")}팀 대화<div class="space"></div><button aria-label="대화 필터" onclick="filters()">${icon("list-filter")}</button></div><div id="feed"></div><form id="compose"><select aria-label="받는 사람"><option value="-1">전체</option>${t.people.map((p, i) => `<option value="${i}">${esc(p.name)}</option>`).join("")}</select><input aria-label="메시지" maxlength="800" placeholder="팀에 메시지 보내기..." required><button aria-label="전송">${icon("arrow-up", 19)}</button></form></section>`;
  if (!page) {
    if (j) {
      const input = $("#compose input");
      $("#compose button").disabled = pending.has(j);
      if (filter >= 0) $("#compose select").value = filter;
      input.value = drafts.get(j) || "";
      input.oninput = () => drafts.set(j, input.value);
    }
    $("#compose").onsubmit = (e) => {
      e.preventDefault();
      const v = e.target.querySelector("input").value.trim();
      if (!j) return newJob();
      if (v && !pending.has(j)) {
        const id = Number(e.target.querySelector("select").value);
        j.logs.push({
          from: -1,
          to: id < 0 ? "전체" : id,
          msg: v,
          time: stamp(),
        });
        e.target.querySelector("input").value = "";
        drafts.delete(j);
        filter = -2;
        save();
        refresh();
        reply(t, j, id < 0 ? 0 : id, v);
      }
    };
    refresh();
  }
  icons();
}
function openChat() {
  $(".talk").scrollIntoView({ block: "end" });
  $("#compose input").focus({ preventScroll: true });
}
function scaleMap(d) {
  zoom = d === null ? zoom : d ? Math.min(1.6, Math.max(0.6, zoom + d)) : 1;
  $(".scene").style.transform = "scale(" + zoom + ")";
  $("output").textContent = Math.round(zoom * 100) + "%";
}
const activities = [
  "업무 분배",
  "자료 조사",
  "시안 제작",
  "구현 설계",
  "결과 검토",
  "최종 보고",
];
function activity(j, i) {
  if (!j) return "대기 중";
  if (j.step === 6) return "완료";
  if (j.paused) return "일시정지";
  if (i === 0) return j.step === 5 ? "최종 보고 중" : "팀 관리 중";
  if (j.step > i) return "완료";
  if (j.sample && j.step === 2 && i === 3) return "설계 중";
  if (j.step === i)
    return j.sample ? activities[i] + " 중" : i === 4 ? "검토 중" : "작업 중";
  return "대기 중";
}
function refresh() {
  if (page) return;
  const j = active(),
    t = current();
  const lines = [18, 50, 82]
    .map((x, k) => {
      const path = `M50 18 V26 Q50 29 ${x === 50 ? 50 : x < 50 ? 47 : 53} 29 H${x === 50 ? 50 : x < 50 ? x + 3 : x - 3} Q${x} 29 ${x} 32 V50`;
      const lit = j && !j.paused && j.step < 6;
      return [path, path]
        .map(
          (d, i) =>
            `<g transform="${i ? "translate(0 100) scale(1 -1)" : ""}" class="${lit && (!i || j.step >= 4) ? "lit" : ""}"><path d="${d}" vector-effect="non-scaling-stroke"/>${lit && (!i || j.step >= 4) ? `<circle r=".52"><animateMotion path="${d}" dur="${3 + k * 0.35}s" repeatCount="indefinite" ${i ? 'keyPoints="1;0" keyTimes="0;1" calcMode="linear"' : ""}/></circle>` : ""}</g>`,
        )
        .join("");
    })
    .join("");
  $(".scene").classList.toggle("office", room);
  $(".scene").innerHTML = room
    ? office(t, j)
    : `<svg class="wires" viewBox="0 0 100 100" preserveAspectRatio="none">${lines}</svg>` +
      t.people
        .map((p, i) => {
          const label = activity(j, i),
            lit = !["완료", "일시정지", "대기 중"].includes(label);
          return `<button onclick="detail(${i})" class="node ${lit ? "working" : ""}" style="left:${[50, 18, 50, 82, 50][i]}%;top:${[14, 50, 50, 50, 86][i]}%;--tone:${colors[i]}">${avatar(i)}<div><strong>${esc(p.name)}${i === 0 ? icon("crown", 14) : ""}</strong><em>${esc(p.role)}</em></div><span class="nodeStatus">${label}</span></button>`;
        })
        .join("");
  scaleMap(null);
  const feed = $("#feed");
  feed.innerHTML =
    (filter !== -2
      ? `<button class="clear" onclick="filter=-2;refresh()">${esc(person(t, filter))} 필터 해제 ×</button>`
      : "") +
    (j
      ? j.logs
          .filter((l) => filter === -2 || l.from === filter || l.to === filter)
          .map(
            (l, k, logs) =>
              `${l.stage && l.stage !== logs[k - 1]?.stage ? `<div class="stage">${l.stage}</div>` : ""}<article>${avatar(l.from)}<div><strong>${esc(person(t, l.from))}</strong> ${icon("arrow-right", 13)} <span>${esc(person(t, l.to))}</span><time>${l.time}</time><p>${esc(l.msg)}</p></div></article>`,
          )
          .join("")
      : "") +
    (j?.error ? `<p class="error">${esc(j.error)}</p>` : "");
  if (!feed.innerHTML) feed.innerHTML = "<p>아직 대화가 없습니다.</p>";
  feed.scrollTop = filter === -2 ? feed.scrollHeight : 0;
  icons();
}
function navigate(i) {
  page = i;
  document.body.classList.remove("toggle");
  draw();
}
function switchTeam(i) {
  state.index = i;
  save();
  openJob(0);
}
function openJob(i) {
  selected = i;
  filter = -2;
  zoom = 1;
  navigate(0);
}
function pauseJob() {
  const j = active();
  j.paused = !j.paused;
  j.error = "";
  save();
  draw();
}
const dlg = $("dialog");
function modal(title, body, submit, action) {
  dlg.innerHTML = `<form><div class="bar">${title}<div class="space"></div><button type="button" aria-label="닫기" onclick="dlg.close()">${icon("x")}</button></div>${body}${submit ? `<button class="primary">${submit}</button>` : ""}</form>`;
  dlg.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    if (action) action(new FormData(e.target));
    dlg.close();
  };
  icons();
  dlg.showModal();
}
function settings() {
  modal(
    "실행 설정",
    `<p>데모 모드는 예시 대화와 정해진 순서로 협업을 보여줍니다. 실제 작업을 수행하지 않습니다.</p><p>OpenAI API · ${enabled ? "서버 키 설정됨" : "키 없음"}</p><p>실제 AI를 사용하려면 서버에 OPENAI_API_KEY를 설정하고 재시작한 뒤 새 작업에서 AI를 선택하세요. 작업당 6회, 채팅 전송당 1회 호출하며 비용이 발생할 수 있습니다.</p><p>기록은 이 브라우저에만 저장되며 직원 간 공유되지 않습니다. 자동 진행하려면 탭을 열어 두세요.</p>`,
  );
}
function newJob() {
  modal(
    "새 작업",
    `<label>작업 목표<textarea name="goal" maxlength="600" required placeholder="팀이 달성할 목표를 입력하세요"></textarea></label><label>실행 방식<select name="ai"><option value="">데모 시뮬레이션</option><option value="1" ${enabled ? "" : "disabled"}>OpenAI · 대화와 목표 전송 (유료)</option></select></label><p>기존 작업은 일시정지됩니다. 작업 기록에서 이어서 진행할 수 있습니다.</p>`,
    "작업 시작",
    (data) => {
      const title = data.get("goal").trim();
      if (!title) return;
      const t = current();
      for (const a of t.jobs) if (a.step < 6) a.paused = true;
      const j = job(title, !!data.get("ai"));
      j.logs.push({ from: -1, to: "전체", msg: title, time: stamp() });
      t.jobs.unshift(j);
      save();
      openJob(0);
      tick();
    },
  );
}
function editTeam(create) {
  const t = create ? team("") : current();
  modal(
    create ? "팀 만들기" : "팀 편집",
    `<label>팀 이름<input name="team" required maxlength="18" pattern=".*\\S.*" value="${esc(t.name)}"></label><p>팀장 1명 · 담당자 3명 · 검토자 1명</p>` +
      t.people
        .map(
          (p, i) =>
            `<div class="row">${avatar(i)}<input aria-label="이름 ${i + 1}" required pattern=".*\\S.*" maxlength="8" name="n${i}" value="${esc(p.name)}"><input aria-label="역할 ${i + 1}" required pattern=".*\\S.*" maxlength="25" name="r${i}" value="${esc(p.role)}"></div>`,
        )
        .join(""),
    create ? "팀 만들기" : "저장",
    (data) => {
      t.name = data.get("team").trim();
      t.people.forEach((p, i) => {
        p.name = data.get("n" + i).trim();
        p.role = data.get("r" + i).trim();
      });
      if (create) {
        state.teams.push(t);
        switchTeam(state.teams.length - 1);
      } else {
        save();
        draw();
      }
    },
  );
}
function detail(i) {
  const p = current().people[i],
    j = active();
  modal(
    esc(p.name) + " · " + esc(p.role),
    `<p>${activity(j, i)} · ${["업무 배정 및 최종 보고", "첫 번째 담당자", "두 번째 담당자", "세 번째 담당자", "결과 취합 및 검토"][i]}</p><p>${esc(j?.title || "배정된 작업 없음")}</p>`,
    "관련 대화 보기",
    () => {
      filter = i;
      navigate(0);
      $(".talk").scrollIntoView({ block: "nearest" });
    },
  );
}
function filters() {
  modal(
    "대화 필터",
    [-2, 0, 1, 2, 3, 4]
      .map(
        (i) =>
          `<button class="choice" type="button" onclick="filter=${i};dlg.close();refresh()">${i === -2 ? "모든 대화" : avatar(i) + esc(person(current(), i))}</button>`,
      )
      .join(""),
  );
}
function simulate(t, j) {
  const roles = t.people.map((p) => p.role);
  if (j.sample)
    return [
      "",
      "",
      "첫 화면에 핵심 문구와 무료 체험 버튼을 배치했어요. 모바일에서는 세로로 쌓이도록 구성했어요.",
      "작은 화면에서도 버튼이 보이도록 여백과 글자 크기를 조정했어요.",
      "모바일 화면에서 버튼과 문구가 겹치지 않는지 확인했어요. 최종 검토를 부탁드려요.",
      "리뉴얼 제안이 완성됐어요. 핵심 가치와 무료 체험 버튼을 첫 화면에 배치하고 모바일에서는 세로 레이아웃을 적용합니다.",
    ][j.step];
  return [
    "업무를 배정합니다. " +
      roles.slice(1, 4).join(", ") +
      " 담당자는 각각 요구사항, 초안, 실행 계획을 준비해 주세요.",
    roles[1] + " 관점에서 대상 사용자와 핵심 요구사항을 정리해 전달합니다.",
    roles[2] +
      " 초안을 공유합니다. 핵심 목표와 사용자 경험을 우선순위로 두었어요.",
    roles[3] +
      " 실행 계획입니다. 작은 범위에서 먼저 검증하고 피드백을 반영해 확대합니다.",
    "세 담당자의 의견을 검토했습니다. 실행 전에 성공 기준과 기한을 추가해 주세요.",
    "데모 보고서 · " +
      j.title +
      "\n요구사항 정리 → 초안 검증 → 단계별 실행을 제안합니다. 다음 단계는 성공 기준과 기한 확정입니다.",
  ][j.step];
}
async function ask(t, j, from, to, phase) {
  const context = JSON.stringify({
    goal: j.title,
    team: t.people,
    recipient: person(t, to),
    messages: j.logs.map((l) => [person(t, l.from), person(t, l.to), l.msg]),
  });
  const res = await fetch("/step", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      role: t.people[from].role,
      phase,
      context,
    }),
  });
  const data = await res.json();
  if (!res.ok) throw Error(data.error);
  return data.message;
}
const pending = new WeakSet();
async function reply(t, j, from, v) {
  if (pending.has(j)) return;
  pending.add(j);
  const button = $("#compose button");
  button.disabled = true;
  try {
    let msg;
    if (j.ai) msg = await ask(t, j, from, "나", "chat");
    else if (/누구|소개|역할/.test(v))
      msg =
        "저는 " +
        t.people[from].role +
        " " +
        person(t, from) +
        "예요. " +
        [
          "업무를 나누고 최종 보고를 맡아요.",
          "첫 번째 과제를 맡아요.",
          "두 번째 과제를 맡아요.",
          "세 번째 과제를 맡아요.",
          "세 담당자의 결과를 검토해요.",
        ][from];
    else if (/현황|상태|진행|어디까지/.test(v))
      msg = t.people.map((p, i) => p.name + " · " + activity(j, i)).join("\n");
    else
      msg =
        "메시지를 받았어요! 데모에서는 “진행 상황 알려줘” 또는 “역할이 뭐야?”라고 물어보세요.";
    j.logs.push({
      from,
      to: "나",
      msg,
      time: stamp(),
      stage: j.ai ? "답변" : "데모 답변",
    });
  } catch (e) {
    j.logs.push({
      from,
      to: "나",
      msg: e.message,
      time: stamp(),
      stage: "연결 오류",
    });
  } finally {
    pending.delete(j);
    button.disabled = false;
    save();
    if (active() === j && !page) {
      $("#compose button").disabled = false;
      refresh();
    }
  }
}
async function tick() {
  if (busy || pending.has(active())) return;
  const t = current(),
    j = active();
  if (
    !j ||
    j.step === 6 ||
    j.paused ||
    (j.sample && Date.now() - j.created < (j.step - 1) * 45000)
  )
    return;
  busy = true;
  const step = j.step,
    from = sender[step],
    to = recipient[step];
  try {
    let msg;
    if (j.ai) {
      msg = await ask(t, j, from, to, phases[step]);
    } else msg = simulate(t, j);
    j.logs.push({
      from,
      to,
      msg,
      stage: [
        "업무 배정",
        "팀원 공유",
        "팀원 공유",
        "팀원 공유",
        "결과 검토",
        "최종 보고",
      ][step],
      time: stamp(),
    });
    j.step++;
  } catch (e) {
    j.error = e.message;
    j.paused = true;
  } finally {
    busy = false;
    save();
    if (j === active() && !page) {
      if (j.step === 6 || j.paused) {
        const draft = $("#compose input").value;
        draw();
        $("#compose input").value = draft;
      } else refresh();
    }
  }
}
save();
draw();
if (!window.orbitDemo && location.protocol !== "file:")
  fetch("/config")
    .then((r) => r.json())
    .then((c) => (enabled = c.enabled))
    .catch(() => {});
setInterval(tick, 4000);
$("main").addEventListener("click", (e) => {
  if (innerWidth <= 1100 && e.target === $("main"))
    document.body.classList.remove("toggle");
});
