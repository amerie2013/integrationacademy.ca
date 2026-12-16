// Add (or replace) the Hard level in live MFM2P lessons.
//   node scripts/mfm2p-hard/publish.mjs [1 2 …|--all] [--apply|--preview]
// Without a flag it is a dry run. --apply writes lessons.blocks (old blocks backed up in scripts/mfm2p-hard/backup/);
// --preview writes .lesson-preview/<id>.json for the local dev server (delete it afterwards).
// Existing Hard blocks are removed first, so the script can be re-run safely.
import { createClient } from "@supabase/supabase-js";
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { pathToFileURL, fileURLToPath } from "url";
import { dirname, join } from "path";

const DIR = dirname(fileURLToPath(import.meta.url));
const env = {};
for (const line of readFileSync(join(DIR, "..", "..", ".env.local"), "utf8").split("\n")) { const m = line.match(/^([A-Z0-9_]+)=(.*)$/); if (m) env[m[1]] = m[2].trim(); }
const db = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });

const args = process.argv.slice(2), apply = args.includes("--apply"), preview = args.includes("--preview");
const chs = args.includes("--all") || !args.some((a) => /^\d$/.test(a)) ? [1, 2, 3, 4, 5, 6, 7] : args.filter((a) => /^\d$/.test(a)).map(Number);

const isHard = (b) => (b.type === "html" && /🔴 Hard level/.test(b.html)) || (b.type === "widget" && b.widget === "practice" && b.props?.title === "Hard-level practice");
const cid = (await db.from("courses").select("id").eq("code", "MFM2P").single()).data.id;
const { data: lessons } = await db.from("lessons").select("id, title, blocks").eq("course_id", cid);
const backup = [];
for (const ch of chs) {
  const { H } = await import(pathToFileURL(join(DIR, `ch${ch}.mjs`)).href);
  for (const [code, [items, qs]] of Object.entries(H)) {
    const l = lessons.find((x) => x.title.startsWith(code + " "));
    if (!l) { console.log(`! no lesson ${code}`); continue; }
    const { hard } = await import(pathToFileURL(join(DIR, "lib.mjs")).href);
    const kept = (l.blocks || []).filter((b) => !isHard(b));
    const blocks = [...kept, ...hard(items, qs)];
    console.log(`${apply ? "" : "[dry] "}${l.title}: ${(l.blocks || []).length} -> ${blocks.length} blocks`);
    if (preview) { mkdirSync(".lesson-preview", { recursive: true }); writeFileSync(`.lesson-preview/${l.id}.json`, JSON.stringify({ ...l, blocks })); console.log(`  preview: http://localhost:3001/lessons/${l.id}`); }
    if (apply) {
      backup.push({ id: l.id, title: l.title, blocks: l.blocks });
      const { error } = await db.from("lessons").update({ blocks }).eq("id", l.id);
      if (error) { console.log("  ERROR", error.message); process.exitCode = 1; }
    }
  }
}
if (apply && backup.length) { mkdirSync(join(DIR, "backup"), { recursive: true }); const f = join(DIR, "backup", `blocks-${Date.now()}.json`); writeFileSync(f, JSON.stringify(backup)); console.log("backup:", f); }
