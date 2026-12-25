// MCF3M-FR — plan du cours « Fonctions et applications » (miroir français de scripts/mcf3m/plan.mjs).
// Chaque leçon : [code, titre]; les titres sont ceux des fichiers générés ch<N>/l<N>_<M>.mjs.
/** French course (code "MCF3M-FR", language 'fr'). Never write to the English course CID_EN. */
export const CID = "4d434633-0000-4000-8000-00000000c0f1";
export const CID_EN = "9b5d2c58-858e-4609-a021-005c72bde403";
export const COURSE = "Fonctions et applications, 11e année (MCF3M)";

export const CHAPTERS = {
  1: "Fonctions et transformations du second degré",
  2: "Expressions du second degré",
  3: "Équations du second degré et forme factorisée",
  4: "Forme canonique et formule quadratique",
  5: "Trigonométrie des triangles acutangles",
  6: "Fonctions sinusoïdales",
  7: "Fonctions exponentielles",
  8: "Applications financières",
};

const two = (c) => c.split(".").map((x) => x.padStart(2, "0"));
/** fixed ids: lesson 4.3 = 4d434633-0004-4000-8000-0000000c0403, its assignment …0000000a0403 */
export const lessonId = (c) => { const [a, b] = two(c); return `4d434633-00${a}-4000-8000-0000000c${a}${b}`; };
export const newAsgId = (c) => { const [a, b] = two(c); return `4d434633-00${a}-4000-8000-0000000a${a}${b}`; };

export const LESSONS = [
  ["1.1", "Relations et fonctions"],
  ["1.2", "La notation fonctionnelle"],
  ["1.3", "Domaine et image"],
  ["1.4", "Comparer les relations affines et du second degré"],
  ["1.5", "Transformations des fonctions du second degré"],
  ["1.6", "Tracer une parabole à partir de la forme canonique"],
  ["1.7", "Révision du chapitre 1"],

  ["2.1", "Développer et simplifier des expressions du second degré"],
  ["2.2", "Mise en évidence d'un facteur commun"],
  ["2.3", "Factoriser des trinômes simples"],
  ["2.4", "Factoriser des trinômes complexes"],
  ["2.5", "Factoriser des expressions particulières du second degré"],
  ["2.6", "Révision du chapitre 2"],

  ["3.1", "Forme générale et forme factorisée"],
  ["3.2", "Résoudre des équations du second degré graphiquement"],
  ["3.3", "Résoudre des équations du second degré en factorisant"],
  ["3.4", "Résoudre des problèmes à l'aide d'équations du second degré"],
  ["3.5", "Modèles du second degré à partir de données"],
  ["3.6", "Révision du chapitre 3"],

  ["4.1", "Forme canonique et forme générale"],
  ["4.2", "Compléter le carré"],
  ["4.3", "La formule quadratique"],
  ["4.4", "Le discriminant et le nombre de racines"],
  ["4.5", "Problèmes de maximum et de minimum"],
  ["4.6", "Révision du chapitre 4"],

  ["5.1", "Les rapports trigonométriques de base"],
  ["5.2", "Problèmes avec deux triangles rectangles"],
  ["5.3", "La loi des sinus"],
  ["5.4", "La loi des cosinus"],
  ["5.5", "Résoudre des problèmes de triangles acutangles"],
  ["5.6", "Révision du chapitre 5"],

  ["6.1", "Les fonctions périodiques"],
  ["6.2", "La fonction sinus"],
  ["6.3", "Les transformations verticales de la fonction sinus"],
  ["6.4", "Les translations horizontales de la fonction sinus"],
  ["6.5", "Les modèles sinusoïdaux"],
  ["6.6", "Révision du chapitre 6"],

  ["7.1", "Les lois des exposants"],
  ["7.2", "Les exposants nuls et négatifs"],
  ["7.3", "Les exposants rationnels"],
  ["7.4", "Les fonctions exponentielles et leurs graphiques"],
  ["7.5", "La croissance exponentielle"],
  ["7.6", "La décroissance exponentielle"],
  ["7.7", "Révision du chapitre 7"],

  ["8.1", "Intérêt simple et intérêt composé"],
  ["8.2", "Intérêt composé : valeur future"],
  ["8.3", "La valeur actuelle"],
  ["8.4", "Trouver le taux d'intérêt et le temps"],
  ["8.5", "Annuités : valeur future"],
  ["8.6", "Annuités : valeur actuelle"],
  ["8.7", "Plans d'épargne et prêts"],
  ["8.8", "Révision du chapitre 8"],
];

export const lesson = (code) => {
  const l = LESSONS.find((x) => x[0] === code);
  if (!l) throw new Error(`no MCF3M-FR lesson ${code}`);
  return { code, title: l[1], full: `${code} ${l[1]}`, id: lessonId(code) };
};
export const isReview = (code) => /^Révision du chapitre/.test(lesson(code).title);
