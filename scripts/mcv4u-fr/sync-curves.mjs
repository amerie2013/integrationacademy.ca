// MCV4U-FR: figures OUTSIDE the worked examples: take over the equation labels that the English curves received.
//   node scripts/mcv4u-fr/sync-curves.mjs [--write]
import fs from "fs";
import { FILES, read, readAt, block, ast, strings, auto, hasWords } from "./sync-lib.mjs";
const kids = (n) => Object.entries(n).flatMap(([k, v]) => (["type", "start", "end"].includes(k) ? [] : [].concat(v).filter((x) => x?.type)));
const calls = (s) => { const b = block(s), o = []; const go = (n) => { if (n.start >= b.start && n.end <= b.end) return; if (n.type === "CallExpression" && /^(plane|F|planeT)$/.test(n.callee.name ?? "")) o.push(n.arguments[0].properties?.find((p) => p.key?.name === "curves")?.value); kids(n).forEach(go); }; go(ast(s)); return o; };
const sq = (s, n) => (n ? s.slice(n.start, n.end).replace(/\s+/g, "") : "");
let n = 0, bad = 0;
for (const [en, fr] of FILES) {
  const O = readAt("9a88c78", en), N = read(en); let F = read(fr);
  const o = calls(O), a = calls(N), f = calls(F); if (o.length !== a.length || a.length !== f.length) { console.log("COUNT", en, o.length, a.length, f.length); bad++; continue; }
  for (let i = a.length - 1; i >= 0; i--) if (sq(O, o[i]) !== sq(N, a[i]) && sq(F, f[i]) !== sq(N, a[i])) {
    if (sq(O, o[i]) !== sq(F, f[i])) { console.log("FR differs", fr, i, sq(F, f[i]).slice(0, 200)); bad++; continue; }
    const lab = strings(N, a[i]).filter((x) => hasWords(x.body) && auto(x.body) === null); if (lab.length) { console.log("WORDS", lab.map((x) => x.body)); bad++; }
    F = F.slice(0, f[i].start) + N.slice(a[i].start, a[i].end) + F.slice(f[i].end); n++;
  }
  if (process.argv.includes("--write")) fs.writeFileSync(fr, F);
}
console.log({ figures: n, problems: bad });
