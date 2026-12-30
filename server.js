import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
const files = {
  "/office.js": "public/office.js",
  "/manifest.webmanifest": "public/manifest.webmanifest",
  "/192.png": "public/192.png",
  "/512.png": "public/512.png",
  "/": "public/index.html",
  "/app.js": "public/app.js",
  "/style.css": "public/style.css",
  "/icons.js": "node_modules/lucide/dist/umd/lucide.min.js",
  "/font.woff2":
    "node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
};
const demo = process.argv.includes("--mobile-demo");
if (demo)
  Object.assign(files, {
    "/": "public/sc.html",
    "/sc.js": "public/sc.js",
    "/sc.css": "public/sc.css",
    "/manifest.webmanifest": "public/sc.webmanifest",
  });
const personal = demo && process.argv.includes("--sales-preview");
let brief;
if (personal) {
  const { mobileSales } = await import("./mobile-sales.js");
  brief = mobileSales(process.argv.slice(process.argv.indexOf("--sales-preview")+1));
  files["/xlsx.js"] = "tools/SCFB-Excel/xlsx.full.min.js";
}
const key = demo ? undefined : process.env.OPENAI_API_KEY;
const port = Number(process.env.PORT || (demo ? 3002 : 3000));
createServer(async (req, res) => {
  const reply = (status, body) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(body));
  };
  try {
    const path = req.url.split("?")[0];
    if (personal) {
      res.setHeader("Cache-Control","private, no-store");
      res.setHeader("Cross-Origin-Resource-Policy","same-origin");
      res.setHeader("X-Content-Type-Options","nosniff");
      if (path === "/brief.js" && req.method === "GET") {
        res.writeHead(200, {"Content-Type":"text/javascript; charset=utf-8"});
        return res.end(brief);
      }
    }
    if (req.method === "GET" && Object.hasOwn(files, path)) {
      const file = files[path],
        data = await readFile(file);
      res.setHeader(
        "Content-Type",
        {
          ".png": "image/png",
          ".webmanifest": "application/manifest+json",
          ".html": "text/html",
          ".js": "text/javascript",
          ".css": "text/css",
          ".woff2": "font/woff2",
        }[extname(file)],
      );
      if (personal && path === "/") return res.end(data.toString().replace("</head>",
        '<script defer src="/xlsx.js"></script><script defer src="/brief.js"></script></head>'));
      res.end(data);
    } else if (path === "/config") reply(200, { enabled: !!key });
    else if (path === "/step" && req.method === "POST") {
      if (!key)
        return reply(503, { error: "서버에 OPENAI_API_KEY가 필요합니다." });
      if (
        !["localhost", "127.0.0.1"].some(
          (h) => req.headers.origin === "http://" + h + ":" + port,
        ) ||
        req.headers["content-type"] !== "application/json"
      )
        return reply(403, { error: "로컬 브라우저에서 실행하세요." });
      let raw = "";
      req.setEncoding("utf8");
      for await (const part of req) {
        raw += part;
        if (raw.length > 64000)
          return reply(413, { error: "대화가 너무 깁니다." });
      }
      const { role, phase, context } = JSON.parse(raw);
      const instruction = {
        chat: "가장 최근 사용자 메시지에 팀원으로서 직접 답하고, 진행 중인 일과 제안을 구분하세요.",
        plan: "세 담당자에게 각각 구체적인 작업을 배정하세요.",
        work: "배정된 일에 대한 실제 초안이나 분석 결과를 작성해 검토자에게 전달하세요.",
        review: "세 결과의 누락과 충돌을 검토하고 수정안을 제시하세요.",
        report:
          "검토 의견을 반영해 사용자가 바로 쓸 수 있는 최종 결과물을 작성하세요.",
      }[phase];
      if (!instruction) return reply(400, { error: "단계를 확인하세요." });
      const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + key,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
          store: false,
          instructions:
            "당신은 팀의 " +
            role +
            "입니다. " +
            instruction +
            " 한국어로 공개할 업무 메시지만 작성하세요. 내부 추론은 제외하세요. 외부 작업을 실행했다고 주장하지 마세요. " +
            (phase === "report" ? "1200자 이내" : "400자 이내"),
          input: context,
          max_output_tokens: 1800,
        }),
        signal: AbortSignal.timeout(90000),
      });
      const data = await response.json();
      const message = data.output
        ?.flatMap((x) => x.content || [])
        .map((x) => x.text)
        .join("")
        .trim();
      if (!response.ok || !message || data.status === "incomplete")
        return reply(502, {
          error:
            "AI 응답 실패 (" +
            response.status +
            "). 연결과 모델 설정을 확인하세요.",
        });
      reply(200, { message });
    } else reply(404, {});
  } catch {
    reply(500, {
      error: "요청 처리에 실패했습니다. 네트워크와 요청 내용을 확인하세요.",
    });
  }
}).listen(port, demo ? "0.0.0.0" : "127.0.0.1", () =>
  console.log("Orbit listening on " + port),
);
