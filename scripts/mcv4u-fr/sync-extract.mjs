// lists what still has to be translated: node scripts/mcv4u-fr/sync-extract.mjs  -> i18n/todo.json (frozen ids) + i18n/tm.json
import fs from "fs";
import { FILES, read, readAt, block, strings, mask, hasWords, auto } from "./sync-lib.mjs";
const D = "scripts/mcv4u-fr/i18n/", OLD = "9a88c78";
const tm = {}, conflicts = [];
let paired = 0, unpaired = [];
const kids = (n) => Object.entries(n).flatMap(([k, v]) => (["type", "start", "end"].includes(k) ? [] : Array.isArray(v) ? v.filter((x) => x?.type).length === v.length ? v : [] : v?.type ? [v] : []));
let ws = false;
function pair(a, sa, b, sb) {
  if (!a || !b) return;
  const S = (n) => n.type === "Literal" && typeof n.value === "string" ? n : n.type === "TemplateLiteral" ? n : n.type === "TaggedTemplateExpression" ? n.quasi : null;
  const x = S(a), y = S(b);
  if (x && y) {
    const m = mask(sa.slice(x.start + 1, x.end - 1), ws), f = mask(sb.slice(y.start + 1, y.end - 1), ws);
    if (hasWords(m.key)) { paired++;
      const same = m.parts.map((p) => f.parts.indexOf(p));
      // translation as masked text numbered by the ENGLISH pieces
      const map = f.parts.map((p) => m.parts.indexOf(p));
      if (map.every((i) => i >= 0) && f.parts.length === m.parts.length) { const fr = f.key.replace(/⟦(\d+)⟧/g, (_, i) => `⟦${map[i - 1] + 1}⟧`); if (tm[m.key] && tm[m.key] !== fr) conflicts.push(m.key); tm[m.key] ??= fr; }
      else tm["=" + sa.slice(x.start + 1, x.end - 1)] = sb.slice(y.start + 1, y.end - 1);
    } return;
  }
  if (a.type !== b.type) { unpaired.push(a.type); return; }
  const A = kids(a), B = kids(b); if (A.length !== B.length) { unpaired.push(a.type + A.length + "/" + B.length); }
  A.forEach((k, i) => pair(k, sa, B[i], sb));
}
for (const [en, fr] of FILES) { ws = en.includes("/ws/"); const a = readAt(OLD, en), b = read(fr); pair(block(a), a, block(b), b); }
const todo = {}, inMath = {}; let id = 0, tot = 0, reused = 0;
for (const [en] of FILES) { ws = en.includes("/ws/");
  const s = read(en), b = block(s);
  for (const x of strings(s, b)) {
    const m = mask(x.body, ws);
    for (const p of m.parts) for (const t of p.match(/\\(?:text|mathrm|textbf)\{[^{}]*\}/g) ?? []) if (/[A-Za-z]{2}/.test(t.replace(/\\\w+/, ""))) inMath[t] = (inMath[t] ?? 0) + 1;
    if (!hasWords(m.key)) continue; tot++;
    if (tm[m.key] || tm["=" + x.body] || auto(m.key) !== null) { reused++; continue; }
    if (!todo[m.key]) todo[m.key] = { id: ++id, file: en.replace(/scripts\/mcv4u-|\.mjs/g, ""), body: x.body };
  }
}
fs.writeFileSync(D + "tm.json", JSON.stringify(tm, null, 1));
fs.writeFileSync(D + "todo.json", JSON.stringify(todo, null, 1));
fs.writeFileSync(D + "math-text.json", JSON.stringify(inMath, null, 1));
console.log({ paired, unpaired: unpaired.length, sample: unpaired.slice(0, 12), conflicts: conflicts.length, tot, reused, todo: id, chars: Object.keys(todo).join("").length, mathTexts: Object.keys(inMath).length });
