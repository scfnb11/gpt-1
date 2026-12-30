const textOf = (el) =>
  [
    el.innerText,
    el.title,
    el.getAttribute("alt"),
    el.getAttribute("aria-label"),
    el.matches("input") ? el.value : "",
    el.querySelector("img")?.alt,
    el.getAttribute("download"),
    el.getAttribute("data-original-title"),
  ]
    .filter(Boolean)
    .join(" ")
    .trim();
function candidates() {
  if (document.querySelector("input[type=password]")?.getClientRects().length)
    return [];
  const nodes = [
    ...document.querySelectorAll(
      "button,a,input[type=button],input[type=submit],input[type=image],[role=button],[onclick],.btn",
    ),
  ];
  const found = nodes.filter((el) => {
    const label = textOf(el);
    return (
      el.getClientRects().length &&
      getComputedStyle(el).visibility === "visible" &&
      !el.matches(":disabled,[aria-disabled=true],.disabled") &&
      label.length < 160 &&
      /엑셀|액셀|excel|xlsx?/i.test(
        label +
          " " +
          el.className +
          " " +
          el.querySelector("i,svg")?.getAttribute("class"),
      ) &&
      !/업로드|등록|양식|샘플|가져오기|삭제|적용|수정|upload|import|template|sample|delete/i.test(
        label + " " + el.className,
      )
    );
  });
  return found.filter(
    (el) => !found.some((other) => other !== el && el.contains(other)),
  );
}
const visible = (el) =>
  el.getClientRects().length && getComputedStyle(el).visibility !== "hidden";
const dateBoxes = () =>
  [...document.querySelectorAll("input")].filter(
    (e) => visible(e) && /^\d{4}-\d{2}-\d{2}$/.test(e.value),
  );
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const norm = (s) => s.replace(/\s/g, "");
function change(el, value) {
  const proto =
    el instanceof HTMLSelectElement ? HTMLSelectElement : HTMLInputElement;
  Object.getOwnPropertyDescriptor(proto.prototype, "value").set.call(el, value);
  for (const name of ["input", "change", "blur"])
    el.dispatchEvent(new Event(name, { bubbles: true }));
}
async function perform(m) {
  if (
    document.querySelector("input[type=password]") ||
    !document.body.innerText.includes("일매출관리")
  )
    throw Error("리드데이타에 로그인한 뒤 다시 실행하세요.");
  if (m.step === "brand") {
    const options = [...document.querySelectorAll("select option")].filter(
      (o) => norm(o.textContent) === m.brand,
    );
    if (options.length === 1) {
      change(options[0].closest("select"), options[0].value);
      return;
    }
    const names = [
      "마라랑",
      "파슐랭파스타",
      "파슐랭",
      "전체",
      "전체브랜드",
      "브랜드선택",
    ];
    const choices = [
      ...document.querySelectorAll("button,div,span,[role=combobox],input"),
    ].filter(
      (e) =>
        visible(e) &&
        !e.closest("table") &&
        names.includes(norm(e.value || e.innerText || "")),
    );
    const current = choices.find(
      (e) => norm(e.value || e.innerText || "") === m.brand,
    );
    if (current) return;
    const trigger =
      choices.find((e) => norm(e.value || e.innerText || "") !== "전체") ||
      choices[0];
    if (!trigger) throw Error("브랜드 선택란을 확인하세요.");
    trigger.click();
    await sleep(500);
    const option = [
      ...document.querySelectorAll("li,div,span,a,button,[role=option]"),
    ].find(
      (e) =>
        visible(e) &&
        !e.closest("table") &&
        norm(e.innerText || "") === m.brand,
    );
    if (!option) throw Error(m.brand + " 항목을 찾지 못했습니다.");
    option.click();
  }
  if (m.step === "dates") {
    if (dateBoxes().length !== 2) throw Error("검색기간 두 칸을 확인하세요.");
    for (const [i, d] of [
      [1, m.day],
      [0, m.from],
    ]) {
      const el = dateBoxes()[i];
      if (el.value !== d) change(el, d);
      await sleep(400);
    }
  }
  if (m.step === "download") {
    const fields = dateBoxes();
    if (
      fields.length !== 2 ||
      fields[1].value !== m.day ||
      fields[0].value !== m.from
    )
      throw Error("검색기간이 전일 기준 8일로 적용되지 않았습니다.");
    const buttons = candidates().filter((e) =>
      /엑셀다운|엑셀저장|excel/i.test(norm(textOf(e))),
    );
    if (buttons.length !== 1)
      throw Error("엑셀다운 버튼을 하나로 특정할 수 없습니다.");
    buttons[0].click();
  }
}
chrome.runtime.onMessage.addListener((m, sender, reply) => {
  if (
    !["brand", "dates", "download"].includes(m.step) ||
    new URL(location.href).searchParams.get("category") !== "sales_day"
  )
    return;
  perform(m).then(
    () => reply({ ok: true }),
    (e) => reply({ error: e.message }),
  );
  return true;
});
