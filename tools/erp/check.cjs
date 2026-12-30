"use strict";
const { check, query } = require("./chrome/api.js");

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
