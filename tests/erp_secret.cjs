const assert = require("node:assert/strict");
const {run} = require("../tools/erp/secret-check.cjs");
(async () => {
  const token = "oapi_live_fixture";
  for (const [month, status, count] of [[undefined,200,1],["202612",200,8],["202612",401,1],["202612",429,1],["202612",403,1]]) {
    const logs = [];
    const ok = await run(token,month,async (url,opts)=>{
      assert.equal(url.origin,"https://openapi.leadplanet.kr");
      assert.equal(opts.headers.Authorization,"Bearer "+token);
      return Response.json({success:true,data:[{private:token}],pagination:{totalElements:1}},{status});
    },(...args)=>logs.push(args));
    assert.equal(ok,status===200);
    assert.equal(logs.length,count);
    assert.equal(JSON.stringify(logs).includes(token),false);
    assert.equal(logs[0][1],status===200?"OK":"HTTP_"+status);
  }
  console.log("Secret input and stop conditions passed");
})();
