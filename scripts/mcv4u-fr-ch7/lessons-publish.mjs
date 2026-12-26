// Load the French chapter 7 lessons into the MCV4U-FR course (CID_FR).
//   node scripts/mcv4u-fr-ch7/lessons-publish.mjs --all            -> dry run (compares block count + widget list with the LIVE English lesson)
//   node scripts/mcv4u-fr-ch7/lessons-publish.mjs --all --apply    -> writes title + blocks, matched by the fixed French lesson ID
// New IDs are inserted at position N·100 + k; existing rows get title + blocks updated (backed up first).
// No --preview mode: preview files would shadow the database.
import { fitAll } from "../mcf3m/fit.mjs";
import { createClient } from "@supabase/supabase-js";
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "fs";
import { pathToFileURL } from "url";
import { resolve, join } from "path";
import { CID_FR, CID_EN } from "../mcv4u-fr/common.mjs";

const APPLY = process.argv.includes("--apply");
const N = 7;
const DIR = resolve("scripts/mcv4u-fr-ch7");
const EN = resolve("scripts/mcv4u-ch7");
let names = process.argv.slice(2).filter((a) => !a.startsWith("--"));
if (process.argv.includes("--all")) names = readdirSync(DIR).filter((f) => /^l7_\d+\.mjs$/.test(f)).map((f) => f.slice(0, -4));
if (!names.length) { console.log("Name the lessons to load (e.g. l7_1) or pass --all."); process.exit(1); }

const env = {};
for (const line of readFileSync(".env.local", "utf8").split("\n")) { const m = line.match(/^([A-Z0-9_]+)=(.*)$/); if (m) env[m[1]] = m[2].trim(); }
const db = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });

const sig = (blocks) => `${blocks.length} blocks (${blocks.filter((b) => b.type === "widget").map((b) => b.widget).join(", ")})`;
let mismatch = 0;
if (APPLY) mkdirSync(join(DIR, "backup"), { recursive: true });
const stamp = new Date().toISOString().replace(/[:.]/g, "-");
for (const n of names) {
  const base = n.endsWith(".mjs") ? n : n + ".mjs";
  const M = await import(pathToFileURL(join(DIR, base)).href);
  const E = await import(pathToFileURL(join(EN, base)).href);
  const blocks = fitAll(M.blocks());
  const k = Number(M.TITLE.split(" ")[0].split(".")[1]);
  // source of truth = the LIVE English lesson (falls back to the English source file if the row is missing)
  const { data: live, error: le } = await db.from("lessons").select("blocks, course_id").eq("id", E.ID).maybeSingle();
  if (le) throw le;
  if (live && live.course_id !== CID_EN) throw new Error(`${E.ID} is not an English MCV4U lesson`);
  const fr = sig(blocks), src = sig(E.blocks()), en = live ? sig(live.blocks ?? []) : src;
  const same = fr === en;
  if (!same) mismatch++;
  const { data: row, error } = await db.from("lessons").select("id, title, blocks, position, course_id").eq("id", M.ID).maybeSingle();
  if (error) throw error;
  if (row && row.course_id !== CID_FR) throw new Error(`${M.ID} belongs to another course`);
  console.log(`${APPLY ? "" : "[dry] "}${M.TITLE}: ${row ? `"${row.title}" ${row.blocks?.length ?? 0} blocks` : "NEW"} -> ${fr}  id ${M.ID}`);
  console.log(`      EN ${live ? "LIVE" : "source"} ${en}  ${same ? "= same structure" : "!! STRUCTURE DIFFERS"}${live && src !== en ? `  (EN source file: ${src})` : ""}`);
  if (!APPLY) continue;
  if (row) {
    writeFileSync(join(DIR, "backup", `${M.ID}.${stamp}.json`), JSON.stringify(row, null, 1));
    const up = await db.from("lessons").update({ title: M.TITLE, blocks }).eq("id", row.id);
    if (up.error) throw up.error;
  } else {
    const ins = await db.from("lessons").insert({ id: M.ID, course_id: CID_FR, title: M.TITLE, blocks, position: N * 100 + k, published: true });
    if (ins.error) throw ins.error;
    console.log(`  inserted at position ${N * 100 + k}`);
  }
}
console.log(mismatch ? `\n${mismatch} lesson(s) differ in structure from English` : "\nEvery lesson matches the English block count and widget list.");
if (!APPLY) console.log("Dry run only — re-run with --apply to write to the MCV4U-FR course.");
