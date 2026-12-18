import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { analyze, chartSvg, DEMO, type Summary } from "./core.ts";
import { PAGE } from "./pagina.ts";
const TITLES: Record<string, string> = { en: "ARA 1537 — Insurance Claim Planner (demo, 2026-12-18)", pt: "ARA 1537 — Planejador de Sinistro de Seguro (demo, 2026-12-18)", es: "ARA 1537 — Planificador de Reclamación de Seguro (demo, 2026-12-18)" };
function show(s: Summary, lang: string): void {
  console.log(TITLES[lang] ?? TITLES.en);
  console.log(`headline ${s.headline} · status ${s.status}`);
  for (const m of s.metrics) console.log(`- ${m.label}: ${m.value}`);
  for (const r of s.rows) console.log(`  * ${r.name} — ${r.detail} [${r.status}]`);
  console.log("actions: " + s.actions.join(", "));
}
const args = process.argv.slice(2);
const langIdx = args.indexOf("--lang");
const lang = langIdx >= 0 ? args[langIdx + 1] : "en";
const cmd = args[0] ?? "demo";
if (cmd === "--version" || cmd === "version") console.log("ara1537 1.0.0");
else if (cmd === "demo") show(analyze(DEMO), lang);
else if (cmd === "analyze") {
  if (!args[1]) { console.error("usage: ara1537 analyze exemplo/input.json"); process.exit(2); }
  show(analyze(JSON.parse(readFileSync(args[1], "utf8"))), lang);
} else if (cmd === "grafico") process.stdout.write(chartSvg(analyze(DEMO)));
else if (cmd === "serve") {
  createServer((req, res) => {
    if (req.url === "/api/health") { res.writeHead(200, { "Content-Type": "application/json" }); res.end('{"ok":true,"agente":"ara1537","porta":15370}'); }
    else if (req.url === "/api/demo") { res.writeHead(200, { "Content-Type": "application/json" }); res.end(JSON.stringify(analyze(DEMO))); }
    else if (req.url === "/api/analyze" && req.method === "POST") {
      let body = ""; req.on("data", (c) => (body += c));
      req.on("end", () => {
        try { res.writeHead(200, { "Content-Type": "application/json" }); res.end(JSON.stringify(analyze(JSON.parse(body)))); }
        catch (e) { res.writeHead(400, { "Content-Type": "application/json" }); res.end(JSON.stringify({ error: String(e) })); }
      });
    } else if (req.url === "/" || req.url === "/index.html") { res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }); res.end(PAGE); }
    else { res.writeHead(404, { "Content-Type": "application/json" }); res.end('{"error":"not found"}'); }
  }).listen(15370, "127.0.0.1", () => console.log("ARA 1537 Insurance Claim Planner at http://127.0.0.1:15370"));
} else { console.error("commands: demo | analyze <file.json> | grafico | serve | --version [--lang en|pt|es]"); process.exit(2); }
