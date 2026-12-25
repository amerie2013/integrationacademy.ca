// MCF3M-FR: read-only comparison of live French vs English course counts, and of what each lesson holds.
//   node scripts/mcf3m-fr/verify-live.mjs
import { db } from "./db.mjs";
import { CID, CID_EN } from "./plan.mjs";
const cnt = async (t, f) => { let q = db.from(t).select("id", { count: "exact", head: true }); for (const [k, v] of Object.entries(f)) q = q.eq(k, v); const r = await q; if (r.error) throw r.error; return r.count; };
const res = {};
for (const [k, cid] of Object.entries({ FR: CID, EN: CID_EN })) {
  const out = {};
  for (const t of ["lessons", "worksheets", "assignments", "bank_questions"]) out[t] = await cnt(t, { course_id: cid });
  for (const d of ["easy", "medium", "hard"]) out[d] = await cnt("bank_questions", { course_id: cid, difficulty: d });
  out.written = await cnt("bank_questions", { course_id: cid, kind: "long_answer" });
  const { data: L } = await db.from("lessons").select("id,title,position,blocks").eq("course_id", cid).order("position");
  out.blocks = L.reduce((s, l) => s + (l.blocks?.length ?? 0), 0); out.order = L.every((l, i) => l.position === i) ? "ok" : "gaps";
  res[k] = out; console.log(k, JSON.stringify(out)); if (k === "FR") console.log(L.map((l) => l.title).join(" | "));
}
console.log(JSON.stringify(res.FR) === JSON.stringify(res.EN) ? "SAME COUNTS" : "DIFFERENT COUNTS");
