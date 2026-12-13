// node scripts/linalg-summary/publish.mjs <summary|practice> [--apply]
//   summary  -> LINALG1-Course-Summary.pdf      as worksheet 9.8
//   practice -> LINALG1-Practice-Final-Exam.pdf as worksheet 9.9
// Uploads the PDF and inserts/updates the worksheet row (upsert by course + code).
import fs from "fs"; import { createClient } from "@supabase/supabase-js";
for (const l of fs.readFileSync(".env.local", "utf8").split(/\r?\n/)) { const m = l.match(/^([A-Z_]+)=(.*)$/); if (m) process.env[m[1]] = m[2].replace(/^"|"$/g, ""); }
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
const CID = "ecde4f8f-5ccf-410d-a70a-a71a89847088";
const DOCS = {
  summary: {
    code: "9.8", position: 9008, file: "LINALG1-Course-Summary.pdf",
    title: "Course Summary: Formulas and Methods (Chapters 1–9)",
    intro: "Formulas, facts and step-by-step methods for every chapter of the course, a list of common mistakes, and a table matching typical exam questions to the method that solves them.",
  },
  practice: {
    code: "9.9", position: 9009, file: "LINALG1-Practice-Final-Exam.pdf",
    title: "Practice Final Exam (with Full Solutions)",
    intro: "An 8-question, 100-mark practice final covering the whole course: systems and fundamental subspaces, rank–nullity, inverses by cofactors, diagonalisation, Gram–Schmidt, orthogonal diagonalisation, Markov chains and least squares. Full worked solutions follow the questions.",
  },
};
const doc = DOCS[process.argv[2]];
if (!doc) { console.log("usage: publish.mjs <" + Object.keys(DOCS).join("|") + "> [--apply]"); process.exit(1); }
const { code, title } = doc;
const pdf = fs.readFileSync(`scripts/linalg-summary/${doc.file}`);
const content = { grade: "LINALG1", title, intro: doc.intro, lesson: [], examples: [], questions: [] };
console.log(`${code} ${title}: ${Math.round(pdf.length / 1024)} KB`);
if (!process.argv.includes("--apply")) { console.log("dry run (add --apply)"); process.exit(0); }
const B = sb.storage.from("worksheets");
const up = await B.upload(`${CID}/${code}_worksheet.pdf`, pdf, { upsert: true, contentType: "application/pdf" });
if (up.error) throw up.error;
const url = B.getPublicUrl(`${CID}/${code}_worksheet.pdf`).data.publicUrl;
const row = { worksheet_url: url, worksheet_name: doc.file, answers_url: null, answers_name: null, content, title };
const { data: have, error: e1 } = await sb.from("worksheets").select("id").eq("course_id", CID).eq("code", code);
if (e1) throw e1;
const r = have.length ? await sb.from("worksheets").update(row).eq("course_id", CID).eq("code", code)
  : await sb.from("worksheets").insert({ ...row, course_id: CID, code, position: doc.position, published: true });
if (r.error) throw r.error;
console.log(have.length ? "uploaded and linked (updated)" : "uploaded and INSERTED");
const { data: chk } = await sb.from("worksheets").select("id,code,title,position,published").eq("course_id", CID).eq("code", code);
console.log(chk);
const { data: signed, error: e2 } = await B.createSignedUrl(`${CID}/${code}_worksheet.pdf`, 60);
if (e2) throw e2;
const got = Buffer.from(await (await fetch(signed.signedUrl)).arrayBuffer());
console.log(`signed fetch: ${got.length} bytes, ${got.equals(pdf) ? "matches the local PDF" : "DOES NOT MATCH"}`);
