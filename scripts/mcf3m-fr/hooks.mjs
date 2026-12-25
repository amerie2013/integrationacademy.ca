// MCF3M-FR — retouches appliquées par gen.mjs aux fichiers générés (formules verrouillées comprises).
// L'image d'une fonction se note I (et non R comme en anglais, "range"). R reste : le nom d'une relation
// (R = {(1, 5), …}), le revenu (chapitre 3) et le versement d'une annuité (chapitre 8).
const CODES = { // réglages de widgets (codes, pas du texte) que la traduction avait changés
  "ch2/l2_5.mjs": ['init: "carré"', 'init: "square"'], "ch5/l5_5.mjs": ['init: "CAC"', 'init: "sas"'], "ch5/l5_6.mjs": ['init: "AAC"', 'init: "aas"'],
  "ch6/l6_1.mjs": ['shape: "pouls"', 'shape: "pulse"'], "ch7/l7_5.mjs": ['start: "croissance"', 'start: "growth"'], "ch7/l7_6.mjs": ['start: "moitié"', 'start: "half"'],
};
/** étiquettes de figures trop longues en français (voir overflow.mjs) */
const SHORT = {
  "ch1/l1_2.mjs": [["atterrit (8, 0)", "sol (8, 0)"]], "ch1/ws/w1_3.mjs": [["(2, −3) plein", "(2, −3)"]], "ch8/ws/w8_3.mjs": [["7000 maintenant", "7000 auj."]],
  "ch5/l5_2.mjs": [['"bateau 1"', '"bat. 1"'], ['"bateau 2"', '"bat. 2"']],
  "ch5/bank/h5_4.mjs": [['"monticule"', '"butte"']], "ch5/bank/h5_5.mjs": [["ancrage 2", "ancre 2"], ["ancrage 1", "ancre 1"]], "ch6/l6_5.mjs": [["axe : moyeu 14 m", "axe : 14 m"]],
  "ch8/l8_2.mjs": [['"quotidiennement"', '"par jour"']], "ch8/l8_3.mjs": [["10 000 maintenant", "10 000 auj."], ["12 000 plus tard", "12 000"]],
  "ch8/l8_6.mjs": [["1000 dollars à la fin de chaque année pendant 4 ans, 5% composé annuellement", "1000 dollars à chaque fin d'année pendant 4 ans, 5% composé"]],
  "ch8/l8_7.mjs": [["18 000 empruntés", "prêt 18 000"]], "ch8/l8_8.mjs": [["15 000 empruntés", "prêt 15 000"]], "ch8/bank/h8_3.mjs": [["5000 à payer", "5000 dus"]], "ch8/bank/h8_4.mjs": [["7.9% semestriel", "7.9% sem."]],
};
export function file(rel, out) {
  if (CODES[rel]) { const [a, b] = CODES[rel]; if (!out.includes(a)) throw new Error(`hook: ${rel} ${a}`); out = out.replace(a, b); }
  // les explorateurs gardent les lettres du cours : y = a sin(x − d) + c
  if (/^ch[16]\/l/.test(rel)) out = out.replace(/widget\("(funcTransform|sinTransform|keyPointMapper|fitSinusoid)", \{ /, '$&letters: "dc", ');
  if (/^ch8\//.test(rel)) out = out.replace(/(?<=\d )yr\b/g, "ans").replace(/\/mo, /g, "/mois, ");
  // sigles des cas de triangles : CCC, CAC, AAC, ACA, CCA
  if (/^ch5\//.test(rel)) out = out.split("\n").map((l) => /^\/\//.test(l) ? l : l.replace(/\b(SSS|SAS|AAS|ASA|SSA)\b/g, (m) => ({ SSS: "CCC", SAS: "CAC", AAS: "AAC", ASA: "ACA", SSA: "CCA" })[m])).join("\n");
  if (/^ch1\/ws/.test(rel)) out = out.replaceAll("R=\\mathbb{R}", "I=\\mathbb{R}");
  for (const [a, b] of SHORT[rel] ?? []) { if (!out.includes(a)) throw new Error(`hook: ${rel} ${a}`); out = out.replaceAll(a, b); }
  if (/^ch5\//.test(rel)) out = out.replace(/(?<=[\[ ])"top"/g, '"haut"').replace('["aigu", "right", "zéro"]', '["aigu", "droit", "nul"]');
  if (rel === "ch7/bank/em7_1.mjs") out = out.replace('label: "top"', 'label: "haut"').replace('label: "bottom"', 'label: "bas"');
  if (/^ch[38]\//.test(rel)) return out;
  out = out.replace(/(?<![A-Za-z\\{])R(?==\\+\{(?!\())/g, "I").replace(/(?<![A-Za-z\\{])R(?=:(\\+ |\\*[a-z]|\s*\d| ?[-−(]))/g, "I");
  out = out.replace(/(?<![A-Za-z\\{])R_([fg])(?==)/g, "I_$1");
  if (/ws\/w1_[36]\.mjs$/.test(rel)) out = out.replace(/\$R\$/g, "$I$");
  return out;
}
