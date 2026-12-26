// Lists every distinct English text of out/en.json that needs French -> fr/en.tsv (number|where|text). Keeps numbers stable.
import fs from "fs"; import { walker, words } from "./i18n.mjs"; import { split } from "./parts.mjs";
const D = new URL("./", import.meta.url), src = JSON.parse(fs.readFileSync(new URL("out/en.json", D), "utf8")), S = new Map();
const w = walker((full, where) => { const t = split(full).core; if (!words(t)) return full; const e = S.get(t); if (e) e.n++; else S.set(t, { where, n: 1 }); return full; });
const same = [["lessons", w.lesson], ["worksheets", w.worksheet], ["assignments", w.assignment], ["bank", w.bank]].map(([k, f]) => [k, src[k].filter((x) => JSON.stringify(f(x)) !== JSON.stringify(x)).length]);
fs.mkdirSync(new URL("fr/", D), { recursive: true });
const rows = [...S].map(([t, e]) => ({ t, ...e })); fs.writeFileSync(new URL("fr/all.json", D), JSON.stringify(rows));
const by = {}; for (const r of rows) { const k = r.where.replace(/^\S+ /, ""); (by[k] ??= [0, 0])[0]++; by[k][1] += r.t.length; }
console.log(rows.length, "texts,", rows.reduce((s, r) => s + r.t.length, 0), "characters", JSON.stringify(by, null, 0)); console.log("round trip differences (must be 0):", JSON.stringify(same), "bad iframe data", walker.badData ?? 0);
// fr/en-u<N>.txt: the same texts for reading, one unit per file, "index|text"
for (const u of [1, 2, 3, 4, 5, 6, 7]) { let k = "", o = ""; rows.map((r, i) => ({ ...r, i })).filter((r) => r.where.startsWith(u + ".")).sort((a, b) => a.where.split(" ")[0].localeCompare(b.where.split(" ")[0]) || 0).forEach((r) => { if (r.where !== k) { k = r.where; o += `#${k}\n`; } o += `${r.i}|${r.t.replace(/\n\s*/g, "⏎")}\n`; }); fs.writeFileSync(new URL(`fr/en-u${u}.txt`, D), o); console.log(u, o.length); }
