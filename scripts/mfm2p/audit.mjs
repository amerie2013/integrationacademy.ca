// node scripts/mfm2p/audit.mjs [dumpfile] [--fr] — read-only: per-topic counts of what is live in MFM2P (or MFM2P-FR).
import { readFileSync, writeFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";
const env = Object.fromEntries(readFileSync(new URL("../../.env.local", import.meta.url), "utf8").split(/\r?\n/).filter((l) => l.includes("=")).map((l) => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim().replace(/^"|"$/g, "")]));
const db = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const { data: all } = await db.from("courses").select("*").like("code", "MFM2P%");
console.log("courses:", all.map((c) => `${c.code} "${c.title}" ${c.id} pub=${c.published} level=${c.level}`).join(" | "));
const course = all.find((c) => c.code === (process.argv.includes("--fr") ? "MFM2P-FR" : "MFM2P"));
if (!course) process.exit();
const get = async (t) => {
  const n = (await db.from(t).select("*", { count: "exact", head: true }).eq("course_id", course.id));
  if (n.error) return { t, err: n.error.message, rows: [] };
  const parts = await Promise.all(Array.from({ length: Math.ceil(n.count / 500) }, (_, i) => db.from(t).select("*").eq("course_id", course.id).order("id").range(i * 500, i * 500 + 499)));
  return { t, rows: parts.flatMap((p) => { if (p.error) throw p.error; return p.data; }) };
};
const [L, B, A, W] = await Promise.all(["lessons", "bank_questions", "assignments", "worksheets"].map(get));
for (const x of [L, B, A, W]) console.log(x.t, x.err ?? x.rows.length, x.rows[0] ? Object.keys(x.rows[0]).join(",") : "");
const f = process.argv[2]; if (f && !f.startsWith("--")) writeFileSync(f, JSON.stringify({ course, lessons: L.rows, bank: B.rows, assignments: A.rows, worksheets: W.rows }));
for (const l of L.rows.sort((a, b) => a.position - b.position)) {
  const code = l.title.split(" ")[0], h = JSON.stringify(l.blocks), html = l.blocks.filter((b) => b.type === "html").map((b) => b.html).join("");
  const bq = B.rows.filter((b) => b.lesson_id === l.id || b.topic === l.title), c = (d) => bq.filter((b) => b.difficulty === d && b.kind !== "long_answer").length;
  const as = A.rows.filter((a) => a.title.includes(code + " ")), ws = W.rows.filter((w) => w.code === code);
  console.log(`${l.position} ${l.title} pub=${l.published} | types ${l.blocks.map((b) => b.widget ?? b.type[0]).join(",")} svg=${(html.match(/<svg/g) || []).length} chars=${html.length} hard=${/Hard level/.test(html)} | bank ${c("easy")}/${c("medium")}/${c("hard")} long=${bq.filter((b) => b.kind === "long_answer").length} img=${bq.filter((b) => b.image_url || /<img|<svg|!\[/.test(b.prompt)).length} | asg ${as.map((a) => (a.description || "").length + (/hard|challenge/i.test(a.description) ? "H" : "")).join()} | ws ${ws.length}`);
}
