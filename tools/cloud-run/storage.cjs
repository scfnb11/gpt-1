// Cloud Run service identity only. Never forward authorization on redirects.
const { isDeepStrictEqual } = require("node:util");
const api = "https://storage.googleapis.com";
async function openBucket(bucket, request = fetch) {
  if (!/^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$/.test(bucket || ""))
    throw Error("BUCKET_NAME");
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
      api + path + "/o/" + encodeURIComponent(key) + "?alt=media",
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
  return {
    inputs: (day) =>
      Promise.all(
        ["a", "b"].map((id) =>
          read("input/" + day + "/" + id + ".xlsx", 5000000),
        ),
      ),
    async save(result) {
      const key = "reports/" + result.day + ".json";
      const url =
        api +
        "/upload" +
        path +
        "/o?uploadType=media&ifGenerationMatch=0&name=" +
        encodeURIComponent(key);
      const res = await request(url, {
        ...options(),
        method: "POST",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify(result),
      });
      if (res.status === 412) {
        const old = JSON.parse((await read(key, 65536)).toString("utf8"));
        if (!isDeepStrictEqual(old, result)) throw Error("REPORT_CONFLICT");
        return "unchanged";
      }
      if (!res.ok) throw Error("WRITE");
      return "created";
    },
  };
}
module.exports = { openBucket };
