"use strict";
const { check } = require("./chrome/api.js");
const kinds = ["stores","menus","income","profit","surveys","approvals","contracts","notices"];

async function run(token, month, request = fetch, log = console.log) {
  if (!/^oapi_live_[!-~]+$/.test(token)) throw Error("TOKEN_FORMAT");
  if (month !== undefined && !/^20\d\d(0[1-9]|1[012])$/.test(month)) throw Error("MONTH");
  let failed = false;
  for (const kind of month ? kinds : ["stores"]) {
    try {
      const { total } = await check(kind,month,token,request);
      log(kind, "OK", total);
    } catch (err) {
      const code = /^(HTTP_[0-9]{3}|TIMEOUT|CHECK_RESPONSE|CONNECTION_FAILED)$/.test(err?.message)
        ? err.message : "FAILED";
      log(kind,code);
      failed = true;
      if (kind === "stores" || code !== "HTTP_403") break;
    }
  }
  return !failed;
}
if (require.main === module) {
  (async () => {
    if (process.stdin.isTTY) throw Error("PIPE_REQUIRED");
    let input = "";
    for await (const chunk of process.stdin) input += chunk;
    if (!await run(input.trim(),process.argv[2])) process.exitCode = 1;
  })().catch(e=>{
    console.error(["PIPE_REQUIRED","TOKEN_FORMAT","MONTH"].includes(e.message) ? e.message : "FAILED");
    process.exitCode = 1;
  });
}
module.exports = {run};
