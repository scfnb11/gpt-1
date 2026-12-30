import { readFileSync, writeFileSync } from "node:fs";
const read = (path) => readFileSync(path, "utf8");
const sc = process.argv.includes("--sc");
const js = [
  "node_modules/lucide/dist/umd/lucide.min.js",
  "public/office.js",
  sc ? "public/sc.js" : "public/app.js",
]
  .map((path) => "<script>" + read(path) + "</script>")
  .join("\n");
const css = read(sc ? "public/sc.css" : "public/style.css").replace(
  /@font-face\s*\{[^}]*\}/,
  "",
);
const html = read(sc ? "public/sc.html" : "public/index.html")
  .replace(/<link[^>]*>|<script[^>]*><\/script>/g, "")
  .replace("</head>", () => "<style>" + css + "</style></head>")
  .replace(
    "</body>",
    () => "<script>window.orbitDemo=true</script>" + js + "</body>",
  );
writeFileSync(
  process.argv[2] || "Orbit.html",
  html + "\n<!--\n" + read("node_modules/lucide/LICENSE") + "\n-->",
);
