// node scripts/linalg-summary/publish.mjs [--apply]
// Uploads LINALG1-Course-Summary.pdf and links it as worksheet 9.8 (last item of the course).
import fs from "fs"; import { createClient } from "@supabase/supabase-js";
for (const l of fs.readFileSync(".env.local", "utf8").split(/\r?\n/)) { const m = l.match(/^([A-Z_]+)=(.*)$/); if (m) process.env[m[1]] = m[2].replace(/^"|"$/g, ""); }
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
const CID = "ecde4f8f-5ccf-410d-a70a-a71a89847088", code = "9.8";
const title = "Course Summary: Formulas and Methods (Chapters 1–9)";
const pdf = fs.readFileSync("scripts/linalg-summary/LINALG1-Course-Summary.pdf");
const content = { grade: "LINALG1", title, intro: "Formulas, facts and step-by-step methods for every chapter of the course, a list of common mistakes, and a table matching typical exam questions to the method that solves them.", lesson: [], examples: [], questions: [] };
console.log(`${code} ${title}: ${Math.round(pdf.length / 1024)} KB`);
if (!process.argv.includes("--apply")) { console.log("dry run (add --apply)"); process.exit(0); }
const B = sb.storage.from("worksheets");
const up = await B.upload(`${CID}/${code}_worksheet.pdf`, pdf, { upsert: true, contentType: "application/pdf" });
if (up.error) throw up.error;
const url = B.getPublicUrl(`${CID}/${code}_worksheet.pdf`).data.publicUrl;
const row = { worksheet_url: url, worksheet_name: "LINALG1-Course-Summary.pdf", answers_url: null, answers_name: null, content, title };
const { data: have, error: e1 } = await sb.from("worksheets").select("id").eq("course_id", CID).eq("code", code);
if (e1) throw e1;
const r = have.length ? await sb.from("worksheets").update(row).eq("course_id", CID).eq("code", code)
  : await sb.from("worksheets").insert({ ...row, course_id: CID, code, position: 9008, published: true });
if (r.error) throw r.error;
console.log(have.length ? "uploaded and linked (updated)" : "uploaded and INSERTED");
const { data: chk } = await sb.from("worksheets").select("id,code,title,position,published,worksheet_url").eq("course_id", CID).eq("code", code);
console.log(chk);
