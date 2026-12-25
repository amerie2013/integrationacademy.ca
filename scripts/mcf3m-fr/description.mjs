// MCF3M-FR: sets the French course description and publishes the course. Refuses until all 52 lessons are loaded.
//   node scripts/mcf3m-fr/description.mjs [--apply]
import { db } from "./db.mjs";
import { CID } from "./plan.mjs";
const DESC = "Fonctions et applications, 11e année, préparation à l'université ou au collège (MCF3M), offert en français. Huit chapitres : fonctions et transformations du second degré, expressions du second degré, équations et forme factorisée, forme canonique et formule quadratique, trigonométrie des triangles acutangles, fonctions sinusoïdales, fonctions exponentielles et applications financières. Des leçons interactives avec exemples résolus et graphiques, des fiches d'exercices imprimables et des devoirs de pratique avec rétroaction immédiate.";
const { count } = await db.from("lessons").select("id", { count: "exact", head: true }).eq("course_id", CID);
console.log(`${count} French lessons loaded`);
if (count < 52) { console.log("Fewer than 52 lessons — not publishing."); process.exit(1); }
if (!process.argv.includes("--apply")) { console.log(DESC, "\nDry run."); process.exit(0); }
const r = await db.from("courses").update({ description: DESC, published: true }).eq("id", CID); if (r.error) throw r.error;
console.log("description set, course published");
