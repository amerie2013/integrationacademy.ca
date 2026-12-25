// MCF3M-FR: creates the French course row (unpublished) if it doesn't exist. Publishing happens in description.mjs --apply.
//   node scripts/mcf3m-fr/create-course.mjs [--apply]
import { db } from "./db.mjs";
import { CID as ID, CID_EN } from "./plan.mjs";
const { data: have, error } = await db.from("courses").select("id,code").or(`id.eq.${ID},code.eq.MCF3M-FR`);
if (error) throw error;
if (have.length) { console.log("exists", have); process.exit(0); }
const { data: en } = await db.from("courses").select("teacher_id").eq("id", CID_EN).single();
const row = { id: ID, teacher_id: en.teacher_id, code: "MCF3M-FR", title: "Fonctions et applications (MCF3M)", level: "11", language: "fr", published: false,
  description: "Modèles de fonctions, 11e année, préparation à l'université ou au collège (MCF3M), offert en français." };
console.log(row);
if (!process.argv.includes("--apply")) { console.log("Dry run."); process.exit(0); }
const r = await db.from("courses").insert(row); if (r.error) throw r.error; console.log("created");
