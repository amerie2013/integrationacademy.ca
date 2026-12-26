// node scripts/mfm2p/sheet.mjs <code> <outDir> [--fr] — contact sheet (PNG) of every distinct figure of a topic, to look at labels.
import { readFileSync } from "fs"; import sharp from "sharp";
const [, , code, dir] = process.argv; const D = JSON.parse(readFileSync(new URL(`out/${process.argv.includes("--fr") ? "fr" : "en"}.json`, import.meta.url), "utf8"));
const l = D.lessons.find((x) => x.title.startsWith(code + " ")), w = D.worksheets.find((x) => x.code === code).content, a = D.assignments.find((x) => x.title.includes(` ${code} `));
const all = [...l.blocks.flatMap((b) => (b.html && !/🔴/.test(b.html) ? b.html.match(/<svg[\s\S]*?<\/svg>/g) ?? [] : [])), ...w.examples.map((e) => e.fig), ...w.hardExamples.map((e) => e.fig), ...w.hardQuestions.map((e) => e.fig), ...Object.values(a.figs), ...D.bank.filter((b) => b.topic === l.title).map((b) => b.fig)].filter(Boolean).map((s) => s.replace(/ style="[^"]*"/, ""));
const figs = [...new Set(all)], W = 1500, items = []; let x = 0, y = 0, rowH = 0;
for (const s of figs) { const [, , vw, vh] = s.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number), k = Math.min(1, 480 / vw, 300 / vh), cw = Math.round(vw * k), ch = Math.round(vh * k); if (x + cw > W) { x = 0; y += rowH + 12; rowH = 0; } items.push({ input: await sharp(Buffer.from(s)).resize(cw, ch).png().toBuffer(), left: x, top: y }); x += cw + 14; rowH = Math.max(rowH, ch); }
await sharp({ create: { width: W, height: y + rowH, channels: 3, background: "#cbd5e1" } }).composite(items).png().toFile(`${dir}/sheet_${code}.png`); console.log(code, figs.length, "figures");
