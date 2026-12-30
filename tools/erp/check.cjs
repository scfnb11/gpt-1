"use strict";

// One explicit read per invocation. Never log the response body or request.
const paths = new Map([
  ["stores", "franchise-stores"],
  ["profit", "franchise-profit-analysis"],
  ["income", "franchise-income-statements"],
  ["menus", "menu-sales"],
  ["surveys", "surveys"],
  ["approvals", "activity-approvals"],
  ["contracts", "contracts/completed"],
  ["notices", "franchise-notices"],
]);

function query(kind, month) {
  if (!paths.has(kind)) throw Error("CHECK_KIND");
  const url = new URL("https://openapi.leadplanet.kr/api/v1/" + paths.get(kind));
  const params = url.searchParams;
  params.set("page", "1");
  params.set("size", "1");
  if (kind === "stores" || kind === "profit") return url;
  if (!/^20\d\d(0[1-9]|1[012])$/.test(month)) throw Error("CHECK_MONTH");
  const year = month.slice(0, 4);
  if (kind === "income") params.set("year", year);
  else if (kind === "menus") params.set("salesMonth", month);
  else {
    params.set("fromDate", year + "-" + month.slice(4) + "-01");
    params.set("toDate", new Date(Date.UTC(+year, +month.slice(4), 0)).toISOString().slice(0, 10));
  }
  return url;
}

async function check(kind, month, token, request = fetch) {
  const url = query(kind, month);
  if (!token || /\s/.test(token)) throw Error("CHECK_TOKEN");
  const response = await request(url, {
    method: "GET",
    headers: { Authorization: "Bearer " + token, Accept: "application/json" },
    redirect: "error",
    signal: AbortSignal.timeout(20000),
  }).catch(() => { throw Error("CONNECTION_FAILED"); });
  if (!response.ok) throw Error("HTTP_" + response.status);
  const body = await response.json().catch(() => null);
  const total = body?.pagination?.totalElements;
  if (body?.success !== true || !Number.isSafeInteger(total) || total < 0 ||
      !Array.isArray(body.data) || body.data.length !== Math.min(total, 1))
    throw Error("CHECK_RESPONSE");
  return { kind, total };
}

async function readToken() {
  const input = process.stdin;
  if (!input.isTTY) return require("node:fs").readFileSync(0, "utf8").trim();
  const { createInterface } = require("node:readline/promises");
  const { Writable } = require("node:stream");
  const silent = new Writable({ write(chunk, encoding, done) { done(); } });
  const rl = createInterface({ input, output: silent, terminal: true, historySize: 0 });
  const controller = new AbortController();
  rl.once("SIGINT", () => controller.abort());
  try {
    process.stdout.write("LeadPlanet token (hidden) - paste and press Enter: ");
    return (await rl.question("", { signal: controller.signal })).trim();
  } finally {
    rl.close();
    console.log();
  }
}

if (require.main === module) {
  readToken()
    .then(token => check(process.argv[2] || "stores", process.argv[3], token))
    .then(result => console.log("OK", result.kind, "records =", result.total))
    .catch(error => {
      console.error(/^(CHECK_(KIND|MONTH|TOKEN|RESPONSE)|HTTP_\d{3}|CONNECTION_FAILED)$/.test(error.message)
        ? error.message : "CHECK_FAILED");
      process.exitCode = 1;
    });
}
module.exports = { check, query };
