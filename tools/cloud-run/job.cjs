const fs = require("node:fs");
const assert = require("node:assert/strict");
const XLSX = require("./xlsx.cjs");
const {
  kst,
  shift,
  parseBook,
  combine,
  summary,
  brands,
  expectedCounts,
  brandOf,
  coverage,
} = require("./sales.cjs");
const { openBucket } = require("./storage.cjs");

function sample(day, brand, index) {
  const rows = [
    [
      "브랜드",
      "매장명",
      ...Array.from({ length: 8 }, (_, i) => shift(day, i - 7)),
    ],
    [null, null, ...Array(8).fill("순매출합계")],
  ];
  for (let i = 0; i < expectedCounts[index]; i++) {
    const daily = Array(8).fill(100000);
    if (i === 0) daily[7] = 0;
    if (i === 1) daily[7] = 70000;
    rows.push([brand, "가상점 " + i, ...daily]);
  }
  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(
    book,
    XLSX.utils.aoa_to_sheet(rows),
    "DailySales",
  );
  return XLSX.write(book, { bookType: "xlsx", type: "buffer" });
}
function analyze(day, buffers) {
  assert.equal(buffers.length, 2);
  const parts = buffers.map((buf) => parseBook(buf, day));
  const { stores } = combine(parts);
  for (const brand of brands) {
    assert.equal(
      parts.filter((p) => p.stores.every((s) => brandOf(s) === brand)).length,
      1,
    );
  }
  if (coverage(stores).length) throw Error("COVERAGE");
  const { total, week, zero } = summary(stores);
  const declines = stores.filter(
    (s) =>
      s.values[0] > 0 && s.values[7] > 0 && s.values[7] <= 0.8 * s.values[0],
  );
  const byBrand = brands.map((brand) => {
    const subset = stores.filter((s) => brandOf(s) === brand);
    const { total, week, zero } = summary(subset);
    return { brand, count: subset.length, total, week, zero };
  });
  return {
    day,
    count: stores.length,
    total,
    week,
    zero,
    declines: declines.length,
    byBrand,
    change:
      week > 0 ? Number((((total - week) / week) * 100).toFixed(1)) : null,
  };
}
async function main() {
  const mode = process.env.MODE || "test";
  const yesterday = shift(kst().slice(0, 10), -1);
  if (mode === "test") {
    const inputs = brands.map((b, i) => sample(yesterday, b, i));
    const { byBrand, ...result } = analyze(yesterday, inputs);
    assert.deepEqual(
      byBrand.map((b) => b.count),
      expectedCounts,
    );
    assert.deepEqual(result, {
      day: yesterday,
      count: 37,
      total: 3440000,
      week: 3700000,
      zero: 2,
      declines: 2,
      change: -7,
    });
    assert.throws(() => analyze(yesterday, inputs.slice(0, 1)));
    assert.throws(() => analyze(yesterday, [inputs[0], inputs[0]]));
    assert.throws(() => analyze(shift(yesterday, 1), inputs));
    assert.equal(
      shift(kst(new Date("2026-12-31T15:00:00Z")).slice(0, 10), -1),
      "2026-12-31",
    );
    console.log(
      JSON.stringify({ mode, synthetic: true, passed: true, ...result }),
    );
    return;
  }
  assert.ok(["files", "gcs", "gcs-test", "collect"].includes(mode));
  const day = process.env.REPORT_DATE || yesterday;
  assert.match(day, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(shift(day, 0), day);
  if (mode !== "files") {
    const smoke = mode === "gcs-test";
    const bucket = await openBucket(process.env.SCFB_BUCKET, fetch, smoke);
    if (smoke || mode === "collect") {
      const files = smoke ? brands.map((b,i) => sample(day,b,i))
        : await require("./collect.cjs").download(day);
      const expected = analyze(day, files);
      await bucket.archive(day, files, parseBook);
      const saved = analyze(day, await bucket.inputs(day));
      assert.deepEqual(saved, expected);
      const report = smoke ? {...saved, synthetic:true} : saved;
      const status = await bucket.save(report);
      if (smoke) assert.equal(await bucket.save(report), "unchanged");
      console.log(smoke ? "Synthetic storage check passed" : "Report " + status);
      return;
    }
    const result = analyze(day, await bucket.inputs(day));
    console.log("Report " + (await bucket.save(result)));
    return;
  }
  const buffers = ["a", "b"].map((id) => {
    const path = "/input/" + id + ".xlsx";
    assert.ok(fs.statSync(path).size <= 5000000);
    return fs.readFileSync(path);
  });
  const result = analyze(day, buffers);
  fs.writeFileSync(
    "/output/" + day + ".json",
    JSON.stringify(result, null, 2),
    { flag: "wx", mode: 0o600 },
  );
  console.log("Report saved");
}
if (require.main === module)
  main().catch((error) => {
    const codes = [
      "COVERAGE", "LOGIN_FORM", "LOGIN", "SALES_PAGE", "BRAND",
      "BUCKET_NAME",
      "IDENTITY",
      "BUCKET_ACCESS",
      "BUCKET_PRIVACY",
      "INPUT_MISSING",
      "READ",
      "SIZE",
      "EMPTY",
      "REPORT_CONFLICT",
      "WRITE",
      "EEXIST",
    ];
    const code = error.code === "EEXIST" ? "EEXIST" : error.message;
    console.error(
      "SCFB job failed",
      codes.includes(code) ? code : "CHECK_INPUT_OR_CONNECTION",
    );
    process.exitCode = 1;
  });
module.exports = { sample, analyze };
