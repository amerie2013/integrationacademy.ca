// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/l7_5.mjs — modifier i18n/, pas ce fichier.
// MCF3M 7.5 — Exponential Growth: A = A₀(1 + r)ᵗ, doubling and tripling models A = A₀·2^(t/d), reading the rate
// and initial value, finding the time to reach a target by tables/graphs, linear vs exponential growth.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard } from "../lib.mjs";
import { EG, P, r2 } from "./efig.mjs";
const S = String.raw;

export const TITLE = "7.5 La croissance exponentielle";
const pop = (t) => 25000 * 1.03 ** t;

export const blocks = () => [
  intro({
    icon: "🌱",
    title: "La croissance exponentielle",
    overview: S`Quand une quantité augmente du même <b>pourcentage</b> à chaque période — une ville qui croît de \(3\%\) par an, des bactéries qui doublent toutes les \(20\) minutes — elle est multipliée par le même facteur chaque fois. À partir de \(A_0\) et avec un taux de croissance \(r\) par période, on a après \(t\) périodes \(A=A_0(1+r)^t\). Le facteur de croissance \(1+r\) est la base \(b\) de la leçon 7.4. Cette leçon construit ces modèles, les lit et les utilise pour prédire.`,
    goals: [
      "écrire un modèle de croissance A = A₀(1 + r)ᵗ à partir d'un taux en pourcentage;",
      "écrire un modèle de doublement A = A₀·2^(t/d) à partir d'un temps de doublement;",
      "trouver la valeur initiale et le taux de croissance à partir d'une équation ou d'une table;",
      "prédire des valeurs et trouver quand une cible est atteinte à l'aide de tables ou de graphiques;",
      "comparer la croissance linéaire et la croissance exponentielle.",
    ],
    curriculum: "B2.2 (reconnaître des fonctions exponentielles tirées de situations réelles de croissance), B2.3 (résoudre des problèmes à l'aide d'équations données de fonctions exponentielles en remplaçant l'exposant et en interprétant des graphiques)",
    prior: [
      [S`Augmente \(400\) de \(5\%\) en une seule étape.`, S`\(400\times1.05=420\).`],
      [S`Évalue \(2^6\).`, S`\(64\).`],
      [S`Quel est le rapport dans \(10,\ 12,\ 14.4\)?`, S`\(1.2\).`],
    ],
    words: [
      ["Valeur initiale A₀", "la quantité à t = 0", "25 000 habitants"],
      ["Taux de croissance r", "le pourcentage d'augmentation par période, sous forme décimale", "3% → 0.03"],
      ["Facteur de croissance", "1 + r : ce par quoi on multiplie à chaque période", "1.03"],
      ["Temps de doublement", "le temps nécessaire pour que la quantité double", "20 min"],
      ["Croissance exponentielle", "multiplication répétée par un facteur > 1", "A = A₀(1 + r)ᵗ"],
    ],
  }),

  section("📌 Une croissance en pourcentage est une multiplication répétée", S`
  ${table(["Année t", "0", "1", "2", "3", "t"], [["Population", "25 000", "25 000(1.03)", "25 000(1.03)²", "25 000(1.03)³", "25 000(1.03)ᵗ"]])}
  ${EG([pop], { view: { xmin: 0, xmax: 30, ymin: 0, ymax: 65000 }, step: { x: 5, y: 10000 }, points: [P(0, 25000, "(0, 25 000)"), P(10, r2(pop(10)), "(10, 33 598)")], xlabel: "t (années)", ylabel: "P", cap: "P = 25 000(1.03)ᵗ" })}
  ${table(["Situation", "Modèle"], [["augmente de r% par période", "\\(A=A_0(1+r)^t\\)"], ["double toutes les d unités de temps", "\\(A=A_0\\cdot2^{t/d}\\)"], ["triple toutes les d unités de temps", "\\(A=A_0\\cdot3^{t/d}\\)"]])}
  ${keyIdea(S`Transforme le pourcentage en facteur : augmente de \(3\%\) → multiplie par \(1.03\); augmente de \(12.5\%\) → multiplie par \(1.125\). L'exposant compte le nombre de périodes écoulées.`)}`),

  widget("expModel", { start: "growth" }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Une croissance de 3% est un facteur de 1.03, et non 0.03 ni 3.",
    "Utilise le nombre de PÉRIODES comme exposant : 2 heures de doublements de 20 minutes donnent 6 doublements.",
    "N'ajoute pas la même quantité chaque année — ce serait une croissance linéaire.",
    "Arrondis seulement à la fin; garde toutes les décimales de la calculatrice.",
    "Les populations sont des nombres entiers : arrondis de façon sensée dans la réponse finale.",
  ])}`),

  examples([
    ["Une ville en croissance", S`Une ville de \(25\,000\) habitants croît de \(3\%\) par an. Écris un modèle et trouve la population après \(10\) ans.`,
      [S`<b>Valeurs.</b> \(A_0=25\,000\), \(r=0.03\), facteur \(1.03\).`,
        S`<b>Modéliser.</b> \(P=25\,000(1.03)^t\).`,
        S`<b>Substituer.</b> \(P(10)=25\,000(1.03)^{10}\approx25\,000(1.343916)\approx33\,597.91\).`,
        S`<b>Réponse.</b> Environ \(33\,598\) habitants. Vérification : plus que \(25\,000+10(750)=32\,500\), car la croissance se cumule ✓`],
      S`P = 25 000(1.03)ᵗ; environ 33 598 habitants`,
      EG([pop], { view: { xmin: 0, xmax: 15, ymin: 0, ymax: 45000 }, step: { x: 1, y: 5000 }, points: [P(10, r2(pop(10)), "(10, 33 598)")], xlabel: "t", ylabel: "P" })],

    ["Des bactéries qui doublent", S`Une culture de \(400\) bactéries double toutes les \(20\) minutes. Combien y en a-t-il après \(2\) heures?`,
      [S`<b>Modèle.</b> \(N=400\cdot2^{t/20}\), \(t\) en minutes.`,
        S`<b>Nombre de doublements.</b> \(\frac{120}{20}=6\).`,
        S`<b>Évaluer.</b> \(400\times2^6=400\times64=25\,600\).`,
        S`<b>Vérification étape par étape.</b> \(400\to800\to1600\to3200\to6400\to12\,800\to25\,600\) ✓`],
      S`25 600 bactéries`,
      EG([(t) => 400 * 2 ** (t / 20)], { view: { xmin: 0, xmax: 130, ymin: 0, ymax: 28000 }, step: { x: 20, y: 4000 }, points: [P(60, 3200, "(60, 3200)"), P(120, 25600, "(120, 25 600)")], xlabel: "t (min)", ylabel: "N" })],

    ["Lire un modèle", S`(a) Donne la valeur initiale et le taux de croissance de \(y=1200(1.065)^t\). (b) Une table a les valeurs \(500,\ 540,\ 583.2\) pour \(t=0,1,2\). Trouve son taux de croissance et son modèle.`,
      [S`<b>(a)</b> Valeur initiale \(1200\); facteur \(1.065\Rightarrow r=0.065=6.5\%\).`,
        S`<b>(b) Rapports.</b> \(\frac{540}{500}=1.08\), \(\frac{583.2}{540}=1.08\).`,
        S`<b>Taux.</b> \(1.08-1=0.08=8\%\).`,
        S`<b>Modéliser.</b> \(y=500(1.08)^t\).`],
      S`(a) 1200, 6.5%; (b) 8%, y = 500(1.08)ᵗ`,
      EG([{ f: (t) => 500 * 1.08 ** t, color: "violet" }], { view: { xmin: 0, xmax: 6, ymin: 0, ymax: 900 }, step: { x: 1, y: 100 }, points: [P(0, 500, "(0, 500)"), P(1, 540, "(1, 540)"), P(2, 583.2, "(2, 583.2)")], xlabel: "t", ylabel: "y" })],

    ["Quand la cible est-elle atteinte?", S`Pour \(P=25\,000(1.03)^t\), en quelle année la population dépasse-t-elle \(40\,000\) pour la première fois?`,
      [S`<b>Essayer des valeurs.</b> \(t=15\) : \(25\,000(1.03)^{15}\approx38\,949\).`,
        S`<b>Année suivante.</b> \(t=16\) : \(\approx40\,118\).`,
        S`<b>Conclusion.</b> La population dépasse \(40\,000\) pour la première fois pendant l'année \(16\).`,
        S`<b>Vérification graphique.</b> La courbe coupe \(P=40\,000\) entre \(t=15\) et \(t=16\) ✓`],
      S`pendant l'année 16`,
      EG([pop], { view: { xmin: 0, xmax: 20, ymin: 20000, ymax: 50000 }, step: { x: 2, y: 5000 }, lines: [{ m: 0, b: 40000, color: "green", dash: true, label: "40 000" }], points: [P(15, r2(pop(15)), "(15, 38 949)"), P(16, r2(pop(16)), "(16, 40 118)", "red")], xlabel: "t", ylabel: "P" })],

    ["Linéaire ou exponentielle", S`La ville A a \(30\,000\) habitants et en gagne \(1200\) par an. La ville B en a \(30\,000\) et croît de \(3.5\%\) par an. Compare-les après \(20\) ans.`,
      [S`<b>Ville A (linéaire).</b> \(30\,000+1200(20)=54\,000\).`,
        S`<b>Ville B (exponentielle).</b> \(30\,000(1.035)^{20}\approx59\,694\).`,
        S`<b>Premières années.</b> L'année 1, B gagne seulement \(1050\) — moins que A — mais le gain annuel de B augmente sans cesse.`,
        S`<b>Conclusion.</b> B dépasse A l'année \(9\) et reste en avance.`],
      S`A : 54 000; B : environ 59 694`,
      EG([{ f: (t) => 30000 + 1200 * t, color: "green" }, { f: (t) => 30000 * 1.035 ** t, color: "violet" }], { view: { xmin: 0, xmax: 25, ymin: 25000, ymax: 75000 }, step: { x: 5, y: 10000 }, points: [P(20, 54000, "A (20, 54 000)", "green"), P(20, r2(30000 * 1.035 ** 20), "B (20, 59 694)")], xlabel: "t", ylabel: "P", cap: "vert : linéaire · violet : exponentielle" })],
  ]),

  practice([
    q("taux", S`Quel taux de croissance en pourcentage \(y=800(1.05)^t\) représente-t-elle?`, num(5), "1.05 − 1.", [S`\(5\%\).`], S`\(5\)`),
    q("init.", S`Donne la valeur initiale de \(y=1500(1.12)^t\).`, num(1500), "t = 0.", [S`\(1500\).`], S`\(1500\)`),
    q("double", S`\(50\) bactéries doublent toutes les heures. Combien y en a-t-il après \(5\) heures?`, num(1600), "50 × 2⁵.", [S`\(1600\).`], S`\(1600\)`),
    q("deux", S`\(2000\) augmente de \(10\%\) par an. Trouve la quantité après \(2\) ans.`, num(2420), "2000 × 1.1².", [S`\(2420\).`], S`\(2420\)`),
    q("lequel", S`Laquelle modélise une croissance de \(4\%\) à partir de \(300\)?`, choice(["y = 300(1.04)ᵗ", "y = 300(0.04)ᵗ", "y = 300 + 4t", "y = 1.04(300)ᵗ"], 0), "Facteur 1.04.", [S`\(y=300(1.04)^t\).`], S`y = 300(1.04)ᵗ`),
  ]),

  ...hard([
    ["Temps de doublement", S`Une population double tous les \(12\) ans. Elle est de \(18\,000\) maintenant. Trouve la population dans \(30\) ans.`,
      [S`<b>Modéliser.</b> \(P=18\,000\cdot2^{t/12}\).`,
        S`<b>Doublements.</b> \(\frac{30}{12}=2.5\).`,
        S`<b>Évaluer.</b> \(18\,000\times2^{2.5}\approx18\,000\times5.656854\approx101\,823\).`,
        S`<b>Vraisemblance.</b> Entre \(2^2\) et \(2^3\) fois : entre \(72\,000\) et \(144\,000\) ✓`],
      S`environ 101 823`,
      EG([(t) => 18000 * 2 ** (t / 12)], { view: { xmin: 0, xmax: 36, ymin: 0, ymax: 150000 }, step: { x: 6, y: 20000 }, points: [P(12, 36000, "(12, 36 000)"), P(24, 72000, "(24, 72 000)"), P(30, 101823, "(30, 101 823)", "red")], xlabel: "t", ylabel: "P" })],
    ["Trouver le taux", S`Une colonie passe de \(6400\) à \(8100\) en \(2\) ans à un taux constant en pourcentage. Trouve le taux.`,
      [S`<b>Équation.</b> \(6400(1+r)^2=8100\Rightarrow(1+r)^2=1.265625\).`,
        S`<b>Racine carrée.</b> \(1+r=1.125\).`,
        S`<b>Taux.</b> \(r=0.125=12.5\%\) par an.`,
        S`<b>Vérification.</b> \(6400\times1.125=7200\), \(7200\times1.125=8100\) ✓`],
      S`12.5% par an`],
  ], [
    q("hard", S`Trouve \(5000(1.04)^8\) (deux décimales).`, num(6842.85, 0.011), "Calculatrice.", [S`\(\approx6842.85\).`], S`\(6842.85\)`),
    q("hard", S`\(20\) cellules triplent toutes les \(5\) h. Combien y en a-t-il après \(15\) h?`, num(540), "20 × 3³.", [S`\(540\).`], S`\(540\)`),
    q("hard", S`Pour quel \(t\) entier \(100(1.2)^t\) dépasse-t-elle \(500\) pour la première fois?`, num(9), "t = 8: 429.98; t = 9: 515.98.", [S`\(t=9\).`], S`\(9\)`),
    q("hard", S`Quel est le taux de croissance en pourcentage de \(y=3200(1.0275)^t\)?`, num(2.75, 0.001), "1.0275 − 1.", [S`\(2.75\%\).`], S`\(2.75\)`),
    q("hard", S`Une quantité passe de \(400\) à \(484\) en \(2\) ans à un taux constant. Trouve le taux en pourcentage.`, num(10), "(1 + r)² = 1.21.", [S`\(r=10\%\).`], S`\(10\)`),
  ]),

  wrapUp({
    qas: [
      ["Quel est le modèle de croissance?", "A = A₀(1 + r)ᵗ : départ A₀, facteur 1 + r par période, t périodes."],
      ["Comment écrire un modèle de doublement?", "A = A₀·2^(t/d), où d est le temps de doublement."],
      ["Comment lire le taux dans y = 1200(1.065)ᵗ?", "Soustrais 1 du facteur : 0.065 = 6.5%."],
      ["Comment trouver quand une cible est atteinte?", "Essaie des valeurs entières de t (ou lis le graphique) jusqu'à ce que le modèle dépasse la cible."],
      ["Pourquoi la croissance exponentielle l'emporte-t-elle sur la croissance linéaire?", "Le gain annuel augmente lui-même, parce que c'est un pourcentage d'une quantité qui augmente."],
    ],
    summary: [
      "A = A₀(1 + r)ᵗ.",
      "Doublement : A₀·2^(t/d).",
      "Facteur − 1 = taux.",
      "L'exponentielle finit par l'emporter sur la linéaire.",
    ],
    next: "la leçon 7.6 modélise la décroissance : demi-vies et dépréciation.",
  }),
];
