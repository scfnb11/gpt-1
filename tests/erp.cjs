const assert = require("node:assert/strict");
const { check, query } = require("../tools/erp/check.cjs");
(async () => {
  for (const kind of ["stores","profit","menus","income","surveys","contracts","approvals","notices"]) {
    const result = await check(kind,"202402","dummy",async (url, options) => {
      assert.equal(options.headers.Authorization, "Bearer dummy");
      assert.equal(options.redirect,"error");
      assert.equal(options.method,"GET");
      assert.equal(url.origin,"https://openapi.leadplanet.kr");
      assert.equal(url.searchParams.get("size"),"1");
      if (kind === "menus") assert.equal(url.searchParams.get("salesMonth"),"202402");
      else if (kind === "income") assert.equal(url.searchParams.get("year"),"2024");
      else if (!["stores","profit"].includes(kind))
        assert.equal(url.searchParams.get("toDate"),"2024-02-29");
      return Response.json({success:true, data:[{private:"hidden"}], pagination:{totalElements:12}});
    });
    assert.deepEqual(result,{kind,total:12});
  }
  assert.throws(()=>query("menus","202413"), /CHECK_MONTH/);
  assert.throws(()=>query("https://example.com"), /CHECK_KIND/);
  await assert.rejects(check("stores","",""), /CHECK_TOKEN/);
  for (const status of [401,403,429,503])
    await assert.rejects(check("stores","","dummy",async()=>new Response("private",{status})),new RegExp("^Error: HTTP_"+status+"$"));
  await assert.rejects(check("stores","","dummy",async()=>Response.json({})),/CHECK_RESPONSE/);
  assert.equal((await check("stores","","dummy",async()=>Response.json({success:true,data:[],pagination:{totalElements:0}}))).total,0);
  console.log("ERP offline checks passed");
})();
