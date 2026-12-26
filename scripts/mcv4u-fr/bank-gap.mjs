// read-only: live bank counts by topic and difficulty, English vs French
import { createClient } from "@supabase/supabase-js"; import fs from "fs"; import { CID_FR, CID_EN } from "./common.mjs";
const env = Object.fromEntries(fs.readFileSync(".env.local", "utf8").split("\n").map((l) => l.match(/^([A-Z0-9_]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].trim()]));
const db = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const all = async (cid) => { const o = []; for (let i = 0; ; i += 1000) { const { data, error } = await db.from("bank_questions").select("id,topic,difficulty,kind,created_at").eq("course_id", cid).order("id").range(i, i + 999); if (error) throw error; o.push(...data); if (data.length < 1000) return o; } };
const C = {}; for (const [k, cid] of [["EN", CID_EN], ["FR", CID_FR]]) for (const q of await all(cid)) { const t = `${(q.topic ?? "?").split(" ")[0]} ${q.difficulty} ${q.kind}`; (C[t] ??= { EN: 0, FR: 0 })[k]++; }
for (const t of Object.keys(C).sort()) if (C[t].EN !== C[t].FR) console.log(t, C[t]);
