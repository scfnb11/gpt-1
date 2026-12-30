const $ = (id) => document.getElementById(id);
const money = (v) =>
  v == null ? "자료 없음" : v.toLocaleString("ko-KR") + "원";
const delta = (v, b) =>
  v == null || !b ? "비교 불가" : (((v - b) / b) * 100).toFixed(1) + "%";
function node(parent, tag, text, cls) {
  const el = document.createElement(tag);
  if (text != null) el.textContent = text;
  if (cls) el.className = cls;
  parent.append(el);
  return el;
}
function render({ day, stores, notes = [] }) {
  const view = $("view");
  view.replaceChildren();
  const top = node(view, "section");
  node(top, "b", day + "　·　리드데이타 순매출합계");
  const { total, week, zero, totals } = summary(stores);
  const issues = coverage(stores);
  const gaps = stores.filter((s) => s.values[7] === null);
  if (issues.length || notes.length) {
    node(
      top,
      "p",
      ["수집 범위 확인", ...issues, stores.length + "개점 수집", ...notes].join(
        " · ",
      ),
      "warn",
    );
  }
  const cards = node(top, "div", null, "cards");
  for (const [label, val] of [
    ["수집 매장 순매출", money(total)],
    ["전주 같은 요일 대비", delta(total, week)],
    ["매출 발생", stores.filter((s) => s.values[7] > 0).length + "개점"],
    ["0원 / 빈칸", zero + "곳 / " + gaps.length + "곳"],
  ]) {
    const c = node(cards, "div");
    node(c, "small", label);
    node(c, "strong", val);
  }
  const table = (parent, labels, rows) => {
    const t = node(parent, "table");
    for (const [i, row] of [labels, ...rows].entries()) {
      const tr = node(t, "tr");
      for (const v of row) node(tr, i ? "td" : "th", v);
    }
  };
  table(
    top,
    ["브랜드", "매장 수", "당일", "전주 같은 요일", "증감률"],
    [...new Set(stores.map(brandOf))].map((b) => {
      const group = stores.filter((r) => brandOf(r) === b),
        s = summary(group);
      return [
        b,
        group.length,
        money(s.total),
        money(s.week),
        delta(s.total, s.week),
      ];
    }),
  );
  const check = node(view, "section");
  node(check, "h2", "오늘 확인할 매장");
  const fall = stores
    .filter(
      (s) =>
        s.values[0] > 0 && s.values[7] > 0 && s.values[7] <= s.values[0] * 0.8,
    )
    .sort((a, b) => a.values[7] / a.values[0] - b.values[7] / b.values[0]);
  node(
    check,
    "p",
    "전주 대비 20% 이상 하락한 영업 매장 · " +
      (fall
        .map((s) => s.name + " (" + delta(s.values[7], s.values[0]) + ")")
        .join(", ") || "없음"),
  );
  node(
    check,
    "p",
    "0원 · " +
      (stores
        .filter((s) => s.values[7] === 0)
        .map((s) => s.name)
        .join(", ") || "없음"),
  );
  if (gaps.length)
    node(check, "p", "누락 · " + gaps.map((s) => s.name).join(", "), "warn");
  node(
    check,
    "small",
    "0원 매장은 휴무와 수집 상태부터 확인하세요. 전주 금액이 0원이거나 자료가 없으면 증감률을 계산하지 않습니다.",
  );
  const chart = node(view, "section");
  node(chart, "h2", "8일간 순매출 추이");
  const max = Math.max(...totals, 1);
  totals.forEach((v, i) => {
    const p = node(chart, "p", shift(day, i - 7).slice(5));
    node(p, "em").style.width = Math.max(0, (v / max) * 58) + "%";
    p.append(money(v));
  });
  const list = node(view, "section");
  node(list, "h2", "매장별 순매출");
  table(
    list,
    ["매장명", "당일", "전일", "전주 같은 요일", "주간 증감률"],
    [...stores]
      .sort((a, b) => b.values[7] - a.values[7])
      .map(({ name, values: v }) => [
        name,
        money(v[7]),
        money(v[6]),
        money(v[0]),
        delta(v[7], v[0]),
      ]),
  );
}
const message = (s) => ($("status").textContent = s);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function handle(value) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open("scfb", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("settings");
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result,
        tx = db.transaction("settings", value ? "readwrite" : "readonly"),
        store = tx.objectStore("settings");
      const req = value ? store.put(value, "folder") : store.get("folder");
      tx.oncomplete = () => {
        db.close();
        resolve(req.result);
      };
      tx.onabort = () => reject(tx.error);
    };
  });
}
async function folder() {
  const dir = await handle();
  if (!dir || (await dir.queryPermission({ mode: "read" })) !== "granted")
    throw Error("자동 보고 설정에서 SCFB 폴더를 연결하세요.");
  return dir;
}
$("folder").onclick = async () => {
  try {
    const dir = await showDirectoryPicker({
      mode: "read",
      startIn: "downloads",
    });
    if (dir.name.toUpperCase() !== "SCFB")
      throw Error("기본 다운로드 폴더 안에 SCFB 폴더를 만들고 선택하세요.");
    await handle(dir);
    $("dirState").textContent = "읽기 권한 있음 · SCFB";
    message("이미 받은 파일이 있으면 ‘최근 두 파일 분석’을 누르세요.");
  } catch (e) {
    message(e.message);
  }
};
$("save").onclick = async () => {
  try {
    const time = $("time").value,
      enabled = $("enabled").checked;
    if (!time) throw Error("시간을 선택하세요.");
    if (enabled) await folder();
    await chrome.storage.local.set({ enabled, time });
    message(
      enabled ? "매일 " + time + " 예약됨 · 한국 시간" : "자동 보고 꺼짐",
    );
  } catch (e) {
    message(e.message);
  }
};
$("print").onclick = () => window.print();
$("clear").onclick = async () => {
  if (confirm("이 브라우저의 저장된 보고서를 모두 삭제할까요?")) {
    await chrome.storage.local.remove("reports");
    location.reload();
  }
};
async function historyList(newReport, completedDay) {
  const { reports = [] } = await chrome.storage.local.get("reports");
  if (newReport) {
    reports.unshift(newReport);
    reports.splice(31);
    await chrome.storage.local.set(
      completedDay ? { reports, last: completedDay } : { reports },
    );
  }
  $("history").replaceChildren(
    ...reports.map(
      (r, i) => new Option(r.day + " · " + r.stores.length + "개점", i),
    ),
  );
  $("history").onchange = () => render(reports[$("history").value]);
  if (reports.length) render(reports[0]);
  else
    $("view").textContent =
      "저장된 보고서가 없습니다. 직접 분석은 두 브랜드의 일매출 엑셀을 함께 선택하세요.";
}
async function read(file, day) {
  if (!file.size || file.size > 5000000)
    throw Error("5MB 이하의 일매출 파일을 확인하세요.");
  return parseBook(await file.arrayBuffer(), day);
}
$("files").onchange = async () => {
  try {
    const parts = await Promise.all([...$("files").files].map((f) => read(f)));
    if (!parts.length) return;
    await historyList(combine(parts));
    message("직접 분석 완료 · 엑셀의 마지막 날짜 기준");
  } catch (e) {
    message("분석 실패 · " + e.message);
  } finally {
    $("files").value = "";
  }
};
// Restrict recovery to the two most recent SCFB exports for the same date.
const basename = (path) => path.split(/[\\/]/).pop();
async function savedFile(dir, name) {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      return await (await dir.getFileHandle(name)).getFile();
    } catch (e) {
      if (e.name === "NotAllowedError" || e.name === "SecurityError")
        throw Error("SCFB 폴더 읽기 권한을 다시 허용하세요.");
      if (e.name !== "NotFoundError") throw e;
      if (attempt < 3) await sleep(600);
    }
  }
  throw Error(
    "연결한 폴더에서 파일을 찾지 못했습니다. ‘저장 위치 확인’으로 실제 폴더를 확인하세요.",
  );
}
async function recent() {
  const files = await chrome.downloads.search({
    filenameRegex: "SCFB-[0-9]{4}-[0-9]{2}-[0-9]{2}-[0-9]{13}[.]xlsx$",
    state: "complete",
    orderBy: ["-startTime"],
    limit: 10,
  });
  const rows = files.filter(
    (f) =>
      f.exists &&
      /^SCFB-\d{4}-\d{2}-\d{2}-\d{13}\.xlsx$/.test(basename(f.filename)),
  );
  if (!rows.length)
    throw Error(
      "최근 다운로드 기록이 없습니다. 엑셀 직접 분석에서 파일 두 개를 선택하세요.",
    );
  const day = basename(rows[0].filename).slice(5, 15);
  return {
    day,
    files: rows
      .filter((f) => basename(f.filename).slice(5, 15) === day)
      .slice(0, 2),
  };
}
$("locate").onclick = async () => {
  try {
    const {
      files: [file],
    } = await recent();
    const path = file.filename.slice(0, -basename(file.filename).length);
    message(
      "실제 저장 폴더 · " + path + "  —  이 위치를 SCFB 폴더로 연결하세요.",
    );
    $("settings").open = true;
    await chrome.downloads.show(file.id);
  } catch (e) {
    message(e.message);
  }
};
$("recover").onclick = async () => {
  $("recover").disabled = $("now").disabled = true;
  try {
    const dir = await folder();
    const { day, files } = await recent();
    if (files.length !== 2)
      throw Error(
        day +
          " 파일이 2개 필요합니다. 엑셀 직접 분석에서 두 파일을 함께 선택하세요.",
      );
    const parts = [];
    for (const f of files) {
      const disk = await savedFile(dir, basename(f.filename));
      if (f.fileSize > 0 && disk.size !== f.fileSize)
        throw Error(
          "다운로드 이후 파일이 변경됐습니다. 직접 분석으로 확인하세요.",
        );
      parts.push(await read(disk, day));
    }
    const data = combine(parts);
    if (!brands.every((b) => data.stores.some((s) => brandOf(s) === b)))
      throw Error(
        "브랜드가 중복되거나 누락됐습니다. 엑셀 직접 분석에서 두 브랜드 파일을 선택하세요.",
      );
    await historyList(data);
    $("dirState").textContent = "파일 읽기 확인됨 · SCFB";
    message(
      day + " · 저장된 두 파일 분석 완료 · " + data.stores.length + "개점",
    );
    await chrome.action.setBadgeText({
      text: coverage(data.stores).length ? "!" : "",
    });
  } catch (e) {
    message(e.message);
    $("settings").open = true;
  } finally {
    $("recover").disabled = $("now").disabled = false;
  }
};

async function send(id, step, brand, day) {
  const result = await chrome.tabs
    .sendMessage(id, { step, brand, day, from: shift(day, -7) }, { frameId: 0 })
    .catch(() => null);
  if (!result?.ok)
    throw Error(
      result?.error ||
        "일매출 화면을 열 수 없습니다. 로그인과 페이지 로딩을 확인하세요.",
    );
}
async function collect(dir, brand, day) {
  const tab = await chrome.tabs.create({
    url: "https://leaddata.co.kr/data/admin?category=sales_day",
    active: false,
  });
  const id = tab.id;
  try {
    for (let i = 0; i < 40; i++) {
      await sleep(500);
      if ((await chrome.tabs.get(id)).status === "complete") break;
    }
    await sleep(1800);
    await send(id, "brand", brand, day);
    await sleep(2500);
    await send(id, "dates", brand, day);
    await sleep(3500);
    const start = Date.now(),
      name = "SCFB-" + day + "-" + start + ".xlsx";
    await chrome.storage.session.set({
      job: { start, until: start + 60000, name },
    });
    await send(id, "download", brand, day);
    for (let i = 0; i < 60; i++) {
      await sleep(1000);
      const files = await chrome.downloads.search({
        startedAfter: new Date(start - 1).toISOString(),
        filenameRegex: name.replace(".", "[.]") + "$",
      });
      if (files.length > 1) throw Error("파일이 중복되었습니다.");
      const file = files[0];
      if (file?.state === "interrupted")
        throw Error("다운로드가 중단되었습니다.");
      if (file?.state === "complete") {
        const data = await read(
          await savedFile(dir, basename(file.filename)),
          day,
        );
        if (data.stores.some((s) => brandOf(s) !== brand))
          throw Error("파일의 브랜드가 요청과 다릅니다.");
        if (data.stores.some((s) => s.values.some((v) => v === null)))
          throw Error("8일치 순매출이 불완전합니다. 파일을 직접 확인하세요.");
        return data;
      }
    }
    throw Error("저장 확인 시간 초과. 다운로드 목록과 저장 설정을 확인하세요.");
  } finally {
    await chrome.storage.session.remove("job");
    const current = await chrome.tabs.get(id).catch(() => null);
    if (
      current &&
      !current.active &&
      current.url?.startsWith(
        "https://leaddata.co.kr/data/admin?category=sales_day",
      )
    )
      await chrome.tabs.remove(id).catch(() => {});
  }
}
async function run(automatic = false) {
  await navigator.locks.request(
    "scfb-run",
    { ifAvailable: true },
    async (lock) => {
      if (!lock) return message("다른 창에서 보고서를 작성하고 있습니다.");
      $("recover").disabled = $("now").disabled = $("files").disabled = true;
      const today = kst().slice(0, 10),
        day = shift(today, -1),
        parts = [],
        notes = [];
      try {
        if (automatic) {
          const { enabled, last } = await chrome.storage.local.get([
            "enabled",
            "last",
          ]);
          if (!enabled || last === today) return;
        }
        const dir = await folder();
        for (const brand of brands) {
          message(day + " · " + brand + " 수집 중입니다. 이 창을 닫지 마세요.");
          try {
            parts.push(await collect(dir, brand, day));
          } catch (e) {
            notes.push(brand + " · " + e.message);
          }
        }
        if (!parts.length) throw Error(notes.join(" / "));
        const data = combine(parts);
        const partial = notes.length || coverage(data.stores).length;
        await historyList({ ...data, notes }, partial ? null : today);
        message(
          day +
            (partial ? " · 수집 범위를 확인하세요" : " · 두 브랜드 분석 완료"),
        );
        await chrome.action.setBadgeText({ text: partial ? "!" : "OK" });
      } catch (e) {
        message(
          day +
            " 보고 실패 · " +
            e.message +
            " 아래에는 기존 기록만 표시됩니다.",
        );
        $("settings").open = true;
        await chrome.action.setBadgeText({ text: "!" });
      } finally {
        $("recover").disabled = $("now").disabled = $("files").disabled = false;
      }
    },
  );
}
$("now").onclick = () => run();
async function init() {
  const { enabled, time } = await chrome.storage.local.get(["enabled", "time"]);
  $("enabled").checked = !!enabled;
  $("time").value = time || "09:00";
  $("settings").open = !enabled;
  $("dirState").textContent = await folder().then(
    () => "읽기 권한 있음 · SCFB",
    () => "연결 필요",
  );
  message(
    enabled
      ? "매일 " + $("time").value + " 예약됨 · 한국 시간"
      : "자동 보고 꺼짐 · 설정에서 예약하세요.",
  );
  await historyList();
  if (location.hash === "#daily") {
    history.replaceState(null, "", location.pathname);
    if (enabled) await run(true);
  }
}
init().catch((e) => message(e.message));
