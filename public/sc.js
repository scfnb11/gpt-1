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
const brands = ["마라랑", "파슐랭파스타"];
const teams = [
  "경영지원실",
  "마라랑팀",
  "파슐랭팀",
  "가맹관리팀",
  "구매물류팀",
  "상품개발팀",
  "마케팅팀",
  "가맹개발팀",
  "경영분석팀",
  "재무정산팀",
  "고객관리팀",
];
const roles = [
  "배정과 최종 보고",
  "샵인샵 전략",
  "2027년 모델 설계",
  "매장 운영 점검",
  "물류·발주 분석",
  "레시피·원가 검토",
  "광고·콘텐츠",
  "출점 후보 분석",
  "전일 실적 분석",
  "로열티·정산",
  "고객 리뷰 분석",
];
const groups = [
  "한서윤 김하린",
  "이도윤 최유진",
  "윤채원 박지훈",
  "강민준 정수아 김현우",
  "오준혁 이나경",
  "백시우 문예린",
  "장서아 남태윤 홍다은",
  "서진우 임채린",
  "신유나 조성민",
  "배지민 안재현",
  "송아린 유건우",
].map((s, t) => s.split(" ").map((name) => ({ name, t })));
const floors = [[0], [8, 9, 7], [1, 2, 6], [3, 4, 10], [5]];
const names = [
  "경영지원실",
  "경영전략실",
  "브랜드 스튜디오",
  "가맹 운영실",
  "테스트 키친",
];
const stores = Array.from({ length: 37 }, (_, i) => {
  const b = +(i >= 30),
    last = 42 + ((i * 19) % 54),
    sales = i % 12 === 2 ? Math.floor(last * 0.69) : last + ((i * 7) % 19) - 6;
  return {
    i,
    b,
    name: brands[b] + " 예시 " + String((i % 30) + 1).padStart(2, "0") + "점",
    last,
    sales,
    days: i % 15 === 4 ? 10 : (i % 5) + 1,
  };
});
const declined = (s) => s.sales < s.last * 0.8;
const overdue = (s) => s.days >= 8;
const alertStore = (s) => declined(s) || overdue(s);
function reasons(s) {
  return [
    declined(s) && "매출 " + rate(s.sales, s.last),
    overdue(s) && "미발주 " + s.days + "일",
  ]
    .filter(Boolean)
    .join(" · ");
}
const cash = (n) => n.toLocaleString("ko-KR") + "만원";
const rate = (a, b) => ((a / b - 1) * 100).toFixed(1) + "%";
const topics = [
  "발주 이상 점검",
  "매출 회복안",
  "2027 출점 모델",
  "월말 정산 검토",
];
function route(j) {
  const s = stores[j.id],
    sv = s.b ? "김현우" : "정수아";
  return [
    [
      [
        "오준혁",
        "최근 발주 후 " +
          s.days +
          "일입니다. " +
          (s.days >= 8
            ? "8일 이상 미발주 상태로, 점검이 필요합니다."
            : "예시 점검 기준인 8일 이내입니다."),
      ],
      [sv, "휴무 및 잔여 재고를 확인해야 합니다."],
      [
        "강민준",
        "재고 확인 후 점주에게 다음 발주 예정일을 문의하는 안을 제안합니다.",
      ],
    ],
    [
      [
        "신유나",
        "전일 " +
          cash(s.sales) +
          ", 전주 같은 요일 " +
          cash(s.last) +
          "으로 " +
          rate(s.sales, s.last) +
          " 변동했습니다.",
      ],
      [sv, "영업시간과 품절 이력, 배달앱 노출부터 확인해 주세요."],
      [
        "장서아",
        "할인 전 대표 메뉴 사진과 설명을 바꿔 1주일간 주문 전환율을 비교하는 안을 제안합니다.",
      ],
    ],
    [
      ["윤채원", "파슐랭 샵인샵을 기준으로 홀과 배달 전용 모델을 비교합니다."],
      [
        "서진우",
        "홀은 회전율과 임차료, 배달은 수수료와 포장비를 따로 봐야 합니다.",
      ],
      [
        "박지훈",
        "본점 매출을 홀과 배달로 나누고 두 모델의 손익분기점을 각각 검증하는 안입니다.",
      ],
    ],
    [
      [
        "배지민",
        "예시 월 로열티는 적용 매장당 20만원입니다. 부가세 포함입니다.",
      ],
      [
        "안재현",
        j.fees +
          "곳 적용 가정 시 월 " +
          cash(j.fees * 20) +
          "입니다. 계약 시작일과 면제 여부 확인이 필요합니다.",
      ],
      [
        "한서윤",
        "물류 마진은 미산정입니다. 월말 정산 메일을 받은 뒤 발주·반품 자료와 대조하세요.",
      ],
    ],
  ][j.k];
}
function newJob(k, id, memo, fees = 7) {
  const title = (k < 2 ? stores[id].name + " · " : "") + topics[k];
  return {
    title,
    k,
    id,
    memo,
    fees,
    state: "진행 중",
    step: 0,
    logs: [["대표", "한서윤", memo || title]],
  };
}
function next(j) {
  if (j.state !== "진행 중") return;
  const r = route(j);
  if (!j.step)
    j.logs.push(["한서윤", r[0][0], j.title + " 검토를 시작해 주세요."]);
  else
    j.logs.push([r[j.step - 1][0], r[j.step]?.[0] || "대표", r[j.step - 1][1]]);
  if (++j.step === 4) j.state = "결재 대기";
}
const sample = newJob(1, 2, "매출 하락 매장의 회복안을 검토해 주세요.");
for (let n = 0; n < 4; n++) next(sample);
let db = { jobs: [sample], fees: 7, chats: {} };
const key = "scfb_mobile_1";
try {
  db = JSON.parse(localStorage.getItem(key)) || db;
} catch {}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(db));
  } catch {
    $("header small").textContent = "데모 · 저장 불가";
  }
}
let page = 0,
  brand = 0,
  issue = 0,
  shop = 0,
  floor = 3,
  focusTeam = null,
  department = 3,
  agent = 0,
  task = 0,
  selected = 0,
  back = 3,
  memoDraft = "";
const btn = (s, a, c = "") =>
  `<button class="${c}" onclick="${a}">${s}</button>`;
const label = (s, w = false) =>
  `<small class="tag ${w ? "warn" : ""}">${s}</small>`;
const tab = (list, x, v) =>
  '<div class="tabs">' +
  list
    .map((name, i) => btn(name, v + "=" + i + ";draw()", i === x ? "on" : ""))
    .join("") +
  "</div>";
const pending = () => db.jobs.filter((j) => j.state === "결재 대기").length;
const running = () => db.jobs.filter((j) => j.state === "진행 중");
const filtered = () => stores.filter((s) => !brand || s.b === brand - 1);
const total = (rows, k) => rows.reduce((a, s) => a + s[k], 0);
const brandTabs = () => tab(["전체", "마라랑", "파슐랭"], brand, "brand");
const team = () => groups[department];
function activity(list, i) {
  for (const j of running()) {
    if (!j.day) {
      if (j.logs.at(-1)[1] === list[i].name) return "업무 중";
      continue;
    }
    const n = scriptFor(j).crew.indexOf(list[i]);
    if (n < 0) continue;
    const phase = phaseAt(j.elapsed);
    if ((phase === 2 && n === 2) || (phase === 5 && n !== 2)) return "업무 중";
    return [
      "출근 중",
      "업무 중",
      "자리 협의",
      "점심시간",
      "회의 중",
      "보고 중",
      "퇴근 중",
    ][phase];
  }
  return "대기 중";
}
function detail(t, i) {
  if (page === 0) focusTeam = null;
  floor = floors.findIndex((f) => f.includes(t));
  department = t;
  agent = i;
  go(7);
}
function likeness(p) {
  // Keep the same face on the home screen, the floor plan and in chat.
  const styles = [
    [0, 1],
    [0, 1],
    [2, 4],
    [1, 0, 3],
    [2, 4],
    [0, 1],
    [3, 0, 1],
    [3, 0],
    [4, 1],
    [0, 2],
    [0, 1],
  ];
  return styles[p.t][groups[p.t].indexOf(p)];
}
const zones = [
  ["briefcase-business", "#6344a0", "#ede4ff"],
  ["soup", "#ac4234", "#ffe5dd"],
  ["utensils", "#905417", "#ffefc7"],
  ["store", "#186d59", "#d8f2e8"],
  ["package", "#355fa5", "#dceaff"],
  ["chef-hat", "#9b5625", "#ffe9d2"],
  ["megaphone", "#943d73", "#ffe0ee"],
  ["map-pin", "#716026", "#fff1ca"],
  ["chart-no-axes-combined", "#305a96", "#dfecff"],
  ["calculator", "#6c4696", "#ede0ff"],
  ["headset", "#7445a1", "#f0e5ff"],
];
function showFloor(index) {
  floor = index;
  focusTeam = null;
  go(1);
}
function zoomTeam(t) {
  focusTeam = focusTeam === t ? null : t;
  go(1);
}
// Office-only simulation. A real task handoff takes precedence over a break.
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
let autoBreak = !reduceMotion.matches,
  requestedBreak = false,
  nextBreak = performance.now() + 4500,
  turn = 0;
let trip = null,
  frame = 0;
function pantry() {
  return `<div class="pantry">
 <div class="coffee"><svg width="77" height="74" viewBox="0 0 100 100" aria-hidden="true">
 <rect x="7" y="57" width="86" height="37" rx="4" fill="#d6986a"/><rect x="11" y="63" width="37" height="27" rx="2" fill="#ffdfad"/><rect x="52" y="63" width="37" height="27" rx="2" fill="#ffdfad"/>
 <path stroke="#c58d62" stroke-width="4" stroke-linecap="round" d="M25 70h9m32 0h9"/>
 <rect x="3" y="52" width="94" height="8" rx="3" fill="#ae7557"/>
 <rect x="12" y="7" width="47" height="45" rx="5" fill="#655675"/><rect x="17" y="11" width="37" height="11" rx="4" fill="#b7adce"/>
 <circle cx="26" cy="16" r="3" fill="#74ffc8"/><circle cx="36" cy="16" r="3" fill="#fff"/>
 <rect x="18" y="25" width="35" height="22" rx="2" fill="#352d4e"/><path d="M33 25v12" stroke="#e9aa70" stroke-width="3"/>
 <circle cx="43" cy="39" r="4" fill="none" stroke="#fff" stroke-width="3"/><rect x="25" y="33" width="16" height="14" rx="4" fill="#fff"/>
 <path fill="#3c9b64" d="M78 39Q54 20 68 22L77 30Q82 6 86 18L82 30Q102 16 91 32Z"/><rect x="68" y="36" width="21" height="16" rx="4" fill="white"/>
 </svg><b>탕비실</b></div>
 <div class="sofa"></div>
 <div class="breakActions"><button onclick="breakAction()" class="breakNow">휴식 시연</button><button onclick="toggleBreak()" aria-pressed="${autoBreak}" class="autoBreak">자동 휴식 ${autoBreak ? "켬" : "끔"}</button></div></div>`;
}
function toggleBreak() {
  autoBreak = !autoBreak;
  requestedBreak = autoBreak;
  nextBreak = performance.now() + 1800;
  $(".autoBreak").textContent = "자동 휴식 " + (autoBreak ? "켬" : "끔");
  $(".autoBreak").setAttribute("aria-pressed", autoBreak);
}
function breakAction() {
  if (!trip) startBreak();
  else returnFromBreak();
}
function startBreak() {
  requestedBreak = false;
  const available = [...document.querySelectorAll(".room .seat:not(.awake)")];
  if (!available.length) {
    $(".breakNow").textContent = "전원 업무 중";
    return;
  }
  const seat = available[turn++ % available.length];
  trip = {
    name: seat.dataset.name,
    progress: 0,
    returning: false,
    previous: performance.now(),
  };
  mountTrip();
}
function returnFromBreak() {
  if (!trip) return;
  trip.returning = true;
  if ($(".breakNow")) $(".breakNow").textContent = "복귀 중";
}
function endBreak() {
  cancelAnimationFrame(frame);
  $(".walker")?.remove();
  const seat = $(".seat.away");
  if (seat) {
    seat.classList.remove("away");
    seat.setAttribute("aria-label", seat.dataset.originalLabel);
    seat.querySelector(".status").textContent = seat.dataset.originalLabel
      .split(" · ")
      .at(-1);
  }
  if ($(".breakNow")) $(".breakNow").textContent = "휴식 시연";
  trip = null;
  nextBreak = performance.now() + 8000;
}
function mountTrip() {
  cancelAnimationFrame(frame);
  if (!trip) return;
  const plan = $(".plan"),
    seat = $('.seat[data-name="' + trip.name + '"]');
  if (!seat) return endBreak();
  if (seat.classList.contains("awake")) returnFromBreak();
  const style = +seat.dataset.style;
  if (!seat.classList.contains("away"))
    seat.dataset.originalLabel = seat.getAttribute("aria-label");
  seat.classList.add("away");
  seat.querySelector(".status").textContent = "자리 비움";
  plan.insertAdjacentHTML(
    "beforeend",
    `<div class="walker" aria-hidden="true">
 <span class="status"></span>
 <svg viewBox="-40 -42 80 110">
 <ellipse cy="60" rx="27" ry="6" fill="#39233628"/>
 <g class="body"><g fill="#4b4161"><rect class="foot" x="-16" y="42" width="13" height="18" rx="6"/><rect class="foot other" x="3" y="42" width="13" height="18" rx="6"/></g>
 <path d="M-22 48Q-22 9 0 12Q22 9 22 48Z" fill="${colors[style]}" stroke="#523850" stroke-width="2"/>
 ${portrait(style)}
 <g fill="#ffdbb9" stroke="#694256"><circle cx="-20" cy="40" r="6"/><circle cx="20" cy="40" r="6"/></g>
 <g class="cup"><path d="M8 34h20l-3 16H11z" fill="#fff" stroke="#705149" stroke-width="2"/><ellipse cx="18" cy="34" rx="10" ry="3" fill="#965736"/></g></g></svg>
 <b>${trip.name}</b></div>`,
  );
  const actor = $(".walker");
  const origin = plan.getBoundingClientRect(),
    desk = seat.querySelector("svg").getBoundingClientRect();
  const sofa = $(".sofa").getBoundingClientRect(),
    room = seat.closest(".room").getBoundingClientRect();
  const start = [
    desk.left + desk.width / 2 - origin.left,
    desk.top + desk.height * 0.3 - origin.top,
  ];
  const end = [
    sofa.left + sofa.width / 2 - origin.left,
    sofa.top - origin.top - 2,
  ];
  const aisle =
    room.width < origin.width * 0.8
      ? origin.width / 2
      : start[0] + (start[0] > origin.width / 2 ? -1 : 1) * desk.width * 0.64;
  const points = [start, [aisle, start[1]], [aisle, end[1]], end];
  const legs = points
    .slice(1)
    .map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));
  const distance = legs.reduce((a, b) => a + b, 0);
  $(".breakNow").textContent = trip.returning ? "복귀 중" : "자리 복귀";
  trip.previous = performance.now();
  function move(now) {
    const dt = Math.max(0, Math.min(80, now - trip.previous));
    trip.previous = now;
    if (trip.until && now >= trip.until && !trip.returning) returnFromBreak();
    const step = reduceMotion.matches
      ? 1
      : dt / (seat.classList.contains("awake") ? 1000 : 2800);
    trip.progress = Math.min(
      1,
      trip.progress + (trip.returning ? -step : step),
    );
    if (trip.returning && trip.progress <= 0) return endBreak();
    const rest = trip.progress === 1;
    if (rest && !trip.until) trip.until = now + 7000;
    const message = rest
      ? "쉬는 시간"
      : trip.returning
        ? "복귀 중"
        : "탕비실 가는 중";
    if (actor.firstElementChild.textContent !== message) {
      actor.firstElementChild.textContent = message;
      seat.setAttribute("aria-label", trip.name + " · " + message);
      actor.classList.toggle("rest", rest);
      seat.querySelector(".status").textContent = rest
        ? "휴식 중"
        : "자리 비움";
    }
    let d = trip.progress * distance;
    // Follow the aisle with a constant walking speed, even on wider screens.
    for (let i = 0; i < legs.length; i++) {
      if (d > legs[i] && i < legs.length - 1) {
        d -= legs[i];
        continue;
      }
      const f = legs[i] ? Math.min(1, d / legs[i]) : 1;
      const [x, y] = points[i].map((v, k) => v + (points[i + 1][k] - v) * f);
      actor.style.left = x + "px";
      actor.style.top = y + "px";
      break;
    }
    frame = requestAnimationFrame(move);
  }
  frame = requestAnimationFrame(move);
}
setInterval(() => {
  if (
    !document.hidden &&
    autoBreak &&
    !trip &&
    $(".plan") &&
    (!ambientEnabled ||
      requestedBreak ||
      (ambientClock % 45 >= 38 && !running().some((j) => j.day))) &&
    performance.now() >= nextBreak
  )
    startBreak();
}, 500);
window.addEventListener("resize", () => {
  if (trip) {
    $(".walker")?.remove();
    mountTrip();
  }
});
// The floor runs on its own clock when there is no matching job.
// These short, local examples never add an item to the approval queue.
const chatter = [
  [
    "아침 보고에 빠진 내용이 있나요?",
    "결재 대기 건을 먼저 정리할게요.",
    "부서별로 마감 시간을 확인해 주세요.",
    "네, 오후에 다시 공유할게요.",
  ],
  [
    "신규 샵인샵 상황은 어때요?",
    "오픈 첫 주 주문을 살펴볼게요.",
    "점심과 저녁 주문을 나눠 봐요.",
    "다음 점검표에 넣어 둘게요.",
  ],
  [
    "홀 전용 메뉴는 어떻게 정할까요?",
    "본점 주문을 채널별로 나눠 볼게요.",
    "배달 포장비도 따로 계산해요.",
    "좋아요. 두 모델을 비교해 봐요.",
  ],
  [
    "어제 주문이 왜 줄었을까요?",
    "품절이 있었는지 먼저 볼게요.",
    "점주 상담 전에 휴무일도 확인해요.",
    "확인한 내용을 매장별로 남길게요.",
  ],
  [
    "발주가 늦어진 매장이 있어요.",
    "점주에게 남은 재고를 물어볼게요.",
    "지난 배송일도 같이 확인해 봐요.",
    "좋아요. 다음 발주일을 기록할게요.",
  ],
  [
    "새 메뉴의 소스 양은 어때요?",
    "조금 줄여서 한 번 더 만들어 볼게요.",
    "두 가지 시안의 원가도 비교해요.",
    "시식표에 원가 항목을 넣을게요.",
  ],
  [
    "여름 신메뉴 사진을 골라볼까요?",
    "매장용과 배달용을 나눠 볼게요.",
    "첫 화면은 대표 메뉴가 좋겠어요.",
    "시안 두 장을 준비할게요.",
  ],
  [
    "후보 상권을 같이 볼까요?",
    "배달 반경부터 확인할게요.",
    "기존 매장과 겹치는 곳을 표시해요.",
    "점심 수요도 살펴볼게요.",
  ],
  [
    "어제 매출을 같이 검토할까요?",
    "먼저 전주 같은 요일과 비교해요.",
    "휴무 매장은 따로 표시해 주세요.",
    "네, 브랜드별로 다시 정리할게요.",
  ],
  [
    "이번 달 정산 자료가 왔나요?",
    "메일이 오면 거래 내역과 맞춰 볼게요.",
    "반품된 수량도 따로 확인해요.",
    "차이가 나면 기록해 둘게요.",
  ],
  [
    "리뷰에 포장 얘기가 많아요.",
    "같은 메뉴인지 확인해 볼게요.",
    "용기와 밀봉 방식도 점검해 봐요.",
    "개선 요청에 추가할게요.",
  ],
];
let floorFrame = 0,
  ambientClock = 0,
  lastFloor = "",
  ambientEnabled = !reduceMotion.matches;
function liveBar() {
  return `<div class="liveBar"><b class="livePhase">사무실 일상</b>${btn(ambientEnabled ? "자동 재생 중" : "자동 재생 꺼짐", "toggleLive()", "liveToggle")}</div>`;
}
function toggleLive() {
  ambientEnabled = !ambientEnabled;
  draw();
}
function floorStory(ids, cycle) {
  const depts = ids.map((t) => groups[t]);
  const lead = depts.length > 1 && cycle % 2 ? 1 : 0;
  const a = depts[lead][Math.floor(cycle / 2) % depts[lead].length];
  const b =
    depts.length === 1
      ? depts[0][(groups[a.t].indexOf(a) + 1) % depts[0].length]
      : depts[1 - lead][Math.floor(cycle / 2) % depts[1 - lead].length];
  const c =
    depts[2]?.[cycle % depts[2].length] ||
    depts[0].find((p) => p !== a && p !== b);
  const crew = c ? [a, b, c] : [a, b];
  const [ask, response, idea, result] = chatter[a.t];
  return {
    crew,
    lines: [
      [0, a.name, ask],
      [4, b.name, response],
      [8, a.name, "회의실에서 같이 살펴봐요."],
      [15, (c || b).name, "다들 모였으니 시작할게요."],
      [19, a.name, idea],
      [23, b.name, "제가 자료를 정리할게요."],
      [27, (c || a).name, "다음 회의 때 공유해 주세요."],
      [31, b.name, result],
    ],
  };
}
function floorLayer() {
  return `<div class="floorLive">
 <div class="huddle"><div class="liveBoard">팀 회의</div>
 <div class="liveTable"><i></i><i></i><span>SC F&amp;B</span></div></div>
 <div class="speech" role="status" hidden></div></div>`;
}
function mountFloor() {
  cancelAnimationFrame(floorFrame);
  const plan = $(".plan");
  if (!plan || !ambientEnabled) return;
  const ids = [...plan.querySelectorAll(".room")].map((el) =>
    teams.indexOf(el.getAttribute("aria-label")),
  );
  const signature = ids.join(",");
  if (signature !== lastFloor) {
    ambientClock = 0;
    lastFloor = signature;
  }
  const layer = plan.querySelector(".floorLive"),
    speech = layer.querySelector(".speech"),
    huddle = layer.querySelector(".huddle");
  const seats = new Map(
    [...plan.querySelectorAll(".seat")].map((s) => [s.dataset.name, s]),
  );
  let actors = [],
    lastStory,
    prev = performance.now(),
    lastRender = -1,
    cycle = -1,
    example;
  function reset() {
    for (const { seat, el } of actors) {
      el.remove();
      if (seat) {
        seat.classList.remove("visiting", "talking");
        if (!seat.classList.contains("away"))
          seat.querySelector(".status").textContent = seat.dataset.state;
      }
    }
    actors = [];
    speech.hidden = true;
    huddle.classList.remove("open");
  }
  function createActors(story) {
    reset();
    actors = story.crew.map((p) => {
      const seat = seats.get(p.name);
      if (seat) seat.dataset.state = seat.querySelector(".status").textContent;
      const el = document.createElement("button");
      el.className = "colleague";
      el.setAttribute("aria-label", teams[p.t] + " · " + p.name + " 대화");
      el.onclick = () => detail(p.t, groups[p.t].indexOf(p));
      el.innerHTML = `<svg viewBox="-40 -63 80 128" aria-hidden="true">${dayPerson(p, 0)}</svg><b style="background:${zones[p.t][1]}">${p.name}</b>`;
      layer.append(el);
      return { el, seat, p };
    });
  }
  function render(now) {
    floorFrame = requestAnimationFrame(render);
    if (document.hidden) {
      prev = now;
      return;
    }
    if (now - lastRender < 32) return;
    const dt = Math.min(0.15, (now - prev) / 1000);
    prev = now;
    lastRender = now;
    const live = running().find(
      (j) => j.day && scriptFor(j).crew.some((p) => seats.has(p.name)),
    );
    if (!live && !trip) ambientClock += dt;
    const round = Math.floor(ambientClock / 45);
    if (round !== cycle) {
      cycle = round;
      example = floorStory(ids, cycle);
    }
    const story = live ? scriptFor(live) : example;
    const t = live ? live.elapsed : ambientClock % 45;
    const meeting = live ? t >= 44 && t < 70 : t >= 12 && t < 38;
    const visiting = live ? t >= 13 && t < 35 : t < 12;
    const visitor = live && t >= 24 ? 1 : 0;
    const visitTime = live ? t - (visitor ? 24 : 13) : t;
    const meetingTime = live ? t - 44 : t - 12;
    const title = trip
      ? "휴식 시간"
      : meeting
        ? "회의 중"
        : visiting
          ? "자리에서 협의 중"
          : live
            ? schedule[phaseAt(t)][2]
            : "개인 업무";
    const phase = $(".livePhase");
    if (phase && phase.textContent !== title) phase.textContent = title;
    if (trip || (!meeting && !visiting && !live)) {
      if (actors.length) reset();
      return;
    }
    if (lastStory !== story || !actors.length) {
      createActors(story);
      lastStory = story;
    }
    const origin = plan.getBoundingClientRect(),
      width = origin.width;
    const center = width / 2;
    huddle.classList.toggle(
      "open",
      meeting && meetingTime > 0.6 && meetingTime < 25,
    );
    const table = huddle.getBoundingClientRect();
    const seatsAtTable =
      actors.length === 2
        ? [
            [0.18, 0.68],
            [0.82, 0.68],
          ]
        : [
            [0.18, 0.7],
            [0.82, 0.7],
            [0.5, 0.43],
          ];
    const places = actors.map(({ seat }, i) => {
      if (!seat)
        return [
          i === 0 ? width * 0.23 : width * 0.77,
          table.top - origin.top + 125,
        ];
      const rect = seat.querySelector("svg").getBoundingClientRect();
      return [
        rect.left + rect.width / 2 - origin.left,
        rect.top + rect.height * 0.27 - origin.top,
      ];
    });
    const line = story.lines.findLast((l) => l[0] <= t);
    const duration = live ? 3.5 : 3.9;
    const talking = line && t - line[0] < duration;
    let speaker = null;
    actors.forEach(({ seat, p, el }, i) => {
      const home = places[i];
      const walking =
        meeting || (visiting && (i === visitor || (!seat && i < 2)));
      if (seat) {
        seat.classList.toggle("visiting", walking);
        const status = seat.querySelector(".status");
        const state = meeting
          ? "회의 중"
          : walking
            ? "이동 중"
            : seat.dataset.state;
        if (status.textContent !== state) status.textContent = state;
      }
      el.hidden = !walking;
      if (!walking && !seat) return;
      let x = home[0],
        y = home[1],
        moving = false;
      if (walking) {
        const dest = places[1 - visitor];
        const [rx, ry] = seatsAtTable[i];
        const target =
          !meeting && i !== visitor
            ? home
            : meeting
              ? [
                  table.left - origin.left + rx * table.width,
                  table.top - origin.top + ry * table.height,
                ]
              : [
                  Math.max(
                    35,
                    Math.min(
                      width - 35,
                      dest[0] +
                        (dest[0] > center ? -1 : 1) *
                          Math.min(75, width * 0.19),
                    ),
                  ),
                  dest[1] + 30,
                ];
        const path =
          target === home
            ? [home, home]
            : [home, [center, home[1]], [center, target[1]], target];
        const elapsed = meeting ? meetingTime : visitTime;
        const end = meeting ? 26 : live ? 11 : 12;
        const progress = Math.min(
          1,
          Math.max(
            0,
            Math.min(
              (elapsed - (meeting ? i * 0.16 : 0)) / 2.5,
              (end - elapsed) / 1.8,
            ),
          ),
        );
        [x, y, moving] = travel(progress, 0, 1, path);
        el.style.transform = `translate(${x}px,${y}px) translate(-50%,-40%)`;
        el.classList.toggle(
          "walking",
          target !== home && moving && !live?.paused,
        );
      }
      const speaking = talking && line[1] === p.name;
      seat?.classList.toggle("talking", !!speaking && !walking);
      if (speaking) speaker = { x, y, walking, seat, p };
    });
    speech.hidden = !speaker;
    if (!speaker) return;
    const msg = line.at(-1);
    if (speech.textContent !== msg) speech.textContent = msg;
    if (speech.dataset.speaker !== speaker.p.name)
      speech.dataset.speaker = speaker.p.name;
    speech.classList.toggle(
      "side",
      meeting && actors.length === 3 && speaker.p !== actors[2].p,
    );
    const w = speech.offsetWidth;
    const left = Math.max(4, Math.min(width - w - 4, speaker.x - w / 2));
    const head = speaker.walking
      ? actors.find((a) => a.p === speaker.p).el.offsetWidth * 0.64
      : speaker.seat.querySelector("svg").getBoundingClientRect().height * 0.28;
    speech.style.left = left + "px";
    speech.style.top = speaker.y - head - 10 + "px";
    speech.style.setProperty(
      "--tail",
      Math.max(14, Math.min(w - 14, speaker.x - left)) + "px",
    );
  }
  render(prev);
}

function plan(ids) {
  const rooms = ids.map((t, index) =>
    scene(t, ids.length === 1 || index === 2),
  );
  rooms.splice(Math.min(rooms.length, 2), 0, pantry());
  return '<div class="plan">' + rooms.join("") + floorLayer() + "</div>";
}
function scene(t, wide) {
  const list = groups[t];
  const [symbol, ink, tint] = zones[t];
  const wood = "#d39a72";
  const box = (x, y, w, h, fill, r = 0) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}"/>`;
  const plant = `<g transform="translate(46 110)">
 <path d="M0-12Q-39-26-30-49Q-4-48 0-12" fill="#5cb98a"/>
 <path d="M0-15Q-7-51 19-56Q31-42 0-15" fill="#38996f"/>
 <path d="M-1-16Q9-39 33-31Q29-14-1-16" fill="#75bf83"/>
 <path d="M-19-22H19L14 0H-14Z" fill="#fff9ef"/>
 <path d="M-18-19H18" stroke="#edc6a3" stroke-width="5"/></g>`;
  const width = wide ? 720 : 360,
    center = width / 2;
  const wall = `<svg class="wall" viewBox="0 0 ${width} 120" aria-hidden="true">
 ${box(0, 0, width, 120, tint)}
 <g transform="translate(${center - 91} 10)">
 ${box(-3, 4, 188, 96, "#59433118", 7)}
 ${box(0, 0, 182, 93, "white", 7)}
 ${box(6, 6, 170, 79, "#a9ddff", 3)}
 <path fill="#ffffffcd" d="M22 45a14 14 0 0 1 15-14 18 18 0 0 1 34 0 12 12 0 0 1 12 14Z"/>
 <path fill="#8fbddc" d="M6 85V69H32V58H59V74H97V60H130V70H144V47H176V85Z"/>
 <path stroke="#fff" stroke-width="5" d="M60 3V88M122 3V88M4 28H178"/>
 ${box(-5, 85, 192, 9, "#fff", 4)}</g>
 ${plant}
 <g transform="translate(${width - 46} 51)"><circle r="27" fill="#fff" stroke="${ink}" stroke-width="4"/><path d="M-10-8L0 0L12-11" stroke="${ink}" stroke-width="4" stroke-linecap="round" fill="none"/></g>
 ${box(0, 110, width, 10, "#fffdf7")}</svg>`;
  const desks = list
    .map((p, i) => {
      const style = likeness(p),
        state = activity(list, i),
        active = state !== "대기 중";
      return `<button class="seat ${active ? "awake" : ""}" data-name="${p.name}" data-style="${style}" onclick="detail(${t},${i})" aria-label="${teams[t]} · ${esc(p.name)} · ${state}">
      <span class="status">${state}</span><svg viewBox="0 0 168 164" aria-hidden="true">
        <ellipse cx="84" cy="145" rx="80" ry="13" fill="#71492f1d"/>
        ${box(46, 48, 76, 82, "#8c83a4", 20)}
        <g class="worker">${box(54, 66, 60, 53, colors[style], 21)}
        <g transform="translate(84 46) scale(1.24)"><g class="${active ? "typing" : ""}">${portrait(style)}</g></g></g>
        ${box(12, 116, 11, 32, wood, 3) + box(145, 116, 11, 32, wood, 3)}
        ${box(23, 118, 122, 17, "#e4b88e", 2)}
        ${box(2, 109, 164, 13, wood, 5)}
        <path d="M13 91H155L166 112H2Z" fill="#f8d0a2"/>
        ${box(3, 109, 162, 6, "#ffdeba", 3)}
        ${box(55, 104, 58, 5, "#71697e", 2)}
        ${box(76, 95, 16, 12, "#71697e")}
        ${box(42, 79, 84, 27, "#514960", 5)}
        ${box(43, 76, 82, 28, "#655d76", 5)}
        <path d="M84 96l-7-7q0-7 7-3q7-4 7 3Z" fill="#ffe3ed"/>
        <circle cx="149" cy="97" r="5" fill="none" stroke="#fff" stroke-width="4"/>
        ${box(132, 87, 16, 17, "#fff", 3) + box(18, 97, 17, 6, colors[style], 2) + box(19, 92, 17, 5, "#fff", 2)}
      </svg><span class="plate"><span>${teams[t]}</span><b>${esc(p.name)}</b></span></button>`;
    })
    .join("");
  const expandable = floors[floor].length > 1;
  const title =
    icon(symbol, 18) +
    "<b>" +
    teams[t] +
    "</b>" +
    (expandable ? icon(focusTeam === t ? "minimize-2" : "expand", 15) : "");
  return `<section class="room ${wide ? "wide" : ""}" style="--ink:${ink};--tint:${tint}" aria-label="${teams[t]}">
 ${expandable ? btn(title, "zoomTeam(" + t + ")", "sign") : '<div class="sign">' + title + "</div>"}
 ${wall}<div class="desks">${desks}</div></section>`;
}
function change(sales, prior) {
  const sign = sales > prior ? "+" : "";
  return `<span class="delta ${sales < prior ? "down" : "up"}">${sign}${rate(sales, prior)}</span>`;
}
function briefing() {
  const rows = filtered(),
    sales = total(rows, "sales"),
    prior = total(rows, "last");
  const alertLink = (key, title, test, symbol) =>
    btn(
      icon(symbol, 18) +
        title +
        "<b>" +
        rows.filter(test).length +
        "곳</b>" +
        icon("chevron-right", 15),
      "issue=" + key + ";go(2)",
      "issue",
    );
  return `<div class="row briefingTitle"><h2>가맹점 브리핑</h2>${btn("전체 매장 " + icon("chevron-right", 15), "brand=0;issue=0;go(2)", "link")}</div>
 ${brandTabs()}
 <section class="brief">
 <div class="row"><b>전일 매출</b><small>집계 ${rows.length}곳</small></div>
 <div class="headline"><strong>${cash(sales)}</strong>${change(sales, prior)}</div>
 <p>전주 같은 요일 ${cash(prior)} 대비 ${sales > prior ? "+" : ""}${cash(sales - prior)}</p>
 <div class="facts"><div>매장당 평균<b>${cash(+(sales / rows.length).toFixed(1))}</b></div>
 <div>매출 상승<b>${rows.filter((s) => s.sales > s.last).length}곳</b></div>
 <div>보합<b>${rows.filter((s) => s.sales === s.last).length}곳</b></div>
 <div>매출 하락<b>${rows.filter((s) => s.sales < s.last).length}곳</b></div></div>
 ${
   brand
     ? ""
     : brands
         .map((name, i) => {
           const list = rows.filter((s) => s.b === i);
           return btn(
             `<span>${name} <small>${list.length}곳</small></span><b>${cash(total(list, "sales"))}</b>${change(total(list, "sales"), total(list, "last"))}${icon("chevron-right", 14)}`,
             "brand=" + (i + 1) + ";issue=0;go(2)",
             "brandRow",
           );
         })
         .join("")
 }
 </section>
 <section class="brief attention">
 ${btn("확인 필요 <b>" + rows.filter(alertStore).length + "곳</b>" + icon("chevron-right", 16), "issue=1;go(2)", "issue all")}
 ${alertLink(2, "매출 20% 초과 하락", declined, "trending-down")}
 ${alertLink(3, "8일 이상 미발주", overdue, "package")}
 <p>전주 같은 요일 기준 · 중복 매장은 한 번만 집계</p></section>`;
}
// Each scene has a start time in the compressed workday and a wall-clock label.
const schedule = [
  [0, "08:50", "출근"],
  [6, "09:00", "업무 시작"],
  [13, "10:30", "자리 방문"],
  [35, "12:00", "점심"],
  [44, "14:00", "회의실"],
  [70, "16:30", "대표 보고"],
  [82, "18:00", "퇴근"],
];
const closing = 89;
const phaseAt = (t) => schedule.findLastIndex(([start]) => t >= start);
const scripts = new WeakMap();
function scriptFor(j) {
  if (scripts.has(j)) return scripts.get(j);
  const r = route(j);
  // The settlement team consults the executive office before the accountant joins.
  const cast = j.k === 3 ? [r[0], r[2], r[1]] : r;
  const crew = cast.map(([name]) => groups.flat().find((p) => p.name === name));
  const [a, b, c] = crew.map((p) => p.name);
  const [question, answer, request, reply, decision, follow] = [
    [
      "최근에 휴무가 있었나요? 재고를 먼저 확인해 주세요.",
      "점주에게 현재 재고와 마지막 영업일을 물어볼게요.",
      "재고가 충분하면 발주를 권하지 않아도 될까요?",
      "네. 점주가 알려준 소진 예정일을 기준으로 다시 확인해요.",
      "재고부터 확인하고 다음 발주 예정일을 기록합시다.",
      "다음 점검일은 가맹관리팀에서 관리하겠습니다.",
    ],
    [
      "주문이 줄어든 시간대를 알 수 있을까요?",
      "시간대별 주문 자료가 더 필요해요. 품절 시간도 같이 보겠습니다.",
      "광고비부터 늘리는 건 어떨까요?",
      "품절이 원인이면 광고비만 늘 수 있어요. 먼저 운영 기록을 봐야 해요.",
      "운영 기록 확인 후 메뉴 사진과 설명을 바꿔 일주일간 전환율을 비교합시다.",
      "마케팅팀이 교체 전후 주문 전환율을 비교하겠습니다.",
    ],
    [
      "홀 매장과 배달 매장은 어떤 비용부터 비교할까요?",
      "홀은 임차료와 회전율, 배달은 수수료와 포장비가 중요해요.",
      "본점 매출을 그대로 기준으로 삼아도 될까요?",
      "홀 주문과 배달 주문을 나눠야 비교할 수 있습니다.",
      "두 모델의 손익분기점을 따로 계산한 뒤 샵인샵과 비교합시다.",
      "파슐랭팀에서 채널별 매출과 비용 항목을 정리할게요.",
    ],
    [
      "면제 점포를 빼기 전에 청구액을 확정해도 될까요?",
      "아니요. 적용 시작일과 면제 기간을 먼저 확인해 주세요.",
      "물류 마진도 이번 정산에 합칠까요?",
      "월말 정산 메일이 필요합니다. 지금은 로열티만 가정해 계산하죠.",
      "로열티는 계약과 대조하고 물류 마진은 정산서 확인 전까지 미산정으로 둡니다.",
      "재무정산팀이 미확인 계약을 별도 목록으로 정리할게요.",
    ],
  ][j.k];
  const evidence = [
    [
      "발주 공백 " + stores[j.id].days + "일",
      "점검 기준 8일 · 재고와 휴무 확인",
    ],
    [
      "전일 매출 " + cash(stores[j.id].sales),
      "전주 같은 요일 " +
        cash(stores[j.id].last) +
        " 대비 " +
        rate(stores[j.id].sales, stores[j.id].last),
    ],
    ["2027년 출점 검토", "홀 매장 · 배달 전용 · 샵인샵"],
    ["월 " + cash(j.fees * 20) + " 예상", j.fees + "곳 × 20만원 · 부가세 포함"],
  ][j.k];
  const report = j.k === 3 ? cast[2][1] + " " + decision : decision;
  const lines = [
    [2, b, a, "좋은 아침이에요! 오늘 안건은 " + j.title + "입니다."],
    [7, a, b, cast[0][1]],
    [10, b, a, "관련 자료를 정리할게요. 잠시 제 자리에서 같이 보시죠."],
    [16, a, b, question],
    [19, b, a, answer],
    [27, b, a, request],
    [30, a, b, reply],
    [38, c, "참석자", "점심 드시고 오후 두 시 회의실에서 모여요."],
    [
      48,
      c,
      "참석자",
      j.title + " 회의를 시작할게요. 지금 확인된 사실부터 공유해 주세요.",
    ],
    [51, a, "참석자", cast[0][1]],
    [54, b, a, cast[1][1]],
    [57, c, b, cast[2][1]],
    [60, b, c, "그럼 각자 맡은 후속 조치도 정해 두죠."],
    [63, c, "참석자", decision],
    [66, j.k === 0 ? b : c, "참석자", follow],
    [74, c, "대표", report],
    [78, "대표", c, "보고서 접수했습니다. 결재함에서 검토하겠습니다."],
    [83, a, "참석자", "업무 기록을 남겼습니다. 오늘도 수고하셨어요!"],
  ];
  const script = { crew, lines, decision, report, evidence };
  scripts.set(j, script);
  return script;
}
const demoDay = {
  ...newJob(0, 4, "발주 주기를 확인해 주세요."),
  preview: true,
};
let viewing = demoDay,
  daySource = 0,
  playSpeed = 1,
  dayFrame = 0,
  lastPaint = 0,
  previousTick = performance.now();
function openDay(j, source, at) {
  playSpeed = 1;
  viewing = j;
  daySource = source;
  if (j.state !== "진행 중" || j.preview) {
    viewing = {
      ...j,
      original: j,
      preview: true,
      elapsed: at ?? 0,
      paused: false,
    };
  } else if (at !== undefined) {
    j.paused = false;
    seek(j, at);
    save();
  }
  go(9);
}
function dayLinks() {
  const j = running().find((x) => x.day);
  const target = j ? "running().find(x=>x.day)" : "demoDay";
  return `<div class="dayLinks">
 ${btn(icon("play-circle") + (j ? "진행 보기" : "하루 보기"), "openDay(" + target + ",page)")}
 ${btn(icon("messages-square") + " 자리 방문", "openDay(" + target + ",page,13)")}
 ${btn(icon("users") + " 회의 보기", "openDay(" + target + ",page,44)")}</div>`;
}
function seek(j, time) {
  j.elapsed = Math.min(closing, Math.max(0, time));
  if (j.preview) return;
  const { lines } = scriptFor(j);
  j.delivered ??= 0;
  while (j.delivered < lines.length && lines[j.delivered][0] <= j.elapsed) {
    const [t, a, b, msg] = lines[j.delivered++];
    const [, clock, place] = schedule[phaseAt(t)];
    j.logs.push([a, b, msg, clock + " · " + place]);
  }
  if (j.elapsed >= closing) {
    j.state = "결재 대기";
    j.paused = false;
  }
}
function jump(t) {
  if (viewing.state !== "진행 중" && !viewing.preview)
    viewing = { ...viewing, original: viewing, preview: true };
  viewing.paused = false;
  seek(viewing, t);
  if (!viewing.preview) save();
  draw();
}
function togglePlayback() {
  if (viewing.elapsed >= closing) return jump(0);
  viewing.paused = !viewing.paused;
  if (!viewing.preview) save();
  draw();
}
function leaveDay() {
  if (daySource === 6) selected = db.jobs.indexOf(viewing.original || viewing);
  go(daySource === 6 && selected < 0 ? 3 : daySource);
}
function dayDesk(person, i) {
  return `<g transform="translate(${130 + i * 230},0)">
 <rect x="-103" y="12" width="206" height="64" rx="12" fill="${zones[person.t][2]}"/>
 <rect x="-96" y="18" width="192" height="52" rx="9" fill="${zones[person.t][1]}"/>
 <text y="53" fill="white" font-size="26">${teams[person.t]}</text>
 <rect x="-49" y="128" width="98" height="67" rx="18" fill="#ac93a2"/>
 <rect x="-80" y="181" width="160" height="43" rx="7" fill="#bf845a"/>
 <path d="M-80 183l12-24H68l12 24Z" fill="#ffdcab"/>
 <rect x="-47" y="137" width="94" height="45" rx="7" fill="#483c5f"/>
 <rect class="display" x="-40" y="144" width="80" height="29" rx="3" fill="#b0ceef"/>
 <path class="code" d="M-31 153h40M-31 164h60" stroke="white" stroke-width="5" stroke-linecap="round"/>
 <rect x="52" y="153" width="15" height="20" rx="4" fill="#fff"/>
 <text y="213" font-size="24" fill="#fff">${person.name}</text></g>`;
}
function dayPerson(p, i) {
  const style = likeness(p);
  return `<g class="person" data-person="${i}">
 <ellipse cy="53" rx="39" ry="10" fill="#56395225"/>
 <g class="body">
 <g fill="#494060"><rect class="foot" x="-16" y="37" width="12" height="21" rx="6"/><rect class="foot other" x="4" y="37" width="12" height="21" rx="6"/></g>
 <rect x="-23" y="8" width="46" height="36" rx="15" fill="${colors[style]}" stroke="#533c4e" stroke-width="2"/>
 <g transform="translate(0 -11) scale(1.18)">${portrait(style)}</g>
 <g class="laptop"><rect x="-41" y="12" width="82" height="35" rx="5" fill="#504560"/><path d="M-39 44h78" stroke="#837997" stroke-width="5"/><circle cy="29" r="5" fill="#f2d3fc"/></g>
 <g class="hands" fill="#ffddc3" stroke="#624459"><circle cx="-20" cy="32" r="7"/><circle cx="20" cy="32" r="7"/></g>
 </g>
 <g class="employeeName"><rect x="-47" y="61" width="94" height="32" rx="13" fill="${zones[p.t][1]}"/><text y="85" font-size="22" fill="white">${p.name}</text></g>
 <g class="voice"><path d="M-10-62H10L0-51Z" fill="#7347e1"/><rect x="-34" y="-92" width="68" height="31" rx="15" fill="#7347e1"/><circle cx="-14" cy="-76" r="4"/><circle cy="-76" r="4"/><circle cx="14" cy="-76" r="4"/></g></g>`;
}
function dayScene(crew, evidence) {
  return `<svg class="workplace" viewBox="0 0 720 600" role="img" aria-label="부서별 자리와 공용 공간에서 진행되는 하루">
 <defs><pattern id="boards" width="180" height="90" patternUnits="userSpaceOnUse"><rect width="180" height="90" fill="#fff0d9"/><path d="M0 0H180M0 45H180M45 0V45M133 45V90" fill="none" stroke="#eed6b7" stroke-width="2"/></pattern></defs>
 <rect width="720" height="600" fill="url(#boards)"/>
 <rect width="720" height="91" fill="#e5ddf5"/><path d="M0 87H720" stroke="white" stroke-width="9"/>
 <rect x="18" y="306" width="684" height="276" rx="28" fill="#e7e2fa" class="rug"/>
 <rect x="30" y="318" width="660" height="252" rx="22" stroke="#fff" stroke-width="3" fill="none"/>
 <g class="desktops">${crew.map(dayDesk).join("")}</g>
 <g class="board"><rect x="133" y="384" width="454" height="157" rx="18" fill="#bfb2de"/><rect x="133" y="376" width="454" height="157" rx="18" fill="#fffcf8"/>
 <circle cx="155" cy="398" r="6" fill="#f6b29f"/><circle cx="565" cy="398" r="6" fill="#f6b29f"/>
 <text x="360" y="417" font-size="22" fill="#856aa8">공유 자료 · 예시</text>
 <text x="360" y="465" font-size="33" fill="#413756">${evidence[0]}</text>
 <text x="360" y="505" font-size="23" fill="#736087">${evidence[1]}</text>
 </g><g class="entry"><rect x="287" y="415" width="146" height="168" rx="9" fill="#a598bf"/><rect x="296" y="425" width="128" height="151" fill="#675886"/><path d="M360 425V576" stroke="#473c62" stroke-width="3"/><path d="M340 449L349 440L358 449M366 440L375 449L384 440" stroke="#f7edc9" fill="none" stroke-width="4"/>
 <text x="360" y="546" fill="#fff" font-size="25">출입구</text></g>
 <g class="table">
 <rect x="196" y="402" width="328" height="104" rx="42" fill="#b78666"/>
 <rect x="196" y="387" width="328" height="104" rx="42" fill="#ffe2b8" stroke="#e5bb8f" stroke-width="4"/>
 <text class="place" x="360" y="449" font-size="27" fill="#86563c"></text>
 ${[250, 470].map((x) => `<g transform="translate(${x} 440)"><rect class="paper" x="-22" y="-29" width="44" height="58" rx="3" fill="#fff"/><path class="paper" d="M-13-13H12M-13-2H13M-13 10H3" stroke="#9d99b5" stroke-width="4"/><g class="food"><circle r="35" fill="#fff"/><circle r="24" fill="#eb965d"/><path d="M-12-9L14 6M-9 4L7 12" stroke="#ffe5a2" stroke-width="6"/><circle cx="12" cy="-9" r="6" fill="#6ab37a"/></g></g>`).join("")}
 </g>
 <g class="chief" transform="translate(360 333)">${portrait(3)}<text y="50" font-size="22" fill="#3c3053">대표</text></g>
 ${[62, 658].map((x) => `<g transform="translate(${x} 520)"><path d="M-21 0H21L17 37H-17Z" fill="#fff9ed"/><path d="M0 5Q-60-47-31-42Q-4-38 0 5M0 5Q40-60 43-31Q36-6 0 5" fill="#66af77"/><ellipse cy="-29" rx="13" ry="35" fill="#399274"/></g>`).join("")}
 ${crew.map(dayPerson).join("")}</svg>`;
}
function travel(t, start, duration, points) {
  const lengths = points
    .slice(1)
    .map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));
  const f = Math.max(0, Math.min(1, (t - start) / duration));
  let dist =
    lengths.reduce((s, n) => s + n, 0) *
    (reduceMotion.matches ? Math.round(f) : f);
  for (let i = 0; i < lengths.length; i++) {
    if (dist > lengths[i] && i < lengths.length - 1) {
      dist -= lengths[i];
      continue;
    }
    const k = lengths[i] ? dist / lengths[i] : 1;
    return [
      ...points[i].map((v, n) => v + (points[i + 1][n] - v) * k),
      f > 0 && f < 1 && !reduceMotion.matches,
    ];
  }
}
function positionAt(i, t) {
  const home = [130 + i * 230, 129],
    aisle = [i === 2 ? 487 : home[0] + 101, 129],
    cross = [aisle[0], 267];
  const entry = [[360, 535], [360, 267], cross, aisle, home];
  const visit =
    i === 0
      ? [home, aisle, cross, [357, 277]]
      : [home, [259, 129], [259, 267], [130, 277]];
  const table = [
    [133, 419],
    [360, 311],
    [587, 419],
  ][i];
  const gather = [home, aisle, cross, [table[0], 267], table];
  if (t < 6) return travel(t, i * 0.65, 4, entry);
  if (t < 35 && t >= 13 && ((i === 0 && t < 24) || (i === 1 && t >= 24))) {
    const start = i === 0 ? 13 : 24;
    return t < start + 9
      ? travel(t, start, 2.6, visit)
      : travel(t, start + 9, 2, visit.reverse());
  }
  if (t >= 35 && t < 70) {
    const start = t < 44 ? 35 : 44,
      end = t < 44 ? 44 : 70;
    return t < end - 2
      ? travel(t, start + i * 0.35, 2.7, gather)
      : travel(t, end - 2, 2, gather.reverse());
  }
  if (t >= 70 && t < 82 && i === 2) {
    return t < 80
      ? travel(t, 70, 3, gather)
      : travel(t, 80, 2, gather.reverse());
  }
  if (t >= 82) return travel(t, 82 + i * 1.25, 4, entry.reverse());
  return home;
}
function renderLine([time, a, b, m]) {
  const p = groups.flat().find((x) => x.name === a);
  return `<article>${p ? avatar(likeness(p)) : '<span class="boss">대표</span>'}<div><b>${a}</b> → ${b} <small>${p ? teams[p.t] : "대표실"}</small><p>${esc(m)}</p></div></article>`;
}
function timeline() {
  const j = viewing;
  const { crew, lines } = scriptFor(j);
  const i = phaseAt(j.elapsed);
  return `<div class="row">${btn("‹ 돌아가기", "leaveDay()", "link")}${label(j.preview ? "다시보기 · 예시" : "업무 시뮬레이션")}</div>
 <h1 class="agenda">${esc(j.title)}</h1>
 <div class="chapters">${schedule.map(([, clock, name], n) => btn(name, "jump(" + schedule[n][0] + ")", n === i ? "on" : "")).join("")}</div>
 <section class="cinema">
 <div class="row sceneTime"><b id="phase"></b><small id="motion"></small></div>
 ${dayScene(crew, scriptFor(j).evidence)}
 <div id="saying" aria-live="polite"></div>
 <div class="transport">${btn(icon("skip-back", 16), "jump(0)")}${btn(j.paused ? "재생" : "일시정지", "togglePlayback()", "playDay")}${btn(playSpeed + "배속", "playSpeed=playSpeed===1?2:1;draw()")}${btn("다음 장면 " + icon("skip-forward", 14), "jump(schedule[phaseAt(viewing.elapsed)+1]?.[0]??closing)", "forward")}</div>
 <progress max="${closing}" value="${j.elapsed}"></progress>
 </section>
 <div id="dayEnd"></div>
 <div class="row"><h2>대화 기록</h2><small>최근 대화부터 표시</small></div>
 <section class="dialogues"></section>`;
}
function showDecision() {
  if (viewing.preview) {
    go(3);
    return;
  }
  selected = db.jobs.indexOf(viewing);
  back = 4;
  go(6);
}
function mountDay() {
  cancelAnimationFrame(dayFrame);
  if (page !== 9) return;
  const j = viewing,
    { crew, lines } = scriptFor(j);
  const svg = $(".workplace"),
    actors = [...svg.querySelectorAll(".person")];
  const chips = [...document.querySelectorAll(".chapters button")];
  const elapsedBar = $(".cinema progress");
  const clock = $("#phase"),
    motion = $("#motion");
  const titles = [
    "출입구 → 각자 자리",
    "자료 확인 · 타이핑",
    "부서 간 협업",
    "구내식당",
    "안건 검토",
    "대표실",
    "컴퓨터 종료 · 퇴실",
  ];
  let previousTime = -1;
  const first = $(".transport button"),
    forward = $(".forward");
  first.setAttribute("aria-label", "처음부터");
  let prev = -1,
    prevLine = -2;
  function paint() {
    if (page !== 9) return;
    const t = j.elapsed,
      k = phaseAt(t),
      done = t >= closing;
    if (t === previousTime) {
      dayFrame = requestAnimationFrame(paint);
      return;
    }
    previousTime = t;
    const speaking = lines.findLastIndex(([when]) => when <= t);
    const live = lines[speaking];
    const who =
      live && phaseAt(live[0]) === k && !done && t - live[0] < 3.4
        ? live[1]
        : null;
    if (k !== prev || done) {
      svg.dataset.phase = k;
      svg.classList.toggle("frozen", j.paused);
      clock.textContent = done
        ? "하루 종료"
        : schedule[k][1] + " · " + schedule[k][2];
      svg.querySelector(".place").textContent = [
        "",
        "",
        "",
        "구내식당",
        "회의실",
        "대표실",
        "",
      ][k];
      chips.forEach((chip, n) => chip.classList.toggle("on", k === n));
      const active = chips[k],
        track = active.parentNode;
      track.scrollLeft =
        active.offsetLeft - (track.clientWidth - active.clientWidth) / 2;
      prev = k;
      prevLine = -2;
    }
    motion.textContent = done
      ? "퇴근 완료"
      : k === 2
        ? crew[t < 24 ? 0 : 1].name +
          " → " +
          crew[t < 24 ? 1 : 0].name +
          " 자리"
        : titles[k];
    if (speaking !== prevLine || done) {
      const history = lines.slice(0, speaking + 1).reverse();
      let section = -1;
      $(".dialogues").innerHTML =
        history
          .map((l) => {
            const row = phaseAt(l[0]),
              heading =
                row === section
                  ? ""
                  : "<h3>" +
                    schedule[row][1] +
                    " · " +
                    schedule[row][2] +
                    "</h3>";
            section = row;
            return heading + renderLine(l);
          })
          .join("") || "<p>첫 대화를 기다리고 있어요.</p>";
      $("#saying").innerHTML = who
        ? renderLine(live)
        : "<p>" +
          (done ? "하루 일과가 끝났습니다." : titles[k] + " 진행 중") +
          "</p>";
      prevLine = speaking;
    }
    actors.forEach((actor, i) => {
      const [x, y, moving] = positionAt(i, t);
      const seated = y === 129 && x === 130 + i * 230;
      actor.setAttribute("transform", `translate(${x} ${y})`);
      actor.classList.toggle("moving", !!moving && !j.paused);
      actor.classList.toggle("speaking", who === crew[i].name);
      actor.classList.toggle("seated", seated);
      actor
        .querySelector(".voice")
        .setAttribute(
          "transform",
          seated
            ? "translate(57 42)"
            : k === 2
              ? "translate(58 44)"
              : "translate(0 0)",
        );
      actor.classList.toggle("typing", seated && k === 1 && !j.paused);
      actor.style.visibility =
        t < i * 0.65 || t >= 86 + i * 1.25 ? "hidden" : "visible";
    });
    svg.querySelector(".chief").classList.toggle("speaking", who === "대표");
    elapsedBar.value = t;
    if (done) {
      $("#dayEnd").innerHTML = btn(
        j.preview ? "새 업무 지시" : "결재 검토",
        "showDecision()",
        "primary",
      );
      $(".playDay").textContent = "다시 재생";
      forward.disabled = true;
      nav();
      icons();
    } else if (!j.paused) dayFrame = requestAnimationFrame(paint);
  }
  paint();
}
function tickDays() {
  const now = performance.now();
  const dt = Math.min((now - previousTick) / 1000, 0.5);
  previousTick = now;
  const list = db.jobs.filter((j) => j.day && j.state === "진행 중");
  if (page === 9 && viewing.preview) list.push(viewing);
  let dirty = false,
    refresh = false;
  for (const j of list) {
    if (j.paused || j.elapsed >= closing) continue;
    const last = j.delivered,
      phase = phaseAt(j.elapsed);
    seek(j, j.elapsed + dt * (page === 9 && viewing === j ? playSpeed : 1));
    if (j.preview) continue;
    if (
      last !== j.delivered ||
      phase !== phaseAt(j.elapsed) ||
      j.elapsed === closing
    ) {
      dirty = true;
      refresh = true;
    }
  }
  if (now - lastPaint > 1500 && running().some((j) => j.day && !j.paused)) {
    dirty = true;
    lastPaint = now;
  }
  if (dirty) save();
  if (refresh && page !== 9) {
    if (
      [0, 1, 4].includes(page) ||
      (page === 6 && db.jobs[selected]?.day && !$("#note"))
    )
      draw();
    else {
      if (page === 3) $("#records").innerHTML = records(false);
      nav();
      icons();
    }
  }
}

function home() {
  return `<div class="row greeting"><h1>대표님, 안녕하세요!</h1>${btn("브리핑 " + icon("arrow-down", 14), "document.querySelector('.briefingTitle').scrollIntoView()", "link")}</div>
 <div class="row floorTitle"><h2>${5 - floor}층 · ${names[floor]}</h2>${btn("사무실 보기 " + icon("chevron-right", 14), "showFloor(" + floor + ")", "link")}</div>
 ${liveBar()}${plan(floors[floor].slice(0, 2))}
 ${dayLinks()}
 <div class="grid">${btn(icon("clipboard-check") + " 결재 대기 <b>" + pending() + "건</b>", "go(4)", "card")}${btn(icon("plus") + " 업무 지시", "go(3)", "primary")}</div>
 ${briefing()}
 <p>예시 데이터 · 실제 매출과 연결되지 않습니다.</p>`;
}
function royalties() {
  return (
    btn("‹ 가맹점", "go(2)") +
    `<h1>로열티 계산</h1>
 <section><b>파슐랭 월 로열티 계산 (예시)</b><p>부가세 포함 20만원 × 적용 매장 수</p>
 <select aria-label="적용 매장 수" onchange="db.fees=+this.value;save();draw()">${Array.from({ length: 8 }, (_, n) => '<option value="' + n + '" ' + (n === db.fees ? "selected" : "") + ">" + n + "곳 적용 가정</option>").join("")}</select>
 월 ${cash(db.fees * 20)} · 연 ${cash(db.fees * 240)}<p>실제 납부액 미확인 · 물류 마진 미산정</p></section>
 <p>에스씨에프앤비 주식회사 · 체험용 예시입니다. 이 브라우저에만 기록되며 실제 데이터와 연결되지 않습니다.</p>`
  );
}
function shops() {
  const list = filtered()
    .filter([() => true, alertStore, declined, overdue][issue])
    .sort(
      (a, b) =>
        alertStore(b) - alertStore(a) || a.sales / a.last - b.sales / b.last,
    );
  return `<div class="row"><h1>가맹점 관리</h1>${btn(icon("calculator", 16) + " 로열티 계산", "go(8)", "link")}</div>
 ${brandTabs()}
 <div class="filter"><select aria-label="점검 유형" onchange="issue=+this.value;draw()">${["전체 매장", "확인 필요", "매출 20% 초과 하락", "8일 이상 미발주"].map((n, i) => '<option value="' + i + '" ' + (issue === i ? "selected" : "") + ">" + n + "</option>").join("")}</select><b>${list.length}곳</b></div>
 ${list.map((s) => btn(`<div class="row"><b>${s.name}</b>${change(s.sales, s.last)}</div><p>전일 ${cash(s.sales)} · 최근 발주 ${s.days}일 전</p>${alertStore(s) ? label(reasons(s), true) : ""}`, "shop=" + s.i + ";go(5)", "card shop")).join("") || "<section>조건에 맞는 매장이 없습니다.</section>"}`;
}
function storeCard() {
  const s = stores[shop];
  return (
    btn("‹ 가맹점", "go(2)") +
    "<h1>" +
    s.name +
    "</h1>" +
    label(reasons(s) || "일반", alertStore(s)) +
    "<section>전일 매출 " +
    cash(s.sales) +
    "<p>전주 같은 요일 " +
    cash(s.last) +
    " · " +
    rate(s.sales, s.last) +
    "</p>최근 발주 " +
    s.days +
    "일 전<p>예시 경보 기준은 미발주 8일 이상 또는 전주 대비 매출 20% 초과 하락입니다.</p></section>" +
    btn("발주 점검 지시", "task=0;go(3)", "primary") +
    btn("매출 회복안 요청", "task=1;go(3)", "primary")
  );
}
function messages(logs) {
  return logs
    .map(
      ([a, b, m, place]) =>
        `${place ? "<p>" + esc(place) + "</p>" : ""}<small>${a} → ${b}</small><div class="bubble ${a === "대표" ? "mine" : ""}">${esc(m)}</div>`,
    )
    .join("");
}
function officeView() {
  const ids = focusTeam === null ? floors[floor] : [focusTeam];
  return `<div class="row officeTitle"><h1>가상 사무실</h1>${label("11개 부서 · 24명")}</div>
 <div class="floorTabs">${floors.map((_, i) => btn(5 - i + "층<small>" + ["경영지원", "전략", "브랜드", "운영", "상품개발"][i] + "</small>", "showFloor(" + i + ")", floor === i ? "on" : "")).join("")}</div>
 <div class="row floorTitle"><h2>${5 - floor}층 · ${names[floor]}</h2>${focusTeam !== null ? btn(icon("minimize-2", 15) + " 층 전체", "showFloor(" + floor + ")", "link") : "<small>" + ids.flatMap((t) => groups[t]).length + "명</small>"}</div>
 ${liveBar()}${plan(ids)}
 ${dayLinks()}
 <p>직원 명찰을 누르면 대화가 열립니다.</p>
 ${ids.map((t) => "<h2>" + teams[t] + "</h2>" + groups[t].map((p, i) => btn(avatar(likeness(p)) + "<div>" + p.name + "<p>" + roles[t] + "</p></div>" + icon("message-circle"), "detail(" + t + "," + i + ")", "card staff")).join("")).join("")}`;
}
function thread() {
  const p = team()[agent];
  return (
    btn("‹ 사무실", "go(1)") +
    "<h1>" +
    p.name +
    " · " +
    teams[p.t] +
    "</h1><section>" +
    avatar(likeness(p)) +
    "<p>" +
    roles[p.t] +
    " 담당 · 규칙 기반 데모</p>" +
    messages(db.chats[p.name] || []) +
    '<div class="tabs">' +
    btn("역할 소개", "replyDemo('역할이 뭐야?')") +
    btn("진행 상황", "replyDemo('진행 상황 알려줘')") +
    '</div><form onsubmit="replyDemo(this.msg.value);return false"><input required maxlength="300" placeholder="메시지를 입력하세요" name="msg"><button class="primary">전송</button></form></section>'
  );
}
function replyDemo(msg) {
  const { name, t } = team()[agent];
  if (!msg.trim()) return;
  const ans = /현황|상태|진행/.test(msg)
    ? "전체 진행 중 " +
      running().length +
      "건, 결재 대기 " +
      pending() +
      "건입니다."
    : "저는 " +
      teams[t] +
      " " +
      name +
      "입니다. " +
      roles[t] +
      " 업무를 맡고 있어요. 업무 탭에서 예시 지시를 시작할 수 있습니다.";
  (db.chats[name] ??= []).push(["대표", name, msg], [name, "대표", ans]);
  save();
  draw();
  window.scrollTo(0, document.body.scrollHeight);
}
function records(approval) {
  return db.jobs
    .map((j, i) =>
      approval && j.state === "진행 중"
        ? ""
        : btn(
            label(j.state) +
              "<h2>" +
              j.title +
              "</h2><p>" +
              esc(j.memo) +
              "</p>",
            "selected=" + i + ";back=" + page + ";go(6)",
            "card",
          ),
    )
    .join("");
}
function jobs() {
  return `<h1>업무 지시</h1><section><form onsubmit="startJob(this,event.submitter?.value);return false">업무 유형<select name="topic" onchange="task=+this.value;this.form.shop.hidden=task>1">${topics.map((t, i) => '<option value="' + i + '" ' + (i === task ? "selected" : "") + ">" + t + "</option>").join("")}</select><select name="shop" aria-label="매장" ${task > 1 ? "hidden" : ""}>${stores.map((s) => '<option value="' + s.i + '" ' + (s.i === shop ? "selected" : "") + ">" + s.name + "</option>").join("")}</select><textarea name="memo" placeholder="추가 지시 메모" maxlength="500" oninput="memoDraft=this.value">${esc(memoDraft)}</textarea><p>담당자 3명이 약 90초 동안 자리 방문, 회의, 보고를 진행합니다. 회의 소집을 누르면 바로 회의부터 볼 수 있습니다. 메모는 기록용이며 답변은 업무 유형별로 정해져 있습니다.</p><button class="primary">업무 시작</button><button class="callMeeting" value="meeting">회의 소집</button></form></section><h2>업무 기록</h2><div id="records">${records(false)}</div>`;
}
function approvals() {
  return (
    "<h1>결재함</h1><p>승인 결과는 이 기기에만 저장됩니다. 실제 발주·송금·외부 연락은 실행되지 않습니다.</p>" +
    records(true)
  );
}
function startJob(f, mode) {
  shop = +f.shop.value;
  task = +f.topic.value;
  const j = {
    ...newJob(task, shop, f.memo.value, db.fees),
    day: true,
    elapsed: 0,
    delivered: 0,
  };
  db.jobs.unshift(j);
  if (mode === "meeting") seek(j, 44);
  memoDraft = "";
  selected = 0;
  back = 3;
  save();
  openDay(j, 3);
}
function review() {
  const j = db.jobs[selected];
  return (
    btn("‹ " + (back === 3 ? "업무 기록" : "결재함"), "go(back)") +
    "<h1>" +
    j.title +
    "</h1>" +
    label(j.state) +
    (j.day
      ? btn(
          j.state === "진행 중" ? "협업 장면 보기" : "회의 다시보기",
          "openDay(db.jobs[selected],6," +
            (j.state === "진행 중" ? "undefined" : "44") +
            ")",
          "primary",
        )
      : "") +
    (j.day && j.state !== "진행 중"
      ? "<section><b>최종 보고</b><p>" +
        esc(scriptFor(j).report) +
        "</p></section>"
      : "") +
    "<section>" +
    messages(j.logs) +
    "</section>" +
    (j.state === "진행 중"
      ? btn("다음 단계 보기", "advance()", "primary")
      : j.state === "승인"
        ? "승인 기록 완료 · 외부 실행 없음"
        : '<textarea id="note" placeholder="검토 의견" maxlength="500"></textarea><div class="tabs">' +
          ["승인", "수정 요청", "보류"]
            .map((v) =>
              btn(v, "resolveJob('" + v + "')", v === "승인" ? "on" : ""),
            )
            .join("") +
          "</div>")
  );
}
function resolveJob(v) {
  const j = db.jobs[selected];
  j.logs.push(["대표", "한서윤", v + " " + $("#note").value]);
  if (v === "수정 요청") {
    if (j.day) Object.assign(j, { paused: false, elapsed: 0, delivered: 0 });
    j.step = 0;
    j.state = "진행 중";
  } else j.state = v;
  save();
  draw();
}
function advance() {
  const j = db.jobs[selected];
  if (j.day)
    seek(
      j,
      [13, 44, 70, closing].find((t) => t > j.elapsed),
    );
  else next(j);
  save();
  draw();
}
function go(p) {
  page = p;
  draw();
  window.scrollTo(0, 0);
}
function nav() {
  if (page === 10) return;
  $("nav").innerHTML = ["홈", "사무실", "가맹점", "업무", "결재함"]
    .map((n, i) =>
      btn(
        icon(
          ["house", "building-2", "store", "clipboard-list", "inbox"][i],
          21,
        ) +
          n +
          (i === 4 && pending() ? "<sup>" + pending() + "</sup>" : ""),
        "go(" + i + ")",
        (page === 5 || page === 8
          ? 2
          : page === 6
            ? back
            : page === 7
              ? 1
              : page) === i
          ? "active"
          : "",
      ),
    )
    .join("");
}
function draw() {
  $("main").innerHTML = [
    home,
    officeView,
    shops,
    jobs,
    approvals,
    storeCard,
    review,
    thread,
    royalties,
    timeline,
  ][page]();
  nav();
  icons();
  mountTrip();
  mountDay();
  mountFloor();
}
setInterval(() => {
  const jobs = running().filter((j) => !j.day);
  if (!jobs.length) return;
  jobs.forEach(next);
  save();
  if (
    [0, 1, 4].includes(page) ||
    (page === 6 && jobs.includes(db.jobs[selected]))
  )
    draw();
  else {
    if (page === 3) $("#records").innerHTML = records(false);
    nav();
    icons();
  }
}, 3000);
setInterval(tickDays, 100);
if (!document.querySelector('script[src="/brief.js"]')) draw();
