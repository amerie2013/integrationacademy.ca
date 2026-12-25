// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/l8_1.mjs — modifier i18n/, pas ce fichier.
// MCF3M 8.1 — Simple and Compound Interest: I = Prt and A = P(1 + rt) as linear growth; compound interest year by
// year as repeated multiplication; A = P(1 + i)ⁿ with annual compounding; comparing the two.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard } from "../lib.mjs";
import { FG, P, r2, money, steps } from "./ffig.mjs";
const S = String.raw;

export const TITLE = "8.1 Intérêt simple et intérêt composé";
const cmp = (t) => 2000 * 1.05 ** t;

export const blocks = () => [
  intro({
    icon: "🏦",
    title: "Intérêt simple et intérêt composé",
    overview: S`L'intérêt est le prix à payer pour utiliser de l'argent. Avec l'<b>intérêt simple</b>, tu gagnes de l'intérêt seulement sur le <b>capital</b> de départ, donc le montant augmente du même nombre de dollars chaque année — une droite. Avec l'<b>intérêt composé</b>, l'intérêt de chaque année s'ajoute au solde et rapporte ensuite lui-même de l'intérêt, donc le montant est multiplié par le même facteur chaque année — une courbe exponentielle. Sur une longue période, la différence est grande.`,
    goals: [
      "calculer l'intérêt simple avec I = Prt et le montant A = P + I;",
      "trouver un taux ou un temps inconnu dans un problème d'intérêt simple;",
      "calculer l'intérêt composé année par année;",
      "utiliser A = P(1 + i)ⁿ pour une capitalisation annuelle;",
      "comparer l'intérêt simple et l'intérêt composé à l'aide de tables et de graphiques.",
    ],
    curriculum: "D1.1 (l'intérêt simple comme croissance linéaire), D1.2 (l'intérêt composé comme croissance exponentielle), D1.3 (résoudre des problèmes à l'aide des formules d'intérêt simple et d'intérêt composé)",
    prior: [
      [S`Écris \(4.5\%\) sous forme décimale.`, S`\(0.045\).`],
      [S`Évalue \(2000(1.05)^2\).`, S`\(2205\).`],
      [S`Quel type de croissance ajoute la même quantité à chaque pas?`, S`Linéaire.`],
    ],
    words: [
      ["Capital P", "l'argent placé ou emprunté au départ", "2000 dollars"],
      ["Intérêt I", "l'argent gagné ou payé pour l'utilisation d'une somme", "100 dollars par an"],
      ["Intérêt simple", "I = Prt : intérêt sur le capital seulement", "croissance linéaire"],
      ["Intérêt composé", "intérêt ajouté au solde et qui rapporte de l'intérêt", "croissance exponentielle"],
      ["Montant A", "capital plus intérêt", "valeur future"],
    ],
  }),

  section("📌 Deux façons de gagner de l'intérêt", S`
  ${table(["Année", "Simple (5% de 2000 chaque année)", "Composé (×1.05 chaque année)"], [["0", "2000", "2000"], ["1", "2100", "2100"], ["2", "2200", "2205"], ["3", "2300", "2315.25"], ["10", "3000", "3257.79"]])}
  ${FG([{ f: (t) => 2000 + 100 * t, color: "green" }, { f: cmp, color: "violet" }], { view: { xmin: 0, xmax: 20, ymin: 1800, ymax: 5500 }, step: { x: 2, y: 500 }, points: [P(10, 3000, "(10, 3000)", "green"), P(10, r2(cmp(10)), "(10, 3257.79)")], cap: "vert : intérêt simple · violet : intérêt composé (2000 dollars à 5%)" })}
  ${table(["", "Simple", "Composé (annuel)"], [["intérêt", "\\(I=Prt\\)", "\\(I=A-P\\)"], ["montant", "\\(A=P(1+rt)\\)", "\\(A=P(1+i)^n\\)"], ["croissance", "linéaire : + Pr chaque année", "exponentiel : × (1 + i) chaque année"]])}
  ${keyIdea(S`Écris le taux sous forme décimale et le temps en années. Simple : ajoute \(Pr\) chaque année. Composé : multiplie par \(1+i\) à chaque période.`)}`),

  widget("simpleCompound", { init: [2000, 5, 15] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Utilise r sous forme décimale : 5% → 0.05.",
    "Le temps doit correspondre au taux : mois ÷ 12 pour un taux annuel.",
    "Le montant A comprend le capital; l'intérêt I ne le comprend pas.",
    "L'intérêt composé n'est pas P × r × t : multiplie par (1 + i) à chaque période.",
    "Arrondis l'argent au cent près seulement à la fin.",
  ])}`),

  examples([
    ["Intérêt simple", S`Trouve l'intérêt simple et le montant quand on place \(2500\) dollars à \(4\%\) par an pendant \(3\) ans.`,
      [S`<b>Valeurs.</b> \(P=2500\), \(r=0.04\), \(t=3\).`,
        S`<b>Intérêt.</b> \(I=Prt=2500(0.04)(3)=300\) dollars.`,
        S`<b>Montant.</b> \(A=P+I=2800\) dollars.`,
        S`<b>Graphique.</b> \(A=2500+100t\) : une droite de pente \(100\) dollars par an ✓`],
      S`I = 300 dollars, A = 2800 dollars`,
      FG([{ f: (t) => 2500 + 100 * t, color: "green" }], { view: { xmin: 0, xmax: 6, ymin: 2000, ymax: 3200 }, step: { x: 1, y: 100 }, points: [P(0, 2500, "(0, 2500)"), P(3, 2800, "(3, 2800)")] })],

    ["Trouver le taux", S`Un prêt de \(1800\) dollars coûte \(270\) dollars d'intérêt simple sur \(2\) ans. Quel est le taux annuel?`,
      [S`<b>Réécrire.</b> \(r=\frac I{Pt}\).`,
        S`<b>Substituer.</b> \(r=\frac{270}{1800(2)}=\frac{270}{3600}=0.075\).`,
        S`<b>Pourcentage.</b> \(7.5\%\) par an.`,
        S`<b>Vérification.</b> \(1800(0.075)(2)=270\) ✓`],
      S`7.5% par an`,
      FG([{ f: (t) => 1800 + 135 * t, color: "green" }], { view: { xmin: 0, xmax: 4, ymin: 1600, ymax: 2400 }, step: { x: 1, y: 100 }, points: [P(0, 1800, "(0, 1800)"), P(2, 2070, "(2, 2070)")] })],

    ["L'intérêt composé année par année", S`\(2000\) dollars rapportent \(5\%\) composé annuellement. Trouve le solde après chacune des \(3\) premières années.`,
      [S`<b>Année 1.</b> Intérêt \(2000(0.05)=100\); solde \(2100\).`,
        S`<b>Année 2.</b> Intérêt \(2100(0.05)=105\); solde \(2205\).`,
        S`<b>Année 3.</b> Intérêt \(2205(0.05)=110.25\); solde \(2315.25\).`,
        S`<b>Régularité.</b> Chaque solde est \(1.05\) fois le précédent : \(2000(1.05)^3=2315.25\) ✓`],
      S`2100, 2205, 2315.25 dollars`,
      FG([], { view: { xmin: 0, xmax: 4, ymin: 1900, ymax: 2400 }, step: { x: 1, y: 50 }, segs: [steps(cmp, 3)], points: [P(1, 2100, "2100"), P(2, 2205, "2205"), P(3, 2315.25, "2315.25")] })],

    ["La formule de l'intérêt composé", S`Utilise \(A=P(1+i)^n\) pour trouver le montant après \(10\) ans pour \(2000\) dollars à \(5\%\) composé annuellement. Compare avec l'intérêt simple.`,
      [S`<b>Composé.</b> \(A=2000(1.05)^{10}\approx2000(1.628895)\approx3257.79\) dollars.`,
        S`<b>Simple.</b> \(A=2000(1+0.05\times10)=3000\) dollars.`,
        S`<b>Différence.</b> \(257.79\) dollars de plus avec la capitalisation — de l'intérêt gagné sur l'intérêt.`,
        S`<b>Graphique.</b> La courbe monte au-dessus de la droite, et l'écart ne cesse de s'agrandir ✓`],
      S`3257.79 contre 3000 dollars`,
      FG([{ f: (t) => 2000 + 100 * t, color: "green" }, { f: cmp, color: "violet" }], { view: { xmin: 0, xmax: 12, ymin: 1800, ymax: 3800 }, step: { x: 1, y: 200 }, points: [P(10, 3000, "simple 3000", "green"), P(10, r2(cmp(10)), "composé 3257.79")] })],

    ["L'intérêt d'une seule année", S`Pour \(2000\) dollars à \(5\%\) composé annuellement, combien d'intérêt gagne-t-on pendant l'année \(10\) seulement? Compare avec l'intérêt simple.`,
      [S`<b>Soldes.</b> \(A(9)=2000(1.05)^9\approx3102.66\); \(A(10)\approx3257.79\).`,
        S`<b>Intérêt de l'année 10.</b> \(3257.79-3102.66=155.13\) dollars.`,
        S`<b>Simple.</b> Toujours \(2000(0.05)=100\) dollars par an.`,
        S`<b>Pourquoi.</b> L'intérêt composé de l'année 10 est \(5\%\) du solde plus élevé \(3102.66\) ✓`],
      S`155.13 dollars (contre 100 dollars)`,
      FG([], { view: { xmin: 0, xmax: 11, ymin: 1900, ymax: 3400 }, step: { x: 1, y: 100 }, segs: [steps(cmp, 10)], points: [P(9, r2(cmp(9)), "(9, 3102.66)"), P(10, r2(cmp(10)), "(10, 3257.79)", "red")] })],
  ]),

  practice([
    q("si", S`Trouve l'intérêt simple sur \(1500\) dollars à \(3\%\) par an pendant \(4\) ans.`, num(180), "I = Prt.", [S`\(1500(0.03)(4)=180\).`], S`\(180\)`),
    q("sa", S`Trouve le montant : \(800\) dollars à \(6\%\) d'intérêt simple pendant \(5\) ans.`, num(1040), "P(1 + rt).", [S`\(800(1.3)=1040\).`], S`\(1040\)`),
    q("ca", S`Trouve le montant : \(1000\) dollars à \(10\%\) composé annuellement pendant \(2\) ans.`, num(1210), "1000 × 1.1².", [S`\(1210\).`], S`\(1210\)`),
    q("taux", S`\(500\) dollars rapportent \(60\) dollars d'intérêt simple en \(3\) ans. Trouve le taux en pourcentage.`, num(4), "r = I/(Pt).", [S`\(\frac{60}{1500}=0.04\).`], S`\(4\)`),
    q("lequel", S`Quel type d'intérêt donne une droite comme graphique du montant?`, choice(["l'intérêt simple", "l'intérêt composé", "les deux", "ni l'une ni l'autre"], 0), "Même somme chaque année.", [S`L'intérêt simple ajoute \(Pr\) chaque année.`], S`l'intérêt simple`),
  ]),

  ...hard([
    ["Quelle offre est la meilleure?", S`Tu peux placer \(5000\) dollars à \(6\%\) d'intérêt simple ou à \(5\%\) composé annuellement. Quelle est la meilleure offre pour \(8\) ans? pour \(10\) ans?`,
      [S`<b>8 ans.</b> Simple : \(5000(1.48)=7400\). Composé : \(5000(1.05)^8\approx7387.28\). L'intérêt simple est meilleur de \(12.72\) dollars.`,
        S`<b>10 ans.</b> Simple : \(5000(1.6)=8000\). Composé : \(5000(1.05)^{10}\approx8144.47\). L'intérêt composé est meilleur.`,
        S`<b>Conclusion.</b> Un taux composé plus bas finit par l'emporter sur un taux simple plus élevé; le croisement se produit entre \(8\) et \(10\) ans.`],
      S`8 ans : simple; 10 ans : composé`,
      FG([{ f: (t) => 5000 + 300 * t, color: "green" }, { f: (t) => 5000 * 1.05 ** t, color: "violet" }], { view: { xmin: 0, xmax: 14, ymin: 4500, ymax: 10500 }, step: { x: 2, y: 500 }, points: [P(8, 7400, "S 7400", "green"), P(10, r2(5000 * 1.05 ** 10), "C 8144.47")] })],
    ["Doublement", S`Combien d'années entières faut-il pour que l'argent double à \(8\%\) composé annuellement? à \(8\%\) d'intérêt simple?`,
      [S`<b>Composé.</b> \(1.08^9\approx1.999\) (tout juste insuffisant), \(1.08^{10}\approx2.159\) : l'argent double pendant l'année \(10\).`,
        S`<b>Simple.</b> \(1+0.08t=2\Rightarrow t=12.5\) ans.`,
        S`<b>Comparer.</b> La capitalisation double l'argent environ \(2.5\) ans plus tôt.`],
      S`10 ans (composé) contre 12.5 ans (simple)`],
  ], [
    q("hard", S`Combien d'années faut-il à \(1200\) dollars à \(5\%\) d'intérêt simple pour rapporter \(300\) dollars?`, num(5), "t = I/(Pr).", [S`\(\frac{300}{60}=5\).`], S`\(5\)`),
    q("hard", S`Trouve l'intérêt composé gagné sur \(3000\) dollars à \(4\%\) composé annuellement pendant \(3\) ans.`, num(374.59, 0.011), "3000(1.04)³ − 3000.", [S`\(3374.59-3000=374.59\).`], S`\(374.59\)`),
    q("hard", S`Trouve \(4000(1.06)^5\) au cent près.`, num(5352.90, 0.011), "Calculatrice.", [S`\(\approx5352.90\).`], S`\(5352.90\)`),
    q("hard", S`Pour \(1000\) dollars à \(10\%\) pendant \(3\) ans, combien l'intérêt composé (annuel) rapporte-t-il de plus que l'intérêt simple?`, num(31), "1331 − 1300.", [S`\(31\).`], S`\(31\)`),
    q("hard", S`Quel taux d'intérêt simple (en pourcentage) donne le même montant après \(2\) ans que \(10\%\) composé annuellement?`, num(10.5, 0.001), "1 + 2r = 1.21.", [S`\(r=0.105\).`], S`\(10.5\)`),
  ]),

  wrapUp({
    qas: [
      ["Qu'est-ce que l'intérêt simple?", "De l'intérêt sur le capital seulement : I = Prt, donc le montant croît de façon linéaire."],
      ["Qu'est-ce que l'intérêt composé?", "De l'intérêt ajouté au solde à chaque période, donc le montant croît de façon exponentielle : A = P(1 + i)ⁿ."],
      ["Comment trouver un taux inconnu en intérêt simple?", "r = I ÷ (Pt), puis on convertit en pourcentage."],
      ["Pourquoi l'intérêt composé croît-il plus vite?", "L'intérêt de chaque période rapporte aussi de l'intérêt."],
      ["En quoi les graphiques diffèrent-ils?", "Simple : une droite. Composé : une courbe qui se redresse vers le haut."],
    ],
    summary: [
      "Simple : I = Prt, A = P(1 + rt).",
      "Composé (annuel) : A = P(1 + i)ⁿ.",
      "Le simple est linéaire, le composé est exponentiel.",
      "Le composé finit par rapporter plus.",
    ],
    next: "la leçon 8.2 capitalise plus d'une fois par an : tous les six mois, tous les mois et plus.",
  }),
];
