const brands = ["마라랑", "파슐랭파스타"];
const brandOf = (s) =>
  s.brand.replace(/\s/g, "").replace(/^파슐랭$/, "파슐랭파스타");
const expectedCounts = [28, 9];
function coverage(stores) {
  const issues = [];
  for (const [i, brand] of brands.entries()) {
    const count = stores.filter((s) => brandOf(s) === brand).length;
    if (count !== expectedCounts[i])
      issues.push(brand + " " + count + "/" + expectedCounts[i] + "개점");
  }
  if (stores.some((s) => !brands.includes(brandOf(s))))
    issues.push("미등록 브랜드");
  if (
    stores.some(
      (s) => s.values.length !== 8 || !s.values.every(Number.isSafeInteger),
    )
  )
    issues.push("8일치 자료 불완전");
  return issues;
}
function kst(now = new Date()) {
  return new Date(now.getTime() + 32400000).toISOString();
}
function shift(day, n) {
  return new Date(Date.parse(day + "T00:00:00Z") + n * 86400000)
    .toISOString()
    .slice(0, 10);
}
function parseBook(data, target) {
  const book = XLSX.read(data, {
    type: "array",
    sheets: "DailySales",
    sheetRows: 1001,
  });
  const sheet = book.Sheets.DailySales;
  if (!sheet || sheet["!fullref"])
    throw Error("DailySales 시트 또는 행 수를 확인하세요.");
  const [dates, metrics, ...rows] = XLSX.utils.sheet_to_json(sheet, {
    header: 1,
    defval: null,
    raw: true,
  });
  if (dates?.[0] !== "브랜드" || dates[1] !== "매장명" || !metrics)
    throw Error("일매출 리스트 형식을 확인하세요.");
  const columns = new Map();
  let day;
  dates.forEach((d, i) => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) day = d;
    if (day && metrics[i] === "순매출합계") {
      if (columns.has(day)) throw Error("날짜별 순매출 열이 중복됩니다.");
      columns.set(day, i);
    }
  });
  target ||= [...columns.keys()].sort().pop();
  if (target && [...columns.keys()].sort().pop() !== target)
    throw Error("다운로드 날짜가 요청일과 다릅니다.");
  if (!columns.has(target))
    throw Error("파일에 " + (target || "해당일") + " 순매출합계가 없습니다.");
  const days = Array.from({ length: 8 }, (_, i) => shift(target, i - 7));
  const stores = rows
    .filter((r) => r.some((x) => x != null && x !== ""))
    .map((r) => {
      if (!r[0] || !r[1]) throw Error("매장명 또는 브랜드가 비어 있습니다.");
      const values = days.map((d) => {
        const v = r[columns.get(d)];
        if (v == null || v === "") return null;
        const s = String(v).trim().replaceAll(",", "");
        if (!/^-?\d+$/.test(s) || !Number.isSafeInteger(+s))
          throw Error("순매출 숫자 형식을 확인하세요.");
        return +s;
      });
      return { brand: String(r[0]).trim(), name: String(r[1]).trim(), values };
    });
  return combine([{ day: target, stores }]);
}
function combine(parts) {
  const day = parts[0].day,
    stores = parts.flatMap((p) => p.stores);
  if (parts.some((p) => p.day !== day))
    throw Error("파일의 마지막 날짜가 다릅니다.");
  if (
    !stores.length ||
    new Set(stores.map((s) => JSON.stringify([brandOf(s), s.name]))).size !==
      stores.length
  )
    throw Error("매장이 없거나 중복됩니다.");
  return { day, stores };
}
function summary(rows) {
  const totals = Array.from({ length: 8 }, (_, i) =>
    rows.some((r) => r.values[i] == null)
      ? null
      : rows.reduce((sum, r) => sum + r.values[i], 0),
  );
  return {
    totals,
    total: totals[7],
    week: totals[0],
    zero: rows.filter((r) => r.values[7] === 0).length,
  };
}
