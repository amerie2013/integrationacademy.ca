// Builds out/fr.json (MAP4C-FR) from out/en.json and the translation files fr/t*.txt + fr/extra.txt.
//   node scripts/map4c/fr.mjs        prints everything that looks wrong: missing texts, lost placeholders, English left over
// fr/index.json holds the numbered English texts the translation files refer to; never regenerate it (extract.mjs writes all.json).
import fs from "fs"; import crypto from "crypto"; import { walker, words } from "./i18n.mjs"; import { split } from "./parts.mjs"; import { EX, body9 } from "./ex.mjs";
const D = new URL("./", import.meta.url), read = (f) => fs.readFileSync(new URL(f, D), "utf8"), en = JSON.parse(read("out/en.json")), base = JSON.parse(read("base.json")), index = JSON.parse(read("fr/index.json"));
export const CID = "4d415034-0000-4000-8000-00000000c0f1";
const uid = (s) => { const h = crypto.createHash("sha1").update("map4c-fr:" + s).digest("hex"); return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`; };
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
const ANS = { zero: ["zéro", "zero", "nul", "nulle"], exponential: ["exponentiel", "exponentielle"], linear: ["linéaire", "lineaire", "affine"], extrapolation: ["extrapolation"], constant: ["constant", "constante"], input: ["entrée", "entree"], fixed: ["fixe", "fixes"], base: ["de base", "base"], payment: ["versement", "paiement", "versement régulier"], deposit: ["dépôt", "depot"], annuity: ["annuité", "annuite"], present: ["actuelle", "actualisée", "actualisee"], amortization: ["amortissement"], equity: ["valeur nette"], surplus: ["surplus", "excédent", "excedent"], net: ["net", "nette"], cubic: ["cubes", "cube", "cubiques"], square: ["carré", "carre"], cube: ["cube"], histogram: ["histogramme"], median: ["médiane", "mediane"], mean: ["moyenne"], bias: ["biais"], systematic: ["systématique", "systematique"], leading: ["tendancieuse", "tendancieux", "suggestive"], biased: ["biaisée", "biaisee"], population: ["population"], outlier: ["aberrante", "valeur aberrante"], bivariate: ["bivariées", "bivariees", "à deux variables"], negative: ["négative", "negative", "négatif"], fit: ["ajustée", "ajustee"], multiply: ["multiplie", "multiplier"], adj: ["adj", "adjacent"] };
const fr = { course: { id: CID, teacher_id: en.course.teacher_id, code: "MAP4C-FR", title: "Méthodes de mathématiques (MAP4C)", level: "12", language: "fr" } };
const lid = new Map(en.lessons.map((l) => [l.title, uid(l.id)]));
fr.lessons = en.lessons.map((l) => { const b = bl.get(l.id); return { ...w.lesson(l), id: uid(l.id), position: b.position, free_preview: b.free_preview }; });
fr.worksheets = en.worksheets.map((x) => { const b = bw.get(x.id); const o = w.worksheet(x); o.content.examples = o.content.examples.map((e, i) => ({ ...e, body: body9(e.q, e.plot, EX[x.code][i], "fr") })); return { ...o, id: uid(x.id), position: b.position, free_preview: b.free_preview }; });
const rentTo = (o) => typeof o === "string" ? o.replace(/>louer</g, ">loyer<") : Array.isArray(o) ? o.map(rentTo) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, rentTo(v)])) : o; // budget charts (2.6): "rent" is the noun
fr.assignments = en.assignments.map((a) => { const b = ba.get(a.id); return { ...w.assignment(a), id: uid(a.id), tutor_enabled: b.tutor_enabled, free_preview: b.free_preview }; });
fr.bank = en.bank.map((q) => { const o = w.bank(q), answer = q.kind === "fill_blank" ? [...new Set(q.answer.flatMap((a) => ANS[a] ?? [a]))] : q.answer; return { ...o, answer, id: uid(q.id), points: bb.get(q.id)?.points ?? 1, lesson_id: lid.get(q.topic) }; });
// French labels are longer: shorten a few inside figures, and widen a drawing when a label would stick out of it.
const SHORT = { "petit coût initial": "coût initial bas", "pas de valeur nette": "sans valeur nette", "du second degré": "2e degré", "personnes": "pers.", "l'exposant": "exposant", "l'aire": "aire", "les minutes": "minutes", "versement 1": "vers. 1", "versement 150": "vers. 150", "versement 299": "vers. 299" };
const TIGHT = { "puissance": 0.85, "valeur aujourd'hui": 0.82, "valeur nette, liberté": 0.92, "pas de valeur nette": 0.74, "petit coût initial": 0.82, "profondeur (cm)": 0.85, "289 v. nette": 0.85, "dommages": 0.88, "malades": 0.88, "reste 550": 0.8, "465 v. nette": 0.85, "400 v. nette": 0.82 }; // smaller type so the word fits its box
// French money: $5 -> 5 $ (math: 5~\\$)
const money = (t) => t.replace(/\\\$\s*(\d+(?:(?:\{,\}|,|\\,)\d{3})*(?:\.\d+)?)/g, "$1~\\$"), plain = (t) => t.replace(/(?<![\\$])\$(\d+(?:,\d{3})*(?:\.\d+)?)(?![\d~]*\$)/g, "$1 $");
const wid = (t) => [...t].reduce((s, c) => s + (/[ilj.,;:'!|()]/.test(c) ? 0.3 : /[mwMW—]/.test(c) ? 0.85 : /[A-Z]/.test(c) ? 0.68 : 0.54), 0);
let widened = 0;
// unit labels in figures: in → po, ft → pi, yd → vg (alone or after a number)
const UN = { in: "po", ft: "pi", yd: "vg" }, unit = (t) => t.replace(/(^|\d\s*)(in|ft|yd)(?=$|[\s²³.,=)])/g, (m, a, u) => a + UN[u]);
const words2 = (svg) => { // figures whose English word means something else here, playing cards, coins
  svg = svg.replace(/(>\s*)([JQK])(?=\s*(?:<[^>]*>\s*)?[♥♦♣♠])/g, (m, a, k) => a + { J: "V", Q: "D", K: "R" }[k]);
  if (/>TT</.test(svg)) svg = svg.replace(/>([HT]{1,2})</g, (m, a) => ">" + a.replace(/T/g, "P").replace(/H/g, "F") + "<");
  if (/>raté</.test(svg)) svg = svg.replace(/>in</g, ">réussi<");
  if (/>vert\.? ?8<|>variation/.test(svg)) svg = svg.replace(/>variation[^<]*(\d+)</g, ">vert. $1<");
  if (/>(bras \(cm\)|âge|pointure|masse \(kg\))</.test(svg)) svg = svg.replace(/>hauteur \(cm\)</g, ">taille (cm)<");
  if (/>(rouge|réussi)</.test(svg) && /<line/.test(svg) && !/<path/.test(svg)) svg = svg.replace(/(<text[^>]*? font-size=")([\d.]+)("[^>]*>(?:rouge|réussi)<)/g, (m, a, z, b) => a + +(z * 0.8).toFixed(1) + b); // probability trees
  return svg; };
const fit = (svg) => { svg = words2(svg).replace(/(<text[^>]*>)([^<]*)(<\/text>)/g, (m, a, t, b) => a + unit(t) + b).replace(/(<text[^>]*>)([^<]*)(<\/text>)/g, (m, a, t, b) => { const z = TIGHT[t]; if (z) { const size = parseFloat(a.match(/font-size="([\d.]+)/)?.[1] ?? svg.match(/font-size="([\d.]+)"/)?.[1] ?? 12); a = a.replace(/ font-size="[^"]*"/, "").replace(/>$/, ` font-size="${+(size * z).toFixed(1)}">`); } return a + plain(SHORT[t] ?? t) + b; }); const vb = svg.match(/viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/)?.slice(1).map(Number); if (!vb) return svg; let L = 0, R = 0;
  for (const m of svg.matchAll(/<text([^>]*)>([\s\S]*?)<\/text>/g)) { if (/transform/.test(m[1])) continue; const g = (k, q) => m[1].match(new RegExp(`\\b${k}="([^"]*)"`))?.[1] ?? q, x = +g("x", 0), z = parseFloat(g("font-size", svg.match(/font-size="([\d.]+)"/)?.[1] ?? 12)), W = wid(m[2].replace(/<[^>]+>/g, "").replace(/&\w+;/g, "x")) * z * 1.06, an = g("text-anchor", "start"), a = an === "middle" ? x - W / 2 : an === "end" ? x - W : x; L = Math.max(L, vb[0] - a); R = Math.max(R, a + W - vb[0] - vb[2]); }
  if (L <= 2 && R <= 2) return svg; L = L > 2 ? Math.ceil(L + 5) : 0; R = R > 2 ? Math.ceil(R + 5) : 0; widened++; const w1 = vb[2] + L + R;
  return svg.replace(/viewBox="[^"]*"/, `viewBox="${vb[0] - L} ${vb[1]} ${w1} ${vb[3]}"`).replace(/(<svg[^>]*>)<rect width="[\d.]+" (height="[\d.]+" fill="#fff"\/>)/, (m, h, r) => `${h}<rect x="${vb[0] - L}" width="${w1}" ${r}`).replace(/(<svg[^>]*?\swidth=")([\d.]+)(")/, (m, a, w, b) => a + +((+w * w1) / vb[2]).toFixed(1) + b).replace(/(<svg[^>]*?max-width:)([\d.]+)(px)/, (m, a, w, b) => a + +((+w * w1) / vb[2]).toFixed(1) + b); };
const tUnit = (s) => s.replace(/(\\text\{\s*)(in|ft|yd)(\s*\})/g, (m, a, u, b) => a + UN[u] + b);
const deep = (o) => typeof o === "string" ? tUnit(money(o.includes("<") ? o.split(/(<svg[\s\S]*?<\/svg>)/).map((p, i) => i % 2 ? fit(p) : p.includes("</") ? plain(p) : p).join("") : o)) : Array.isArray(o) ? o.map(deep) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, deep(v)])) : o;
for (const [k, is] of [["lessons", (x) => x.title.startsWith("2.6 ")], ["worksheets", (x) => x.code === "2.6"], ["assignments", (x) => x.title.includes(" 2.6 ")], ["bank", (x) => x.topic.startsWith("2.6 ")]]) fr[k] = fr[k].map((x) => (is(x) ? rentTo(x) : x));
for (const k of ["lessons", "worksheets", "assignments", "bank"]) fr[k] = JSON.parse(JSON.stringify(deep(fr[k])).replace(/(?<![A-Za-z])FV(?![A-Za-z])/g, "VF").replace(/(?<![A-Za-z])PV(?![A-Za-z])/g, "VA").replace(/R=PVin/g, "R=VAin")); // French names of the money letters
// Practice widgets: the "final" line is not in the translation lists. A choice repeats the right option; the rest are short number phrases.
const FIN = [[/\babout\b/g, "environ"], [/\band\b/g, "et"], [/\bor\b/g, "ou"], [/\bmonths\b/g, "mois"], [/\byears\b/g, "ans"], [/\) ft/g, ") pi"], [/\bstudents\b/g, "élèves"], [/\bper day\b/g, "par jour"], [/\bparts\b/g, "pièces"], [/^every (\S+)th name$/, "un nom sur $1"]];
const finals = (o) => { if (Array.isArray(o)) o.forEach(finals); else if (o && typeof o === "object") { if (typeof o.final === "string") o.final = o.answer?.kind === "choice" && /[a-z]{3}/i.test(o.final.replace(/\\\(.*?\\\)/g, "")) ? o.answer.options[o.answer.correct].replace(/\.$/, "") + (o.final.match(/^[a-z]+(, \\\(.*)$/)?.[1] ?? "") : FIN.reduce((t, [a, b]) => t.replace(a, b), o.final); Object.values(o).forEach(finals); } };
finals(fr.lessons);
console.log(widened, "figures widened");
// Short answer choices are shared by many questions: make them agree with the question they are in.
const AGREE = [
  [/^La solution se lit comme/, { aire: "l'aire" }],
  [/^Un graphique du coût coupe|^Dans ce forfait, le/, { taux: "le taux", maximum: "le maximum", pente: "la pente" }],
  [/^La tendance d'un graphique est/, { "point le plus haut": "le point le plus haut" }],
  [/avec une pente qui diminue est/, { diminue: "décroissant" }],
  [/^Le sommet d'un graphique du profit/, { "point d'équilibre": "le point d'équilibre", minimum: "le minimum" }],
  [/^Une bonne description comprend|^Une prédiction devrait énoncer/, { unités: "les unités" }],
  [/^Les données \$3,6,12,24\$ sont/, { exponentiel: "exponentielles", linéaire: "linéaires", constant: "constantes" }],
  [/^Pour les ventes \$20/, { exponentiel: "tendance exponentielle" }],
  [/^Un graphique de refroidissement/, { linéaire: "une relation linéaire", croissance: "une croissance", constant: "une valeur constante" }],
  [/^Un graphique horizontal (montre|a) un taux/, { nulle: "zéro", une: "un", négatif: "un nombre négatif" }],
  [/La grandeur du taux/, { constant: "reste constante", nulle: "est nulle" }],
  [/^Une courbe de plus en plus raide a un taux/, { augmente: "qui augmente", diminue: "qui diminue", nulle: "nul" }],
  [/^Deux forfaits ont le même taux/, { "droites parallèles": "des droites parallèles" }],
  [/le taux est :$/, { nulle: "nul" }],
  [/^Des premières différences égales/, { exponentiel: "une relation exponentielle" }],
  [/différence constante signifie un modèle/, { non: "aucun" }],
  [/^Une quantité constante ajoutée/, { aucune: "aucun modèle" }],
  [/^Pour défaire \$x\^3\$/, { _p: "Pour défaire $x^3$, utilise :", "racine cubique": "la racine cubique", "racine carrée": "la racine carrée", inverse: "l'inverse", carré: "le carré" }],
  [/^Lequel croît plus vite en 20 ans/, { égaux: "les deux autant" }],
  [/^Dans \$A=P\(1\+i\)\^n\$, \$[ni]\$ est/, { "nombre de périodes de composition": "le nombre de périodes de composition", taux: "le taux", capital: "le capital", intérêt: "l'intérêt", "taux par période": "le taux par période", "nombre d'années": "le nombre d'années", "intérêt total": "l'intérêt total" }],
  [/^Une VF plus grande vient/, { "plus de versements": "de plus de versements" }],
  [/^Dans la formule de la VF, \$R\$/, { taux: "le taux", "valeur future": "la valeur future" }],
  [/^Un dépôt mensuel régulier|^Épargner 200/, { annuité: "une annuité", hypothèque: "une hypothèque", prêt: "un prêt" }],
  [/^La VA sert à évaluer/, { "intérêt simple": "l'intérêt simple" }],
  [/^Le capital d'un prêt est égal à la ___/, { total: "somme", intérêt: "part d'intérêt" }],
  [/la VA de versements fixes est/, { "plus grand": "plus grande", "plus petit": "plus petite" }],
  [/^Lesquels augmentent (la VA|l'intérêt)/, { "d'un taux plus élevé": "un taux plus élevé" }],
  [/^La période d'amortissement est/, { "mise de fonds": "la mise de fonds" }],
  [/^Lesquels font partie d'un prêt/, { capital: "le capital", intérêt: "l'intérêt" }],
  [/^Une mise de fonds est payée/, { mensuelle: "chaque mois" }],
  [/^Les premiers versements hypothécaires/, { intérêt: "de l'intérêt", capital: "du capital" }],
  [/^La propriété peut bâtir/, { louer: "la location", dépôts: "des dépôts" }],
  [/^Raisons pour lesquelles louer/, { "elle bâtit une valeur nette": "on bâtit une valeur nette" }],
  [/^Qu'est-ce qui (est en général moins cher|peut être mieux à long)/, { location: "la location", propriété: "la propriété" }],
  [/payés par un propriétaire|^En général, les locataires|^Un budget « 50|^Les dépenses (variables|fixes) comprennent/, { louer: "le loyer", besoins: "les besoins", envies: "les envies", épicerie: "l'épicerie", loisirs: "les loisirs", "intérêt hypothécaire": "l'intérêt hypothécaire" }],
  [/payés par un propriétaire|Pour comparer louer et acheter|^Les coûts de la|^Un coût de la/, { "impôt foncier": "l'impôt foncier", "réparations du toit": "les réparations du toit" }],
  [/^Pour un revenu de 3200/, { déficit: "il y a un déficit", équilibré: "équilibré" }],
  [/^Un solide composé peut être/, { "avec une seule formule": "trouvé avec une seule formule" }],
  [/^Formules de volume/, { "cube de $6s^2$": "cube $6s^2$" }],
  [/rectangle de (plus petit périmètre|plus grande aire) est/, { carré: "un carré", triangle: "un triangle" }],
  [/mène à une forme proche/, { cube: "d'un cube" }],
  [/^Pour un(e aire totale| volume) fixe, la boîte/, { cube: "un cube", sphère: "une sphère", cylindre: "un cylindre" }],
  [/^Un cube est optimal pour/, { "max SA": "une aire totale maximale" }],
  [/^Pour une boîte de conserve \(cylindre\)/, { _p: "Pour une boîte de conserve (cylindre) de volume fixe, le moins de matériel demande une hauteur :", "égale au diamètre": "à peu près égale au diamètre", "deux fois le diamètre": "de deux fois le diamètre", "la moitié du rayon": "de la moitié du rayon" }],
  [/d'aire totale minimale a :$/, { "SA $54$": "une aire totale de $54$", "SA $27$": "une aire totale de $27$", "la forme d'un cube": "la forme d'un cube" }],
  [/^Utilise la loi des (sinus|cosinus) quand/, { ASA: "ACA", AAS: "AAC", SSS: "CCC", SAS: "CAC", AAA: "AAA" }],
  [/^Dans un triangle rectangle :/, { "opposée à l'angle droit": "l'hypoténuse est opposée à l'angle droit" }],
  [/est opposé à :$/, { hypoténuse: "l'hypoténuse" }],
  [/^Si un triangle a un angle droit/, { Pythagore: "le théorème de Pythagore" }],
  [/^Ces lois fonctionnent dans/, { carrés: "les carrés" }], [/^Ces lois s'appliquent/, { "tout triangle": "à tout triangle" }],
  [/^Quelle loi donne un côté/, { "loi des cosinus": "la loi des cosinus", "loi des sinus": "la loi des sinus", Pythagore: "le théorème de Pythagore", "Pythagore seulement": "le théorème de Pythagore seulement" }],
  [/^Le mode est :|^La (médiane|moyenne) est :/, { étendue: "l'étendue", moyenne: "la moyenne" }],
  [/^On remet un sondage/, {}], [/puis prendre un échantillon dans chacune/, { "de recensement": "un recensement" }], [/^Un sondage en ligne où/, { "de recensement": "un recensement" }],
  [/^Interroger (seulement|les clients)|^Choisir un nom sur/, { "de recensement": "un recensement", aléatoire: "un échantillon aléatoire", stratifié: "un échantillon stratifié", "la réponse volontaire": "un échantillon à réponse volontaire" }],
  [/est affreuse\? » est/, { "question tendancieuse": "une question tendancieuse", "question neutre": "une question neutre" }],
  [/qu'un recensement est souvent/, { biaisée: "biaisé" }], [/^Un échantillon biaisé mène/, { "de recensement": "un recensement" }],
  [/variable indépendante est :$/, { température: "la température", ventes: "les ventes" }],
  [/^Un point loin de la tendance est/, { moyenne: "une moyenne", axe: "un axe" }],
  [/montre une relation ___/, { négatif: "négative", positif: "positive" }],
  [/^La variable indépendante va sur/, { diagonale: "la diagonale" }], [/sont aussi dites/, { aléatoire: "aléatoires" }],
  [/à l'intérieur des données, on utilise/, { "de recensement": "un recensement" }],
  [/^La pointure et la note au test/, { "forte positive": "une forte relation positive", "forte négative": "une forte relation négative", parfaite: "une relation parfaite" }],
  [/^\$r=[-.\d]+\$ (indique|signifie)/, { "forte positive": "une forte corrélation positive", "forte négative": "une forte corrélation négative", "faible positive": "une faible corrélation positive", "faible et négative": "une faible corrélation négative", "positive parfaite": "une corrélation positive parfaite", "négative parfaite": "une corrélation négative parfaite", parfaite: "une corrélation parfaite", faible: "une faible corrélation" }],
  [/^Des événements complémentaires/, { "leur somme est $1$": "ont des probabilités de somme $1$", "leur somme est $0$": "ont des probabilités de somme $0$" }],
  [/^Probabilité \$=/, { favorables: "nombre de résultats favorables" }],
  [/^Des événements indépendants/, { "toujours additionner": "on additionne toujours les probabilités" }],
];
const seenC = new Map();
fr.bank.forEach((q) => { if (!Array.isArray(q.choices)) return; for (const [r] of AGREE) if (r.test(q.prompt)) { const S = seenC.get(String(r)) ?? new Set(); q.choices.forEach((c) => S.add(c.text)); seenC.set(String(r), S); } const fix = AGREE.filter(([r]) => r.test(q.prompt)), art = q.choices.some((c) => /^l'/.test(c.text)); q.choices = q.choices.map((c) => { let t = c.text; for (const [, m] of fix) t = m[t] ?? t; if (art && t === "pente") t = "la pente"; if (art && t === "sommet") t = "le sommet"; return { ...c, text: t }; }); for (const [, m] of fix) if (m._p) q.prompt = m._p; });
fr.bank.forEach((q) => { q.prompt = q.prompt.replace(/(avec \$[in P],[in]\$) fixe,/, "$1 fixes,"); });
AGREE.forEach(([r, m]) => Object.keys(m).forEach((k) => { if (k !== "_p" && !seenC.get(String(r))?.has(k)) console.log("AGREE unused", r, k); }));
fs.writeFileSync(new URL("out/fr.json", D), JSON.stringify(fr));
const verbose = process.argv.includes("-v");
console.log(`${n} translations, ${used.size} texts used; missing/identical ${missing.size}`); for (const [c, wh] of missing) console.log("  MISSING", wh, "|", c.slice(0, 160));
console.log(`${warn.length} warnings`); warn.slice(0, verbose ? 999 : 60).forEach((x) => console.log("  " + x)); console.log(`${swapped.size} intercept names switched`); if (verbose) swapped.forEach((x) => console.log("  " + x));
const ids = new Set([...fr.lessons, ...fr.worksheets, ...fr.assignments, ...fr.bank].map((x) => x.id)); console.log("ids", ids.size, "bank without lesson", fr.bank.filter((q) => !q.lesson_id).length);
