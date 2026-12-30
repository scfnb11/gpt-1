"use strict";
const fs = require("node:fs");
const { chromium } = require("playwright-core");
const { brands, shift, parseBook, brandOf } = require("./sales.cjs");
const origin = "https://leaddata.co.kr";
const daily = origin + "/data/admin?category=sales_day";
const panel = fs.readFileSync(__dirname + "/panel.js", "utf8");
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

async function collect(context, day, credentials, wait = pause) {
  // Only the configured site can receive credentials. Stop on external SSO or CAPTCHA.
  await context.route("**/*", route => {
    const url = new URL(route.request().url());
    return url.origin === origin && url.protocol === "https:"
      ? route.continue() : route.abort();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  const inputs = [];
  for (const brand of brands) {
    await page.goto(daily, { waitUntil: "domcontentloaded" });
    await page.locator('input[type=password]:visible, body:has-text("일매출관리")').first().waitFor();
    const password = page.locator("input[type=password]:visible");
    if (await password.count()) {
      if (inputs.length || new URL(page.url()).origin !== origin) throw Error("LOGIN");
      const form = page.locator("form").filter({has: password});
      if (await form.count() !== 1 || !await form.evaluate(f =>
        f.method === "post" && new URL(f.action).origin === location.origin &&
        !f.querySelector("[formaction],[formmethod]"))) throw Error("LOGIN_FORM");
      const id = form.locator('input:is([type=text],[type=email],:not([type])):visible');
      const submit = form.locator('button:not([type]),button[type=submit],input[type=submit]').filter({visible:true});
      if (await id.count() !== 1 || await submit.count() !== 1) throw Error("LOGIN_FORM");
      const secret = credentials();
      await id.fill(secret.user);
      await password.fill(secret.password);
      await submit.click();
      await page.getByText("일매출관리", {exact:true}).first().waitFor().catch(()=>{throw Error("LOGIN")});
      await page.goto(daily, {waitUntil:"domcontentloaded"});
    }
    await wait(1800);
    if (new URL(page.url()).origin !== origin || new URL(page.url()).searchParams.get("category") !== "sales_day")
      throw Error("SALES_PAGE");
    // Same selection and date checks as the Chrome extension.
    await page.evaluate("(() => {" + panel + "\nwindow.scfbStep=perform;})()");
    const step = step => page.evaluate(m => window.scfbStep(m), { step, brand, day, from:shift(day,-7) });
    await step("brand");
    await wait(2500);
    await step("dates");
    await wait(3500);
    const [file] = await Promise.all([page.waitForEvent("download",{timeout:30000}),step("download")]);
    const path = await file.path();
    if (!path || fs.statSync(path).size > 5000000) throw Error("SIZE");
    const data = fs.readFileSync(path);
    await file.delete();
    if (parseBook(data,day).stores.some(s => brandOf(s)!==brand)) throw Error("BRAND");
    inputs.push(data);
  }
  return inputs;
}

async function download(day) {
  const browser = await chromium.launch({executablePath:"/usr/bin/chromium", headless:true});
  try {
    const ctx = await browser.newContext({serviceWorkers:"block", acceptDownloads:true, timezoneId:"Asia/Seoul",locale:"ko-KR"});
    return await collect(ctx, day, () => {
      const {user,password} = JSON.parse(fs.readFileSync("/secrets/leaddata.json","utf8"));
      if (!user || !password) throw Error("LOGIN");
      return {user,password};
    });
  } finally {
    await browser.close();
  }
}
module.exports = { collect, download };
