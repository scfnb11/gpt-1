// Cloud Run service identity only. Never forward authorization on redirects.
const { isDeepStrictEqual } = require("node:util");
const api = "https://storage.googleapis.com";
async function openBucket(bucket, request = fetch, smoke = false) {
  if (!/^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$/.test(bucket || ""))
    throw Error("BUCKET_NAME");
  const prefix = smoke ? "smoke/" : "";
  const options = () => ({
    redirect: "error",
    signal: AbortSignal.timeout(8000),
  });
  const auth = await request(
    "http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token",
    { ...options(), headers: { "Metadata-Flavor": "Google" } },
  );
  if (!auth.ok || auth.headers.get("Metadata-Flavor") !== "Google")
    throw Error("IDENTITY");
  const { access_token: token } = await auth.json();
  if (!token) throw Error("IDENTITY");
  const headers = { Authorization: "Bearer " + token };
  const path = "/storage/v1/b/" + bucket;
  const info = await request(api + path + "?fields=iamConfiguration", {
    ...options(),
    headers,
  });
  if (!info.ok) throw Error("BUCKET_ACCESS");
  const { iamConfiguration: iam } = await info.json();
  if (
    iam?.publicAccessPrevention !== "enforced" ||
    !iam.uniformBucketLevelAccess?.enabled
  )
    throw Error("BUCKET_PRIVACY");
  async function read(key, max) {
    const res = await request(
      api + path + "/o/" + encodeURIComponent(prefix + key) + "?alt=media",
      { ...options(), headers },
    );
    if (res.status === 404) throw Error("INPUT_MISSING");
    if (!res.ok || !res.body) throw Error("READ");
    const chunks = [];
    let size = 0;
    for await (const chunk of res.body) {
      size += chunk.length;
      if (size > max) throw Error("SIZE");
      chunks.push(chunk);
    }
    if (!size) throw Error("EMPTY");
    return Buffer.concat(chunks);
  }
  async function create(key, body, type, matches) {
      const url =
        api +
        "/upload" +
        path +
        "/o?uploadType=media&ifGenerationMatch=0&name=" +
        encodeURIComponent(prefix + key);
      const res = await request(url, {
        ...options(),
        method: "POST",
        headers: { ...headers, "Content-Type": type },
        body,
      });
      if (res.status === 412) {
        if (!matches(await read(key, 5000000))) throw Error("REPORT_CONFLICT");
        return "unchanged";
      }
      if (!res.ok) throw Error("WRITE");
      return "created";
  }
  const inputKey = (day, i) => "input/" + day + "/" + ["a","b"][i] + ".xlsx";
  return {
    inputs: day => Promise.all([0,1].map(i => read(inputKey(day,i),5000000))),
    archive: async (day, files, parse) => {
      for (const [i,file] of files.entries()) {
        await create(inputKey(day,i), file,
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          old => isDeepStrictEqual(parse(old,day),parse(file,day)));
      }
    },
    save: result => create("reports/" + result.day + ".json", JSON.stringify(result),
      "application/json", old => isDeepStrictEqual(JSON.parse(old.toString("utf8")),result)),
  };
}
module.exports = { openBucket };
