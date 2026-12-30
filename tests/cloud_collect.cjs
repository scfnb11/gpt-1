// Fixture-only. All network requests are intercepted in Chromium.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const staged = name => require(require("node:path").resolve(process.argv[2],name));
const { sample, analyze } = staged("job.cjs");
const { brands, parseBook } = staged("sales.cjs");
const { collect } = staged("collect.cjs");
const { openBucket } = staged("storage.cjs");
const { chromium } = require("playwright-core");
const day = "2026-12-29";
const files = brands.map((b,i)=>sample(day,b,i));
test("login once, select two brands and download validated spreadsheets offline", async () => {
  const browser = await chromium.launch({executablePath:"/usr/bin/chromium"});
  try {
    const context = await browser.newContext({serviceWorkers:"block"});
    const page = await context.newPage();
    let logins = 0;
    await page.route("**/*", async route => {
      const request = route.request();
      assert.equal(new URL(request.url()).origin,"https://leaddata.co.kr");
      if (request.method()==="POST") logins++;
      const body = logins ? `<meta charset="utf-8"><h1>일매출관리</h1>
        <select>${brands.map(b=>'<option>'+b+'</option>').join('')}</select>
        <input value="2026-12-10"><input value="2026-12-17">
        <button onclick="getFile()">엑셀다운</button>
        <script>
        function getFile(){
          const f=${JSON.stringify(files.map(b=>Buffer.from(b).toString("base64")))};
          const a=document.createElement("a");
          a.download="test.xlsx";
          a.href=URL.createObjectURL(new Blob([Uint8Array.from(atob(f[document.querySelector("select").selectedIndex]),c=>c.charCodeAt(0))]));
          a.click();
        }</script>` : '<form method="POST"><input name="id"><input type=password name="pw"><button>Login</button></form>';
      await route.fulfill({contentType:"text/html",body});
    });
    const data=await collect({route:()=>{},newPage:()=>page},day,()=>({user:"test",password:"dummy"}),async()=>{});
    assert.equal(logins,1);
    assert.equal(analyze(day,data).total,3440000);
    await page.unrouteAll();
    await page.route("**/*",r=>r.fulfill({contentType:"text/html",body:'<form action="https://example.invalid" method=post><input><input type=password><button>login</button></form>'}));
    await assert.rejects(collect({route:()=>{},newPage:()=>page},day,()=>assert.fail()),/LOGIN_FORM/);
  } finally { await browser.close(); }
});
test("synthetic archive stays isolated and conflicting source is blocked",async()=>{
  const objects = new Map();
  const bucket = await openBucket("test-bucket",async (url,opts)=>{
    const u=new URL(url);
    if(u.hostname==="metadata.google.internal") return Response.json({access_token:"fixture"},{headers:{"Metadata-Flavor":"Google"}});
    if(u.searchParams.has("fields")) return Response.json({iamConfiguration:{uniformBucketLevelAccess:{enabled:true},publicAccessPrevention:"enforced"}});
    const key=u.searchParams.get("name")||decodeURIComponent(u.pathname.split("/").pop());
    assert.ok(key.startsWith("smoke/"));
    if(opts.method==="POST"){
      assert.equal(u.searchParams.get("ifGenerationMatch"),"0");
      if(objects.has(key))return new Response(null,{status:412});
      objects.set(key,opts.body);
      return new Response();
    }
    return new Response(objects.get(key));
  },true);
  for(let i=0;i<2;i++){
    await bucket.archive(day,files,parseBook);
    const result=analyze(day,await bucket.inputs(day));
    assert.equal(await bucket.save(result),i?"unchanged":"created");
  }
  assert.equal(objects.size,3);
  await assert.rejects(bucket.archive(day,[...files].reverse(),parseBook),/REPORT_CONFLICT/);
});
