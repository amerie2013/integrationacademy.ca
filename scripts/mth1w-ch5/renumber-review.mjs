// ONE-OFF (applied 2026-12-07): the chapter review was "5.9 Chapter 5 Review"; the new topic
// "5.9 Angles and Parallel Lines" takes 5.9, so the review lesson is renamed to 5.10 (same id, blocks untouched).
//   node scripts/mth1w-ch5/renumber-review.mjs          -> dry run
//   node scripts/mth1w-ch5/renumber-review.mjs --apply  -> renames the row
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "fs";
const env = {}; for (const l of readFileSync(".env.local", "utf8").split("\n")) { const m = l.match(/^([A-Z0-9_]+)=(.*)$/); if (m) env[m[1]] = m[2].trim(); }
const db = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const ID = "5c5e7c1a-0a59-4d1e-9c59-c5a9f0000509";
const { data: row, error } = await db.from("lessons").select("id, title, position").eq("id", ID).single();
if (error) throw error;
console.log(`now: ${row.title} (position ${row.position})`);
if (row.title === "5.10 Chapter 5 Review") { console.log("already renamed"); process.exit(0); }
if (!process.argv.includes("--apply")) { console.log("dry run — use --apply"); process.exit(0); }
const up = await db.from("lessons").update({ title: "5.10 Chapter 5 Review" }).eq("id", ID);
if (up.error) throw up.error;
console.log("renamed to 5.10 Chapter 5 Review");
