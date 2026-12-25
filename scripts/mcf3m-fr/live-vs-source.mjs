// MCF3M-FR — read-only: is the live English MCF3M still identical to scripts/mcf3m? Prints every difference.
import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import { CID, LESSONS } from "../mcf3m/plan.mjs";
import { fitAll } from "../mcf3m/fit.mjs";
const env = {}; for (const l of fs.readFileSync(".env.local", "utf8").split("\n")) { const m = l.match(/^([A-Z0-9_]+)=(.*)$/); if (m) env[m[1]] = m[2].trim(); }
const db = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const imp = (p) => import(pathToFileURL(path.resolve("scripts/mcf3m", p)).href);
const all = async (t, sel) => { let out = [], i = 0; for (;;) { const { data, error } = await db.from(t).select(sel).eq("course_id", CID).order("id").range(i, i + 499); if (error) throw error; out.push(...data); if (data.length < 500) return out; i += 500; } };
// block ids are random per build, so they are ignored
const canon = (x) => JSON.stringify(x, (k, v) => k === "id" && /^[wb]?[a-z0-9]{6,}$/.test(v) ? undefined : (v && typeof v === "object" && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort()) : v));
const [les, bank, asg, ws] = await Promise.all([all("lessons", "id,title,position,published,blocks"), all("bank_questions", "id,topic,difficulty,kind,prompt,feedback,choices,answer,image_url,lesson_id"), all("assignments", "id,title,description,published"), all("worksheets", "id,code,title,position,published,content")]);
console.log({ lessons: les.length, bank: bank.length, written: bank.filter((b) => b.kind === "long_answer").length, asg: asg.length, ws: ws.length });
let diff = 0;
for (const [code, title, id] of LESSONS) {
  const M = await imp(`ch${code[0]}/l${code.replace(".", "_")}.mjs`), b = JSON.parse(JSON.stringify(fitAll(M.blocks()))), L = les.find((x) => x.id === id);
  if (canon(L?.blocks) !== canon(b)) { diff++; console.log("LESSON differs", code, L?.blocks?.length, b.length, L.blocks.map((x, i) => (canon(x) === canon(b[i]) ? "" : `#${i} ${x.type}`)).filter(Boolean).join(" ")); }
  if (/Review$/.test(title)) continue;
  const h = await imp(`ch${code[0]}/bank/h${code.replace(".", "_")}.mjs`), em = await imp(`ch${code[0]}/bank/em${code.replace(".", "_")}.mjs`);
  for (const [d, S] of [["easy", em.E], ["medium", em.M], ["hard", h.Q]]) {
    const rows = bank.filter((r) => r.topic === `${code} ${title}` && r.difficulty === d && r.kind !== "long_answer");
    const miss = S.filter((q) => { const r = rows.find((r) => r.prompt === q.prompt); return !r || canon(r.answer) !== canon(q.answer) || r.feedback !== q.feedback || !!r.image_url !== !!q.fig; });
    if (rows.length !== S.length || miss.length) { diff++; console.log("BANK differs", code, d, rows.length, S.length, miss.length, miss[0]?.prompt.slice(0, 80)); }
  }
}
for (let ch = 1; ch <= 8; ch++) for (const a of (await imp(`ch${ch}/asg.mjs`)).ASSIGNMENTS) { const L = asg.find((x) => x.title === a.title); const strip = (s) => s.replace(/\s*!\[[^\]]*\]\([^)]*\)/g, "").replace(/\s*\[\[[^\]]*\]\]/g, ""); if (!L || strip(L.description) !== strip(a.lines.join("\n"))) { diff++; console.log("ASG differs", a.code, !!L); } }
console.log(diff ? `${diff} difference(s)` : "live English = source");
