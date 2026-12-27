// Loads out/en.json into the live MCT4C course (or out/fr.json into MCT4C-FR with --fr). In place: rows are matched by id,
// nothing is deleted, no other course is touched. Dry run unless --apply. --preview writes .lesson-preview files for localhost.
//   node scripts/mct4c/load.mjs [1 2.3 …] [--fr] [--apply|--preview] [--only=lessons,worksheets,assignments,bank]
// English: a live row must still equal base.json (or what an earlier run wrote, out/live-keys.json), so an edit made
// on the site meanwhile is reported instead of overwritten.
import fs from "fs"; import path from "path"; import crypto from "crypto"; import { fileURLToPath } from "url"; import { createClient } from "@supabase/supabase-js";
const D = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(D, "..", ".."), args = process.argv.slice(2), FR = args.includes("--fr"), APPLY = args.includes("--apply"), PREVIEW = args.includes("--preview");
const env = {}; for (const l of fs.readFileSync(path.join(ROOT, ".env.local"), "utf8").split("\n")) { const m = l.match(/^([A-Z0-9_]+)=(.*)$/); if (m) env[m[1]] = m[2].trim(); }
const db = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const src = JSON.parse(fs.readFileSync(path.join(D, "out", FR ? "fr.json" : "en.json"), "utf8")), BF = path.join(D, "backup", "live-before.json"), base = JSON.parse(fs.readFileSync(fs.existsSync(BF) ? BF : path.join(D, "base.json"), "utf8")); // the course exactly as it was live (base.json has corrections)
const CODE = FR ? "MCT4C-FR" : "MCT4C", slug = CODE.toLowerCase();
const sel = args.filter((a) => /^\d/.test(a)), ok = (c) => !sel.length || sel.some((s) => c === s || (!s.includes(".") && c.startsWith(s + "."))), ONLY = (args.find((a) => a.startsWith("--only=")) ?? "").slice(7).split(",").filter(Boolean), want = (k) => !ONLY.length || ONLY.includes(k);
const die = (m) => { console.error("STOP: " + m); process.exit(1); };
const must = async (q) => { for (let i = 0; ; i++) { const r = await q(); if (!r.error) return r.data; if (i >= 3) die(r.error.message); await new Promise((s) => setTimeout(s, 800 * (i + 1))); } };
const cs = await must(() => db.from("courses").select("id,code").eq("code", CODE)); if (cs.length !== 1) die(`${cs.length} courses ${CODE}`);
const CID = cs[0].id; if (CID !== src.course.id) die("course id differs from the source file");
const all = async (t, cols) => { const o = []; for (let f = 0; ; f += 1000) { const d = await must(() => db.from(t).select(cols).eq("course_id", CID).order("id").range(f, f + 999)); o.push(...d); if (d.length < 1000) return o; } };
const canon = (v) => Array.isArray(v) ? v.map(canon) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canon(v[k])])) : v;
export const same = (a, b) => JSON.stringify(canon(a)) === JSON.stringify(canon(b));
const hash = (v) => crypto.createHash("sha1").update(JSON.stringify(canon(v))).digest("hex");
const KF = path.join(D, "out", `live-keys${FR ? "-fr" : ""}.json`), keys = fs.existsSync(KF) ? JSON.parse(fs.readFileSync(KF, "utf8")) : {};
const pool = async (xs, n, f) => { const q = [...xs]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await f(q.shift()); })); };
const up = async (bucket, key, body, type) => { if (APPLY || PREVIEW) await must(() => db.storage.from(bucket).upload(key, body, { upsert: true, contentType: type })); return db.storage.from(bucket).getPublicUrl(key).data.publicUrl; };
const figUrl = (code, name, svg) => up("graph-images", `${slug}-${code.replace(".", "-")}/${name}-${crypto.createHash("sha1").update(svg).digest("hex").slice(0, 8)}.svg`, Buffer.from(svg), "image/svg+xml");
const stat = { change: 0, same: 0, insert: 0, conflict: 0 }, stamp = Date.now(), old = {};
const PV = path.join(ROOT, ".lesson-preview");
async function put(table, id, row, live, baseRow, extra = {}) {
  if (live && same(Object.fromEntries(Object.keys(row).map((k) => [k, live[k]])), row)) { stat.same++; keys[id] = hash(row); return; }
  if (live && !FR) { const cur = Object.fromEntries(Object.keys(row).map((k) => [k, live[k]])), was = Object.fromEntries(Object.keys(row).map((k) => [k, baseRow[k]])); if (!same(cur, was) && hash(cur) !== keys[id]) { stat.conflict++; console.log(`CONFLICT ${table} ${id}: changed on the site since the audit, skipped`); return; } }
  if (!live && !FR) { stat.conflict++; console.log(`MISSING ${table} ${id}`); return; }
  stat[live ? "change" : "insert"]++; if (!APPLY) return;
  if (live) (old[table] ??= []).push(live);
  await must(() => live ? db.from(table).update(row).eq("id", id).eq("course_id", CID).select("id") : db.from(table).insert({ id, course_id: CID, ...extra, ...row }).select("id"));
  keys[id] = hash(row);
}
// widgets whose code is not deployed yet can be listed here; their lesson blocks are then held back so the live page never
// shows "Unknown widget". Empty since compositeSolid (4.6) went live.
const HOLD = [];
const live = (blocks) => blocks.filter((b, i) => !HOLD.includes(b.widget) && !HOLD.includes(blocks[i + 1]?.widget));
const byId = (xs) => new Map(xs.map((x) => [x.id, x])), codeOf = (t) => t.match(/\d\.\d/)[0];
if (PREVIEW) fs.mkdirSync(PV, { recursive: true });
if (want("lessons")) { const L = byId(await all("lessons", "id,title,blocks")), B = byId(base.lessons);
  await pool(src.lessons.filter((l) => ok(codeOf(l.title))), 6, async (l) => { if (PREVIEW) { fs.writeFileSync(path.join(PV, l.id + ".json"), JSON.stringify({ ...l, course_id: CID })); return; } await put("lessons", l.id, { title: l.title, blocks: live(l.blocks) }, L.get(l.id), B.get(l.id), { position: l.position, published: true, free_preview: l.free_preview ?? false }); }); }
if (want("assignments")) { const L = byId(await all("assignments", "id,title,description")), B = byId(base.assignments);
  await pool(src.assignments.filter((a) => ok(codeOf(a.title))), 6, async (a) => { const urls = {}; for (const [k, svg] of Object.entries(a.figs)) urls[k] = await figUrl(codeOf(a.title), "asg-" + k, svg);
    const description = a.lines.map((l) => l.replace(/\s*\[\[(\w+)\|([^\]]*)\]\]/g, (_, k, c) => ` ![${c}](${urls[k]})`)).join("\n");
    if (PREVIEW) { fs.writeFileSync(path.join(PV, a.id + ".json"), JSON.stringify({ title: a.title, description, course_id: CID })); return; }
    await put("assignments", a.id, { title: a.title, description }, L.get(a.id), B.get(a.id), { published: true, tutor_enabled: a.tutor_enabled ?? true, free_preview: a.free_preview ?? false }); }); }
if (want("bank")) { const L = byId(await all("bank_questions", "id,topic,difficulty,kind,prompt,choices,answer,tolerance,feedback,image_url")), B = byId(base.bank), n = {};
  const rows = src.bank.filter((q) => ok(codeOf(q.topic))).map((q) => ({ ...q, k: `${q.difficulty}-q${(n[q.topic + q.difficulty] = (n[q.topic + q.difficulty] ?? 0) + 1)}` }));
  const pv = []; await pool(rows, 12, async (q) => { const row = { topic: q.topic, difficulty: q.difficulty, kind: q.kind, prompt: q.prompt, choices: q.choices, answer: q.answer, tolerance: q.tolerance, feedback: q.feedback, image_url: q.fig ? await figUrl(codeOf(q.topic), q.k, q.fig) : null };
    if (PREVIEW) { pv.push({ id: q.id, course_id: CID, points: 1, ...row }); return; } await put("bank_questions", q.id, row, L.get(q.id), B.get(q.id), { points: q.points ?? 1, lesson_id: q.lesson_id ?? null }); });
  if (PREVIEW) fs.writeFileSync(path.join(PV, `bank-${CID}.json`), JSON.stringify(pv)); }
if (want("worksheets") && !PREVIEW) { const L = byId(await all("worksheets", "id,code,title,content,worksheet_url,worksheet_name")), B = byId(base.worksheets);
  await pool(src.worksheets.filter((w) => ok(w.code)), 5, async (w) => { const pdf = fs.readFileSync(path.join(D, "out", FR ? "ws-fr" : "ws", w.code + ".pdf")), key = `${CID}/${slug}_${w.code}_worksheet.pdf`, c = w.content;
    // the site's worksheet editor knows examples/questions/answers: the hard part is appended there (figures live in the PDF only)
    const content = { ...c, examples: [...c.examples.map(({ fig, q, plot, ...e }) => e), ...c.hardExamples.map((e) => ({ t: `${FR ? "Niveau difficile" : "Hard level"}: ${e.t}`, body: `${e.q}\\soln ${e.steps.join("\\\\ ")}\\\\ \\textbf{${FR ? "Réponse :" : "Answer:"}} ${e.ans}` }))], questions: [...c.questions, ...c.hardQuestions.map((q) => ({ ask: q.ask, ws: q.ws, grid: false, challenge: true }))], answers: [...c.answers, ...c.hardQuestions.map((q) => q.ans)] };
    delete content.figs; delete content.hardExamples; delete content.hardQuestions;
    const url = (await up("worksheets", key, pdf, "application/pdf")) + "?v=" + hash(content).slice(0, 6) + crypto.createHash("sha1").update(fs.readFileSync(path.join(D, "out", FR ? "ws-fr" : "ws", w.code + ".tex"))).digest("hex").slice(0, 6);
    await put("worksheets", w.id, { title: w.title, content, worksheet_url: url, worksheet_name: `${w.code} worksheet.pdf`.replace("worksheet", FR ? "fiche" : "worksheet") }, L.get(w.id), B.get(w.id), { code: w.code, position: w.position, published: true, free_preview: w.free_preview ?? false }); }); }
if (APPLY) { fs.writeFileSync(KF, JSON.stringify(keys)); if (Object.keys(old).length) { fs.mkdirSync(path.join(D, "backup"), { recursive: true }); fs.writeFileSync(path.join(D, "backup", `${slug}-${stamp}.json`), JSON.stringify(old)); } }
console.log(`${CODE} ${APPLY ? "APPLIED" : PREVIEW ? "PREVIEW" : "dry run"}: ${JSON.stringify(stat)}`); if (stat.conflict) process.exitCode = 1;
