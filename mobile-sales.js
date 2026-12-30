import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";
const read = path => readFileSync(path,"utf8");
const lib = read("tools/SCFB-Excel/sales.js");
export function mobileSales(files) {
  if (files.length!==2) throw Error("Two daily sales files required");
  const XLSX = runInNewContext(read("tools/SCFB-Excel/xlsx.full.min.js")+";XLSX");
  const {parseBook,combine,coverage} = Function("XLSX",lib+";return {parseBook,combine,coverage}")(XLSX);
  const data = combine(files.map(f=>parseBook([...readFileSync(f)])));
  if (coverage(data.stores).length) throw Error("Incomplete report");
  const safe = JSON.stringify(data).replaceAll("<","\\u003c");
  return "(()=>{\n"+lib+"\nlet source="+safe+";\n"+read("public/brief.js")+"\n})();";
}
