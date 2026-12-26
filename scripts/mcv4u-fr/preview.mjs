// writes the worked examples of some French lessons to one HTML page for a visual check:  node scripts/mcv4u-fr/preview.mjs out.html 3_5 7_5 …
import fs from "fs"; import path from "path"; import { pathToFileURL } from "url"; import { fitAll } from "../mcf3m/fit.mjs";
const [out, ...ls] = process.argv.slice(2); let h = "";
for (const l of ls) { const M = await import(pathToFileURL(path.resolve(`scripts/mcv4u-fr-ch${l[0]}/l${l}.mjs`)).href); const b = fitAll(M.blocks()).filter((x) => x.type === "html" && /Exemples résolus/.test(x.html)); h += `<h1>${M.TITLE}</h1>` + b.map((x) => x.html).join("<hr>"); }
fs.writeFileSync(out, `<meta charset=utf8><link rel=stylesheet href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css"><script src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js"></script><script src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js"></script><body style="max-width:820px;margin:20px auto;font-family:Inter,Arial" onload="renderMathInElement(document.body)">${h}`);
console.log(h.length);
