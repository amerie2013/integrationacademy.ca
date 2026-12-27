// One-off (2026-12-26): lessons 1.2, 1.3, 2.2 and 2.3 were loaded with their backslashes lost after the embedded graph.
// Rebuilds those blocks from the authored source and writes them, with two worksheet corrections, into base.json.
import fs from "fs"; const D = new URL("./", import.meta.url);
let src = fs.readFileSync(new URL("../mct4c-lessons.mjs", D), "utf8").replace(/(\+ gframe\([\s\S]*?\}\) \+ )`/g, "$1String.raw`");
const tmp = new URL("../_mct4c-raw.mjs", D); fs.writeFileSync(tmp, src); let authored; try { ({ authored } = await import(tmp)); } finally { fs.unlinkSync(tmp); }
const b = JSON.parse(fs.readFileSync(new URL("backup/live-before.json", D), "utf8"));
for (const l of b.lessons) { const c = l.title.split(" ")[0], a = authored[c]; const h = l.blocks[0].html; if (["1.2", "1.3", "2.2", "2.3"].includes(c)) { l.blocks[0].html = a.blocks[0].html; const g = (t) => t.match(/<iframe[^>]*>/)?.[0]; console.log(c, h.length, "->", a.blocks[0].html.length, g(h) === g(a.blocks[0].html)); } else if (h !== a.blocks[0].html) console.log(c, "live differs from source (live kept)", h.length, a.blocks[0].html.length); }
const w = b.worksheets.find((x) => x.code === "3.4").content; const E = w.examples[2]; console.log(E.body);
E.body = E.body.replace("a $15$ m wire", "a $16$ m wire").replace("a $15$ m", "a $16$ m"); E.body = E.body.split("\\soln")[0] + "\\soln $\\cos\\theta=\\dfrac{12^2+9^2-16^2}{2(12)(9)}\\approx-0.1435\\Rightarrow\\theta\\approx98.3^\\circ$."; console.log(E.body);
const i = w.questions.findIndex((q) => /balloon/.test(q.ask)); console.log(w.questions[i].ask, w.answers[i]); w.questions[i].ask = "Two observers $400$ m apart sight a balloon between them at angles of $40^\\circ$ (first) and $65^\\circ$ (second) from the line joining them. Find the balloon's distance from the first observer."; w.answers[i] = "third angle $75^\\circ$: $\\tfrac{400\\sin65^\\circ}{\\sin75^\\circ}\\approx375.3$ m";
fs.writeFileSync(new URL("base.json", D), JSON.stringify(b));
