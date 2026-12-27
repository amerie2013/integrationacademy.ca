// MAP4C-FR: creates the French course row (hidden), or with --publish sets the description and publishes once everything is loaded.
//   node scripts/map4c/course-fr.mjs [--apply]            create, unpublished
//   node scripts/map4c/course-fr.mjs --publish [--apply]  description + publish; refuses unless all counts are complete
import fs from "fs"; import { createClient } from "@supabase/supabase-js";
const env = Object.fromEntries(fs.readFileSync(new URL("../../.env.local", import.meta.url), "utf8").split(/\r?\n/).map((l) => l.match(/^([A-Z_0-9]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].trim().replace(/^["']|["']$/g, "")]));
const db = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const { course } = JSON.parse(fs.readFileSync(new URL("out/fr.json", import.meta.url), "utf8")), go = process.argv.includes("--apply"), ok = (r) => { if (r.error) throw r.error; return r; };
const have = ok(await db.from("courses").select("id,code,published").or(`id.eq.${course.id},code.eq.MAP4C-FR`)).data;
if (process.argv.includes("--publish")) {
  const n = {}; for (const t of ["lessons", "worksheets", "assignments", "bank_questions"]) n[t] = ok(await db.from(t).select("id", { count: "exact", head: true }).eq("course_id", course.id)).count;
  console.log(n); if (n.lessons !== 26 || n.worksheets !== 26 || n.assignments !== 26 || n.bank_questions !== 1560) { console.log("Not complete, not publishing."); process.exit(1); }
  const description = "Méthodes de mathématiques, 12e année, cours précollégial (MAP4C), offert en français et axé sur les mathématiques des programmes collégiaux et de la vie courante. Quatre modules : modèles mathématiques (relations exponentielles et graphiques), finances personnelles (annuités, prêts hypothécaires, location ou achat, budgets), géométrie et trigonométrie (mesure, optimisation, lois des sinus et des cosinus) et gestion de données (statistiques et probabilité). Des leçons interactives avec exemples résolus et graphiques, des fiches d'exercices imprimables et des devoirs de pratique avec rétroaction immédiate.";
  if (go) { ok(await db.from("courses").update({ description, published: true }).eq("id", course.id)); console.log("published"); } else console.log("dry run");
} else if (have.length) console.log("exists", have);
else if (go) { ok(await db.from("courses").insert({ ...course, published: false, description: "Méthodes de mathématiques, 12e année, cours précollégial (MAP4C), offert en français." })); console.log("created, hidden"); } else console.log("dry run", course);
