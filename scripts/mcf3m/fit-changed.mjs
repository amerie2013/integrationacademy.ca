// MCF3M: which items have a figure that fit.mjs widens? Prints them; --bank updates the live bank images (nothing else in the rows).
//   node scripts/mcf3m/fit-changed.mjs          -> list
//   node scripts/mcf3m/fit-changed.mjs --bank   -> upload the widened bank/written figures and update image_url only
import fs from "fs"; import crypto from "crypto";
import { fitAll } from "./fit.mjs"; import { db } from "../mcf3m-fr/db.mjs"; import { CID } from "./plan.mjs";
const ch = (o) => JSON.stringify(fitAll(o)) !== JSON.stringify(o), out = { lessons: [], asg: [], ws: [], png: [] }, bank = [];
const { PENDING } = await import("./ws/figT.mjs");
for (const c of "12345678") {
  const D = `./ch${c}/`, ls = (d, re) => fs.readdirSync(new URL(D + d, import.meta.url)).filter((f) => re.test(f));
  for (const f of ls("", /^l\d_\d+\.mjs$/)) if (ch((await import(D + f)).blocks())) out.lessons.push(f.slice(0, -4));
  for (const a of (await import(D + "asg.mjs")).ASSIGNMENTS) if (ch(a.figs)) out.asg.push(a.code);
  for (const w of (await import(D + "written.mjs")).WRITTEN) if (w.fig && ch(w.fig)) bank.push({ topic: w.topic, prompt: w.prompt, fig: fitAll(w.fig), tag: "written" });
  for (const f of ls("bank", /^(em|h)\d_\d+\.mjs$/)) { const M = await import(D + "bank/" + f), T = M.TOPIC ?? (await import(D + "bank/" + f.replace("em", "h"))).TOPIC;
    for (const [k, d] of [["E", "easy"], ["M", "medium"], ["Q", "hard"]]) (M[k] ?? []).forEach((q, i) => { if (q.fig && ch(q.fig)) bank.push({ topic: T, prompt: q.prompt, fig: fitAll(q.fig), tag: `${d}-q${i + 1}` }); }); }
  for (const f of ls("ws", /^w\d_\d+\.mjs$/)) { const W = JSON.stringify((await import(D + "ws/" + f)).WS), hit = [...PENDING].filter(([n, s]) => W.includes(n) && ch(s)).map(([n]) => n); if (hit.length) { out.ws.push(f.slice(1, -4).replace("_", ".")); out.png.push(...hit); } }
}
console.log(out.lessons.length, "lessons:", out.lessons.join(" ")); console.log(out.asg.length, "assignments:", out.asg.join(" ")); console.log(out.ws.length, "worksheets:", out.ws.join(" ")); console.log(bank.length, "bank figures;", out.png.length, "worksheet figures");
fs.writeFileSync(new URL("./ws/out/fit-changed.json", import.meta.url), JSON.stringify(out));
if (process.argv.includes("--bank")) {
  let i = 0, n = 0; const retry = async (f) => { for (let k = 0; ; k++) { const r = await Promise.resolve(f()).catch((error) => ({ error })); if (!r.error) return r; if (k > 3) throw r.error; await new Promise((z) => setTimeout(z, 1500)); } };
  await Promise.all(Array.from({ length: 6 }, async () => { while (i < bank.length) { const b = bank[i++];
    const { data: rows } = await retry(() => db.from("bank_questions").select("id,image_url").eq("course_id", CID).eq("topic", b.topic).eq("prompt", b.prompt));
    if (rows.length !== 1 || !rows[0].image_url) { console.log("SKIP", rows.length, b.topic, b.prompt.slice(0, 60)); continue; }
    const key = `mcf3m-${b.topic.split(" ")[0].replace(".", "-")}/${b.tag}-${crypto.createHash("sha1").update(b.fig).digest("hex").slice(0, b.tag === "written" ? 10 : 8)}.svg`;
    await retry(() => db.storage.from("graph-images").upload(key, Buffer.from(b.fig), { upsert: true, contentType: "image/svg+xml" }));
    await retry(() => db.from("bank_questions").update({ image_url: db.storage.from("graph-images").getPublicUrl(key).data.publicUrl }).eq("id", rows[0].id)); n++; } }));
  console.log("updated", n, "of", bank.length);
}
