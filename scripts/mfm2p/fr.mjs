// Builds out/fr.json (MFM2P-FR) from out/en.json and the translation files fr/t*.txt + fr/extra.txt.
//   node scripts/mfm2p/fr.mjs        prints everything that looks wrong: missing texts, lost placeholders, English left over
// fr/index.json holds the numbered English texts the translation files refer to; never regenerate it (extract.mjs writes all.json).
import fs from "fs"; import crypto from "crypto"; import { walker, words } from "./i18n.mjs"; import { split } from "./parts.mjs"; import { EX, body9 } from "./ex.mjs";
const D = new URL("./", import.meta.url), read = (f) => fs.readFileSync(new URL(f, D), "utf8"), en = JSON.parse(read("out/en.json")), base = JSON.parse(read("base.json")), index = JSON.parse(read("fr/index.json"));
export const CID = "4d464d32-0000-4000-8000-00000000c0f1";
const uid = (s) => { const h = crypto.createHash("sha1").update("mfm2p-fr:" + s).digest("hex"); return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`; };
const M = new Map(), warn = []; let n = 0;
for (const f of fs.readdirSync(new URL("fr/", D)).filter((x) => /^t.*\.txt$/.test(x))) for (const l of read("fr/" + f).split(/\r?\n/)) { if (!l.trim()) continue; const i = l.indexOf("|"), id = l.slice(0, i); if (!/^\d+$/.test(id) || !index[id]) { warn.push(`bad line ${f}: ${l.slice(0, 60)}`); continue; }
  let t = l.slice(i + 1).trim(); const e = index[id].t, en1 = e.replace(/\n\s*/g, "\n"); t = t.replace(/\{(\d+)\}/g, "⟦$1⟧").replace(/⏎/g, "\n"); n++;
  if (/\\(frac|pm)/.test(e)) t = l.slice(i + 1).trim();
  if (M.has(en1) && M.get(en1) !== t) warn.push(`two versions of ${id}`); M.set(en1, t);
  const ph = (s) => [...s.matchAll(/⟦\d+⟧|⟪\d+⟫/g)].map((m) => m[0]).sort(), a = ph(en1), b = ph(t), ic = [...en1.matchAll(/(⟦\d+⟧)-(?:int(?:ercepts?)?)\b/g)].map((m) => m[1]);
  const lost = a.filter((x) => { const k = b.indexOf(x); if (k >= 0) { b.splice(k, 1); return false; } return !ic.includes(x); }); if (lost.length || b.length) warn.push(`${id} placeholders: lost ${lost} extra ${b}\n    EN ${en1}\n    FR ${t}`);
  if (/\.$/.test(t) && !/\.$/.test(en1) && !/…$|\betc\.$/.test(t)) warn.push(`${id} extra period: ${t.slice(-50)}`); }
for (const l of read("fr/extra.txt").split(/\r?\n/)) { const [a, b] = l.split(" => "); if (b) M.set(a, b); }
const missing = new Map(), swapped = new Set(); let used = new Set();
const f = (full, where, ms) => { const s = split(full); let c = s.core; if (!words(c)) return s.join(c); let t = M.get(c); used.add(c); if (t === undefined) { missing.set(c, where); return s.join(c); }
  if (ms) { // "{n}-intercept": the same sentence can be about x or y; pick the right French name from the variable
    const kinds = [...c.matchAll(/⟦(\d+)⟧-int(?:ercepts?)?\b/g)].map((m) => ({ n: m[1], v: String(ms[s.uniq[m[1] - 1] - 1] ?? "").replace(/[$\\() ]/g, "") })), sole = [...new Set(kinds.map((k) => k.v))];
    if (kinds.length && !sole.every((v) => /^[a-z]$/.test(v))) missing.set("INTERCEPT? " + c, where);
    const hasX = /abscisses? à l'origine/i.test(t), hasY = /ordonnées? à l'origine/i.test(t), both = /coordonnées à l'origine/i.test(t);
    if (sole.length === 1 && !both) { const x = sole[0] !== "y"; if (x && hasY && !hasX) { t = t.replace(/ordonnée/g, "abscisse").replace(/Ordonnée/g, "Abscisse"); swapped.add(c + " -> " + t); } else if (!x && hasX && !hasY) { t = t.replace(/abscisse/g, "ordonnée").replace(/Abscisse/g, "Ordonnée"); swapped.add(c + " -> " + t); } }
    const val = (i) => String(ms[s.uniq[i - 1] - 1] ?? "").replace(/\\text\{[^}]*\}|[$\\() ]/g, "");
    t = t.replace(/(⟦(\d+)⟧) (unités|heures|dollars|litres|mètres|centimètres|tasses|pièces|fois|parts|décimales|personnes|points|semaines|jours|boîtes|billets|voyages|parties|ans|milles|côtés|faces|verges|pieds|pouces|livres|tonnes|minutes|secondes)\b(?! (?:carrées|cubes))/g, (a, p, i, w) => /^-?[01](\.\d+)?$/.test(val(i)) && !/^(fois)$/.test(w) ? `${p} ${w.slice(0, -1)}` : a); }
  return s.join(t); };
const w = walker(f), keep = (xs) => new Map(xs.map((x) => [x.id, x])), bl = keep(base.lessons), bw = keep(base.worksheets), ba = keep(base.assignments), bb = keep(base.bank);
// typed answers: accept the usual spellings
const ANS = { similar: ["semblables", "semblable"], narrower: ["plus étroite", "étroite", "plus etroite", "etroite"], parabola: ["parabole"], zeros: ["zéros", "zeros"], roots: ["racines"], minimum: ["minimum"], min: ["min"], vertex: ["sommet"], "infinitely many": ["une infinité", "infinité", "une infinite", "infinite"], infinite: ["infini"], "(4,0) and (0,-3)": ["(4,0) et (0,-3)"], "(4,0) and (0,2)": ["(4,0) et (0,2)"], "20 and 10": ["20 et 10"], "10 and 20": ["10 et 20"], "4 and -4": ["4 et -4", "-4 et 4"], "4 and -2": ["4 et -2", "-2 et 4"], "3 and -5": ["3 et -5", "-5 et 3"], "4 and -1": ["4 et -1", "-1 et 4"] };
const fr = { course: { id: CID, teacher_id: en.course.teacher_id, code: "MFM2P-FR", title: "Méthodes de mathématiques (MFM2P)", level: "10", language: "fr" } };
const lid = new Map(en.lessons.map((l) => [l.title, uid(l.id)]));
fr.lessons = en.lessons.map((l) => { const b = bl.get(l.id); return { ...w.lesson(l), id: uid(l.id), position: b.position, free_preview: b.free_preview }; });
fr.worksheets = en.worksheets.map((x) => { const b = bw.get(x.id); const o = w.worksheet(x); o.content.examples = o.content.examples.map((e, i) => ({ ...e, body: body9(e.q, e.plot, EX[x.code][i], "fr") })); return { ...o, id: uid(x.id), position: b.position, free_preview: b.free_preview }; });
fr.assignments = en.assignments.map((a) => { const b = ba.get(a.id); return { ...w.assignment(a), id: uid(a.id), tutor_enabled: b.tutor_enabled, free_preview: b.free_preview }; });
fr.bank = en.bank.map((q) => { const o = w.bank(q), answer = q.kind === "fill_blank" ? [...new Set(q.answer.flatMap((a) => ANS[a] ?? [a]))] : q.answer; return { ...o, answer, id: uid(q.id), points: bb.get(q.id)?.points ?? 1, lesson_id: lid.get(q.topic) }; });
// French labels are longer: shorten a few inside figures, and widen a drawing when a label would stick out of it.
const SHORT = { "dépl. horiz. 3": "horiz. 3", "dépl. vert. 6": "vert. 6", "termes en a": "en a", "termes en b": "en b", "les deux droites": "les deux", "P ($100s)": "P (100 $)", "termes en x": "en x", "4 de plus": "+ 4", "maintenant": "présent", "personnes": "pers." };
const TIGHT = { "résoudre": 0.8, "développer": 0.82, "réservoir A (L)": 0.88, "réservoir B (L)": 0.88 }; // smaller type so the word fits its box
// French money: $5 -> 5 $ (math: 5~\\$)
const money = (t) => t.replace(/\\\$\s*(\d+(?:(?:\{,\}|,|\\,)\d{3})*(?:\.\d+)?)/g, "$1~\\$"), plain = (t) => t.replace(/(?<![\\$])\$(\d+(?:,\d{3})*(?:\.\d+)?)(?![\d~]*\$)/g, "$1 $");
const wid = (t) => [...t].reduce((s, c) => s + (/[ilj.,;:'!|()]/.test(c) ? 0.3 : /[mwMW—]/.test(c) ? 0.85 : /[A-Z]/.test(c) ? 0.68 : 0.54), 0);
let widened = 0;
// unit labels in figures: in → po, ft → pi, yd → vg (alone or after a number)
const UN = { in: "po", ft: "pi", yd: "vg" }, unit = (t) => t.replace(/(^|\d\s*)(in|ft|yd)(?=$|[\s²³.,=)])/g, (m, a, u) => a + UN[u]);
const fit = (svg) => { svg = svg.replace(/(<text[^>]*>)([^<]*)(<\/text>)/g, (m, a, t, b) => a + unit(t) + b).replace(/(<text[^>]*>)([^<]*)(<\/text>)/g, (m, a, t, b) => { const z = TIGHT[t]; if (z) { const size = parseFloat(a.match(/font-size="([\d.]+)/)?.[1] ?? svg.match(/font-size="([\d.]+)"/)?.[1] ?? 12); a = a.replace(/ font-size="[^"]*"/, "").replace(/>$/, ` font-size="${+(size * z).toFixed(1)}">`); } return a + plain(SHORT[t] ?? t) + b; }); const vb = svg.match(/viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/)?.slice(1).map(Number); if (!vb) return svg; let L = 0, R = 0;
  for (const m of svg.matchAll(/<text([^>]*)>([\s\S]*?)<\/text>/g)) { if (/transform/.test(m[1])) continue; const g = (k, q) => m[1].match(new RegExp(`\\b${k}="([^"]*)"`))?.[1] ?? q, x = +g("x", 0), z = parseFloat(g("font-size", svg.match(/font-size="([\d.]+)"/)?.[1] ?? 12)), W = wid(m[2].replace(/<[^>]+>/g, "").replace(/&\w+;/g, "x")) * z, an = g("text-anchor", "start"), a = an === "middle" ? x - W / 2 : an === "end" ? x - W : x; L = Math.max(L, vb[0] - a); R = Math.max(R, a + W - vb[0] - vb[2]); }
  if (L <= 2 && R <= 2) return svg; L = L > 2 ? Math.ceil(L + 5) : 0; R = R > 2 ? Math.ceil(R + 5) : 0; widened++; const w1 = vb[2] + L + R;
  return svg.replace(/viewBox="[^"]*"/, `viewBox="${vb[0] - L} ${vb[1]} ${w1} ${vb[3]}"`).replace(/(<svg[^>]*?\swidth=")([\d.]+)(")/, (m, a, w, b) => a + +((+w * w1) / vb[2]).toFixed(1) + b).replace(/(<svg[^>]*?max-width:)([\d.]+)(px)/, (m, a, w, b) => a + +((+w * w1) / vb[2]).toFixed(1) + b); };
const tUnit = (s) => s.replace(/(\\text\{\s*)(in|ft|yd)(\s*\})/g, (m, a, u, b) => a + UN[u] + b);
const deep = (o) => typeof o === "string" ? tUnit(money(o.includes("<") ? o.split(/(<svg[\s\S]*?<\/svg>)/).map((p, i) => i % 2 ? fit(p) : p.includes("</") ? plain(p) : p).join("") : o)) : Array.isArray(o) ? o.map(deep) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, deep(v)])) : o;
for (const k of ["lessons", "worksheets", "assignments", "bank"]) fr[k] = deep(fr[k]);
// Practice widgets: the "final" line is not in the translation lists. A choice repeats the right option; the rest are short number phrases.
const FIN = [[/\babout\b/g, "environ"], [/\band\b/g, "et"], [/\bor\b/g, "ou"], [/\bmonths\b/g, "mois"], [/\byears\b/g, "ans"], [/\) ft/g, ") pi"], [/\bstudents\b/g, "élèves"], [/\bper day\b/g, "par jour"], [/\bparts\b/g, "pièces"], [/^every (\S+)th name$/, "un nom sur $1"]];
const finals = (o) => { if (Array.isArray(o)) o.forEach(finals); else if (o && typeof o === "object") { if (typeof o.final === "string") o.final = o.answer?.kind === "choice" && /[a-z]{3}/i.test(o.final.replace(/\\\(.*?\\\)/g, "")) ? o.answer.options[o.answer.correct].replace(/\.$/, "") : FIN.reduce((t, [a, b]) => t.replace(a, b), o.final); Object.values(o).forEach(finals); } };
finals(fr.lessons);
console.log(widened, "figures widened");
// Short answer choices are shared by many questions: make them agree with the question they are in.
const AGREE = [[/^La pente d'une droite horizontale/, { positif: "positive" }], [/a une pente :$/, { négatif: "négative", positif: "positive" }], [/^\$y=3x\+5\$ est/, { constant: "constante" }], [/^Forfait A|^\$C=2x\$ contre/, { égaux: "les deux coûtent le même prix" }], [/^Dans \$y=mx\+b\$, \$m\$/, { constant: "la constante" }], [/^Par \$\(1,4\)\$/, { horizontale: "droite horizontale" }], [/^Une pente négative/, { constant: "reste constante" , nulle: "est nulle" }], [/^Deux droites qui ne se coupent/, { parallèle: "parallèles", égaux: "égales" }], [/symbole \$\\sim\$/, { semblables: "semblable à", isométrique: "isométrique à", égaux: "égal à", parallèle: "parallèle à" }], [/^Combien de solutions/, {}], [/^\$y=3x\^2\$ comparée/, { "la totalité": "identique" }], [/^D'après les deuxièmes diff/, { linéaire: "linéaire", aucune: "aucune de ces réponses" }], [/les ___ différences sont constantes/, { nulle: "aucune des" }], [/^Le point où une parabole/, { sommet: "le sommet", nulle: "un zéro", axe: "l'axe" }], [/le sommet est un :$/, { nulle: "zéro", "une coordonnée à l'origine": "point à l'origine" }], [/^Pour l'aire totale|^Lesquels demandent le rayon/, { aucune: "aucun" }]];
fr.bank.forEach((q) => { if (!Array.isArray(q.choices)) return; const fix = AGREE.filter(([r]) => r.test(q.prompt)), art = q.choices.some((c) => /^l'/.test(c.text)); q.choices = q.choices.map((c) => { let t = c.text; for (const [, m] of fix) t = m[t] ?? t; if (art && t === "pente") t = "la pente"; if (art && t === "sommet") t = "le sommet"; if (q.topic.startsWith("4.2")) t = t.replace("$, isoler $", "$ pour $"); return { ...c, text: t }; }); });
fs.writeFileSync(new URL("out/fr.json", D), JSON.stringify(fr));
const verbose = process.argv.includes("-v");
console.log(`${n} translations, ${used.size} texts used; missing/identical ${missing.size}`); for (const [c, wh] of missing) console.log("  MISSING", wh, "|", c.slice(0, 160));
console.log(`${warn.length} warnings`); warn.slice(0, verbose ? 999 : 60).forEach((x) => console.log("  " + x)); console.log(`${swapped.size} intercept names switched`); if (verbose) swapped.forEach((x) => console.log("  " + x));
const ids = new Set([...fr.lessons, ...fr.worksheets, ...fr.assignments, ...fr.bank].map((x) => x.id)); console.log("ids", ids.size, "bank without lesson", fr.bank.filter((q) => !q.lesson_id).length);
