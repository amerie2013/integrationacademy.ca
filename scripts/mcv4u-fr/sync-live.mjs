// read-only: every live French lesson equals its source file (figures fitted); worksheet PDFs: how many were replaced today
import { createClient } from "@supabase/supabase-js"; import fs from "fs"; import path from "path"; import { pathToFileURL } from "url"; import { isDeepStrictEqual as eq } from "util";
import { CID_FR } from "./common.mjs"; import { FILES } from "./sync-lib.mjs"; import { fitAll } from "../mcf3m/fit.mjs";
const env = Object.fromEntries(fs.readFileSync(".env.local", "utf8").split("\n").map((l) => l.match(/^([A-Z0-9_]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].trim()]));
const db = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const { data: L } = await db.from("lessons").select("id,title,blocks").eq("course_id", CID_FR); const strip = (b) => JSON.parse(JSON.stringify(b)).map(({ id, ...r }) => r);
let ok = 0; for (const [, f] of FILES.filter(([e]) => !e.includes("/ws/"))) { const M = await import(pathToFileURL(path.resolve(f)).href), r = L.find((l) => l.id === M.ID); if (r && r.title === M.TITLE && eq(strip(r.blocks), strip(fitAll(M.blocks())))) ok++; else console.log("DIFFERS", f); }
console.log("lessons identical to source:", ok, "of", L.length);
const { data: W, error } = await db.from("worksheets").select("*").eq("course_id", CID_FR); if (error) throw error; console.log("worksheets", W.length, Object.keys(W[0]).join());
// private bucket: download through the storage API and compare with the local PDF (ws/out)
let same = 0; const parts = (u) => u.match(/\/object\/(?:public|sign)\/([^/]+)\/([^?]+)/)?.slice(1).map(decodeURIComponent) ?? ["worksheets", u];
await Promise.all(W.map(async (w) => { const [b, k] = parts(w.worksheet_url), { data, error } = await db.storage.from(b).download(k), t = w.code?.match(/\d\.\d+/)?.[0] ?? k.match(/\d[.-]\d+/)[0].replace("-", "."); if (error) return console.log("BAD", w.code, b, k, error.message);
  if (Buffer.from(await data.arrayBuffer()).equals(fs.readFileSync(`scripts/mcv4u-fr-ch${t[0]}/ws/out/ws_${t}.pdf`))) same++; else console.log("DIFFERS", w.code, k); }));
console.log("live worksheet PDFs identical to the local build:", same, "of", W.length);
