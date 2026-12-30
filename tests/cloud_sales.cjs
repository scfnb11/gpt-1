// Run against the packaged job. All HTTP responses are fixtures.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const staged = (name) => require(path.resolve(process.argv[2], name));
const { openBucket } = staged("storage.cjs");
const { analyze, sample } = staged("job.cjs");
const { brands } = staged("sales.cjs");
const XLSX = staged("xlsx.cjs");
const day = "2026-12-29";
const inputs = brands.map((b, i) => sample(day, b, i));
function edit(buf, fn) {
  const book = XLSX.read(buf);
  const rows = XLSX.utils.sheet_to_json(book.Sheets.DailySales, { header: 1 });
  fn(rows);
  book.Sheets.DailySales = XLSX.utils.aoa_to_sheet(rows);
  return XLSX.write(book, { bookType: "xlsx", type: "buffer" });
}
test("reject 27 + 10 even when total is 37", () => {
  const a = edit(inputs[0], (r) => r.pop());
  const b = edit(inputs[1], (r) =>
    r.push([brands[1], "extra", ...Array(8).fill(1)]),
  );
  assert.throws(() => analyze(day, [a, b]), /COVERAGE/);
});
test("reject missing prior days and wrong dates", () => {
  assert.throws(
    () => analyze(day, [inputs[0], edit(inputs[1], (r) => (r[2][3] = null))]),
    /COVERAGE/,
  );
  assert.throws(() => analyze("2026-12-28", inputs));
});
function mock({ privateBucket = true, missing = false } = {}) {
  let stored = null;
  return async (url, opts) => {
    const u = new URL(url);
    assert.equal(opts.redirect, "error");
    if (u.hostname === "metadata.google.internal") {
      assert.equal(opts.headers["Metadata-Flavor"], "Google");
      return Response.json(
        { access_token: "fixture" },
        { headers: { "Metadata-Flavor": "Google" } },
      );
    }
    assert.equal(u.origin, "https://storage.googleapis.com");
    assert.equal(opts.headers.Authorization, "Bearer fixture");
    if (u.pathname === "/storage/v1/b/test-bucket")
      return Response.json({
        iamConfiguration: {
          uniformBucketLevelAccess: { enabled: true },
          publicAccessPrevention: privateBucket ? "enforced" : "inherited",
        },
      });
    const key = "reports/" + day + ".json";
    if (opts.method === "POST") {
      assert.equal(u.searchParams.get("name"), key);
      assert.equal(u.searchParams.get("ifGenerationMatch"), "0");
      if (stored) return new Response(null, { status: 412 });
      stored = opts.body;
      return new Response();
    }
    const object = decodeURIComponent(u.pathname.split("/").pop());
    if (object === key) return new Response(stored);
    const index = [
      "input/" + day + "/a.xlsx",
      "input/" + day + "/b.xlsx",
    ].indexOf(object);
    assert.ok(index >= 0);
    if (index === 1 && missing) return new Response(null, { status: 404 });
    return new Response(inputs[index]);
  };
}
test("private input to report, replay and conflict", async () => {
  const bucket = await openBucket("test-bucket", mock());
  const result = analyze(day, await bucket.inputs(day));
  assert.deepEqual(
    result.byBrand.map((b) => b.count),
    [28, 9],
  );
  assert.equal(result.total, 3440000);
  assert.equal(await bucket.save(result), "created");
  assert.equal(await bucket.save(result), "unchanged");
  await assert.rejects(bucket.save({ ...result, total: 0 }), /REPORT_CONFLICT/);
});
test("reject missing input and insufficient bucket protection", async () => {
  await assert.rejects(
    openBucket("test-bucket", mock({ privateBucket: false })),
    /BUCKET_PRIVACY/,
  );
  const b = await openBucket("test-bucket", mock({ missing: true }));
  await assert.rejects(b.inputs(day), /INPUT_MISSING/);
});
