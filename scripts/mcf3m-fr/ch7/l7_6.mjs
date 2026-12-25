// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/l7_6.mjs — modifier i18n/, pas ce fichier.
// MCF3M 7.6 — Exponential Decay: A = A₀(1 − r)ᵗ, half-life models A = A₀(½)^(t/h), depreciation, leaking
// pressure, cooling toward room temperature; reading rates; finding when a level is reached.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard } from "../lib.mjs";
import { EG, P, r2 } from "./efig.mjs";
const S = String.raw;

export const TITLE = "7.6 La décroissance exponentielle";
const car = (t) => 32000 * 0.85 ** t;
const drug = (t) => 80 * 0.5 ** (t / 6);
const tire = (t) => 240 * 0.96 ** t;
const tea = (t) => 20 + 70 * 0.5 ** (t / 8);

export const blocks = () => [
  intro({
    icon: "📉",
    title: "La décroissance exponentielle",
    overview: S`Certaines quantités diminuent du même <b>pourcentage</b> à chaque période : une voiture perd de la valeur, un médicament quitte le corps, l'air s'échappe d'un pneu. Perdre \(r\) par période signifie garder \(1-r\), donc après \(t\) périodes \(A=A_0(1-r)^t\). Quand une quantité est réduite de moitié toutes les \(h\) unités de temps, \(A=A_0\left(\tfrac12\right)^{t/h}\) — c'est le modèle de la <b>demi-vie</b>. Les graphiques descendent vite au début, puis s'aplatissent vers une asymptote.`,
    goals: [
      "écrire un modèle de décroissance A = A₀(1 − r)ᵗ à partir d'une perte en pourcentage;",
      "écrire et utiliser un modèle de demi-vie A = A₀(½)^(t/h);",
      "trouver le taux de décroissance et la valeur initiale à partir d'une équation ou d'une table;",
      "trouver quand une quantité passe sous un niveau à l'aide de tables ou de graphiques;",
      "modéliser le refroidissement comme une différence avec la température ambiante qui décroît.",
    ],
    curriculum: "B2.2 (reconnaître des fonctions exponentielles tirées de situations de décroissance : désintégration radioactive, refroidissement, pression dans un pneu qui fuit), B2.3 (résoudre des problèmes à l'aide d'équations et de graphiques exponentiels donnés)",
    prior: [
      [S`Diminue \(500\) de \(20\%\) en une seule étape.`, S`\(500\times0.8=400\).`],
      [S`Évalue \(\left(\frac12\right)^4\).`, S`\(\frac1{16}\).`],
      [S`\(y=3(0.7)^x\) est-elle croissante ou décroissante?`, S`Décroissante : \(0<0.7<1\).`],
    ],
    words: [
      ["Taux de décroissance r", "le pourcentage perdu par période, sous forme décimale", "15% → 0.15"],
      ["Facteur de décroissance", "1 − r : la fraction gardée à chaque période", "0.85"],
      ["Demi-vie h", "le temps nécessaire pour que la quantité diminue de moitié", "6 h"],
      ["Dépréciation", "perte de valeur au fil du temps", "une voiture"],
      ["Asymptote", "le niveau dont le graphique s'approche", "0, ou la température ambiante"],
    ],
  }),

  section("📌 Perdre un pourcentage à chaque période", S`
  ${table(["Année t", "0", "1", "2", "t"], [["Valeur ($)", "32 000", "32 000(0.85)", "32 000(0.85)²", "32 000(0.85)ᵗ"]])}
  ${EG([car], { view: { xmin: 0, xmax: 15, ymin: 0, ymax: 35000 }, step: { x: 1, y: 5000 }, points: [P(0, 32000, "(0, 32 000)"), P(5, r2(car(5)), "(5, 14 198)")], xlabel: "t (années)", ylabel: "V", cap: "V = 32 000(0.85)ᵗ" })}
  ${table(["Situation", "Modèle"], [["perd r% par période", "\\(A=A_0(1-r)^t\\)"], ["demi-vie h", "\\(A=A_0\\left(\\tfrac12\\right)^{t/h}\\)"], ["refroidissement jusqu'à la température ambiante R", "\\(T=R+(T_0-R)\\left(\\tfrac12\\right)^{t/h}\\)"]])}
  ${keyIdea(S`Perdre \(15\%\) signifie garder \(85\%\) : le facteur de décroissance est \(0.85\). L'exposant compte les périodes (années, demi-vies, heures). Le graphique s'approche de son asymptote sans jamais l'atteindre.`)}`),

  widget("expModel", { start: "half" }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Une perte de 15% est un facteur de 0.85, et non 0.15 ni 1.15.",
    "Pour une demi-vie h, l'exposant est t/h, et non t.",
    "Dans le modèle, la décroissance n'atteint jamais 0; elle s'en approche seulement.",
    "Pour le refroidissement, c'est la DIFFÉRENCE avec la température ambiante qui décroît, et non la température elle-même.",
    "Lis « au-dessous » avec attention : trouve la première période entière après le passage du niveau.",
  ])}`),

  examples([
    ["Dépréciation", S`Une voiture de \(32\,000\) dollars perd \(15\%\) de sa valeur chaque année. Écris un modèle et trouve sa valeur après \(5\) ans.`,
      [S`<b>Facteur.</b> Garde \(85\%\) : \(1-0.15=0.85\).`,
        S`<b>Modéliser.</b> \(V=32\,000(0.85)^t\).`,
        S`<b>Substituer.</b> \(V(5)=32\,000(0.85)^5\approx32\,000(0.443705)\approx14\,198.57\).`,
        S`<b>Vérification.</b> La perte annuelle diminue : \(4800\) l'année 1, seulement environ \(2505\) l'année 5 ✓`],
      S`V = 32 000(0.85)ᵗ; environ 14 198.57 dollars`,
      EG([car], { view: { xmin: 0, xmax: 10, ymin: 0, ymax: 35000 }, step: { x: 1, y: 5000 }, points: [P(5, r2(car(5)), "(5, 14 198.57)")], xlabel: "t", ylabel: "V" })],

    ["Demi-vie", S`Une patiente prend \(80\) mg d'un médicament dont la demi-vie est de \(6\) h. Combien en reste-t-il après \(24\) h? après \(15\) h?`,
      [S`<b>Modéliser.</b> \(A=80\left(\frac12\right)^{t/6}\).`,
        S`<b>24 h.</b> \(\frac{24}6=4\) demi-vies : \(80\times\frac1{16}=5\) mg.`,
        S`<b>15 h.</b> \(\frac{15}6=2.5\): \(80(0.5)^{2.5}\approx14.14\) mg.`,
        S`<b>Vérification.</b> \(14.14\) est entre \(A(12)=20\) et \(A(18)=10\) ✓`],
      S`5 mg; environ 14.14 mg`,
      EG([drug], { view: { xmin: 0, xmax: 30, ymin: 0, ymax: 90 }, step: { x: 6, y: 10 }, points: [P(6, 40, "(6, 40)"), P(12, 20, "(12, 20)"), P(15, 14.14, "(15, 14.14)", "red"), P(24, 5, "(24, 5)")], xlabel: "t (h)", ylabel: "A (mg)" })],

    ["Lire des taux de décroissance", S`(a) Trouve la valeur initiale et le taux de décroissance de \(y=650(0.92)^t\). (b) Une table a \(900,\ 720,\ 576\) pour \(t=0,1,2\). Trouve le taux de décroissance et le modèle.`,
      [S`<b>(a)</b> Valeur initiale \(650\); le facteur \(0.92\Rightarrow\) correspond à une perte de \(1-0.92=0.08=8\%\) par période.`,
        S`<b>(b) Rapports.</b> \(\frac{720}{900}=0.8\), \(\frac{576}{720}=0.8\).`,
        S`<b>Taux.</b> \(1-0.8=0.2=20\%\) par période.`,
        S`<b>Modéliser.</b> \(y=900(0.8)^t\).`],
      S`(a) 650, 8%; (b) 20%, y = 900(0.8)ᵗ`,
      EG([(t) => 900 * 0.8 ** t], { view: { xmin: 0, xmax: 8, ymin: 0, ymax: 1000 }, step: { x: 1, y: 100 }, points: [P(0, 900, "(0, 900)"), P(1, 720, "(1, 720)"), P(2, 576, "(2, 576)")], xlabel: "t", ylabel: "y" })],

    ["Un pneu qui fuit", S`Un pneu à \(240\) kPa perd \(4\%\) de sa pression chaque heure. Après combien d'heures entières est-il au-dessous de \(180\) kPa pour la première fois?`,
      [S`<b>Modéliser.</b> \(p=240(0.96)^t\).`,
        S`<b>Essayer des valeurs.</b> \(t=7\) : \(240(0.96)^7\approx180.34\) — encore au-dessus.`,
        S`<b>Heure suivante.</b> \(t=8\) : \(\approx173.13\) — au-dessous.`,
        S`<b>Réponse.</b> Après \(8\) heures.`],
      S`8 heures`,
      EG([tire], { view: { xmin: 0, xmax: 12, ymin: 100, ymax: 260 }, step: { x: 1, y: 20 }, lines: [{ m: 0, b: 180, color: "green", dash: true, label: "180 kPa" }], points: [P(7, r2(tire(7)), "(7, 180.34)"), P(8, r2(tire(8)), "(8, 173.13)", "red")], xlabel: "t (h)", ylabel: "p (kPa)" })],

    ["Refroidissement", S`Un thé à \(90\) °C refroidit dans une pièce à \(20\) °C. La différence avec la température ambiante diminue de moitié toutes les \(8\) min. Écris un modèle et trouve la température après \(16\) min.`,
      [S`<b>Différence.</b> Elle commence à \(90-20=70\) °C et diminue de moitié toutes les \(8\) min : \(70\left(\frac12\right)^{t/8}\).`,
        S`<b>Modéliser.</b> \(T=20+70\left(\frac12\right)^{t/8}\).`,
        S`<b>16 min.</b> \(70\times\frac14=17.5\) : \(T=37.5\) °C.`,
        S`<b>Asymptote.</b> \(T=20\) : le thé s'approche de la température ambiante ✓`],
      S`T = 20 + 70(½)^(t/8); 37.5 °C`,
      EG([tea], { view: { xmin: 0, xmax: 48, ymin: 0, ymax: 100 }, step: { x: 8, y: 10 }, lines: [{ m: 0, b: 20, color: "red", dash: true, label: "pièce 20 °C" }], points: [P(0, 90, "(0, 90)"), P(16, 37.5, "(16, 37.5)")], xlabel: "t (min)", ylabel: "T (°C)" })],
  ]),

  practice([
    q("taux", S`Quel taux de décroissance en pourcentage \(y=500(0.75)^t\) représente-t-elle?`, num(25), "1 − 0.75.", [S`\(25\%\).`], S`\(25\)`),
    q("moitié", S`\(64\) g d'une substance ont une demi-vie de \(3\) jours. Combien en reste-t-il après \(9\) jours?`, num(8), "Trois réductions de moitié.", [S`\(64\to32\to16\to8\).`], S`\(8\)`),
    q("deux", S`Évalue \(1000(0.9)^2\).`, num(810), "1000 × 0.81.", [S`\(810\).`], S`\(810\)`),
    q("hl", S`Évalue \(y=200\left(\frac12\right)^{t/4}\) en \(t=8\).`, num(50), "Deux demi-vies.", [S`\(50\).`], S`\(50\)`),
    q("lequel", S`Quelle équation montre une décroissance?`, choice(["y = 50(0.97)ᵗ", "y = 50(1.97)ᵗ", "y = 0.97(50)ᵗ", "y = 50 + 0.97t"], 0), "Facteur entre 0 et 1.", [S`\(0.97<1\).`], S`y = 50(0.97)ᵗ`),
  ]),

  ...hard([
    ["Trouver une demi-vie", S`Un échantillon passe de \(120\) mg à \(15\) mg en \(21\) h. Trouve sa demi-vie.`,
      [S`<b>Fraction restante.</b> \(\frac{15}{120}=\frac18=\left(\frac12\right)^3\) : trois demi-vies.`,
        S`<b>Demi-vie.</b> \(21\div3=7\) h.`,
        S`<b>Vérification.</b> \(120\to60\to30\to15\) à \(7,14,21\) h ✓`],
      S`7 heures`,
      EG([(t) => 120 * 0.5 ** (t / 7)], { view: { xmin: 0, xmax: 28, ymin: 0, ymax: 130 }, step: { x: 7, y: 10 }, points: [P(7, 60, "(7, 60)"), P(14, 30, "(14, 30)"), P(21, 15, "(21, 15)")], xlabel: "t (h)", ylabel: "A (mg)" })],
    ["Trouver un taux de dépréciation", S`Une machine qui vaut \(28\,000\) dollars vaut \(20\,230\) dollars deux ans plus tard. Trouve le taux de dépréciation annuel.`,
      [S`<b>Équation.</b> \(28\,000(1-r)^2=20\,230\Rightarrow(1-r)^2=0.7225\).`,
        S`<b>Racine carrée.</b> \(1-r=0.85\).`,
        S`<b>Taux.</b> \(r=0.15=15\%\) par an.`,
        S`<b>Vérifier.</b> \(28\,000\times0.85=23\,800\); \(23\,800\times0.85=20\,230\) ✓`],
      S`15% par an`],
  ], [
    q("hard", S`Trouve \(500(0.8)^6\) (deux décimales).`, num(131.07, 0.011), "Calculatrice.", [S`\(131.072\).`], S`\(131.07\)`),
    q("hard", S`\(2400\) atomes ont une demi-vie de \(5\) ans. Combien en reste-t-il après \(20\) ans?`, num(150), "Quatre réductions de moitié.", [S`\(150\).`], S`\(150\)`),
    q("hard", S`Pour quel \(t\) entier \(1000(0.85)^t\) est-elle au-dessous de \(300\) pour la première fois?`, num(8), "t = 7: 320.6; t = 8: 272.5.", [S`\(8\).`], S`\(8\)`),
    q("hard", S`\(T=22+68\left(\frac12\right)^{t/10}\). Trouve \(T\) à \(t=20\).`, num(39), "22 + 17.", [S`\(39\).`], S`\(39\)`),
    q("hard", S`Une quantité passe de \(5000\) à \(4050\) en \(2\) ans à un taux de décroissance constant. Trouve le taux en pourcentage.`, num(10), "(1 − r)² = 0.81.", [S`\(r=10\%\).`], S`\(10\)`),
  ]),

  wrapUp({
    qas: [
      ["Quel est le modèle de décroissance?", "A = A₀(1 − r)ᵗ : on garde 1 − r de la quantité à chaque période."],
      ["Comment fonctionne un modèle de demi-vie?", "A = A₀(½)^(t/h) : t/h compte le nombre de demi-vies."],
      ["Comment trouver le taux dans y = 650(0.92)ᵗ?", "1 − 0.92 = 0.08 : perte de 8% par période."],
      ["Comment modéliser le refroidissement?", "T = pièce + (départ − pièce)(½)^(t/h) : la différence décroît."],
      ["La quantité atteint-elle un jour zéro?", "Pas dans le modèle : le graphique s'approche de son asymptote."],
    ],
    summary: [
      "A = A₀(1 − r)ᵗ.",
      "Demi-vie : A₀(½)^(t/h).",
      "1 − facteur = taux de décroissance.",
      "Refroidissement : la différence avec la température ambiante décroît.",
    ],
    next: "la leçon 7.7 révise tout le chapitre.",
  }),
];
