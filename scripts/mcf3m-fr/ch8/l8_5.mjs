// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/l8_5.mjs — modifier i18n/, pas ce fichier.
// MCF3M 8.5 — Annuities: Future Value. Ordinary simple annuities: regular payments at the end of each period;
// FV as a sum of compound amounts; FV = R[(1 + i)ⁿ − 1]/i; interest earned; regular payment needed for a goal;
// the effect of starting early.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard } from "../lib.mjs";
import { FG, TL, P, r2, payments } from "./ffig.mjs";
const S = String.raw;

export const TITLE = "8.5 Annuités : valeur future";
const fv = (R, i, n) => (R * ((1 + i) ** n - 1)) / i;

export const blocks = () => [
  intro({
    icon: "💰",
    title: "Annuités : valeur future",
    overview: S`Une <b>annuité</b> est une série de versements égaux faits à intervalles de temps égaux : épargner \(150\) dollars chaque mois, ou déposer \(1000\) dollars chaque année. Dans une <b>annuité simple de fin de période</b>, les versements sont faits à la <b>fin</b> de chaque période, et la période de capitalisation correspond à la période de versement. Chaque versement rapporte de l'intérêt composé pendant une durée différente; en additionnant le tout, on obtient la <b>valeur future</b> \(FV=R\cdot\frac{(1+i)^n-1}{i}\).`,
    goals: [
      "décrire une annuité simple de fin de période à l'aide d'une droite du temps;",
      "trouver la valeur future en additionnant des montants composés, puis à l'aide de la formule;",
      "calculer le total des dépôts et l'intérêt gagné;",
      "trouver le versement régulier nécessaire pour atteindre un objectif d'épargne;",
      "expliquer pourquoi il est important de commencer tôt.",
    ],
    curriculum: "D2.1 (recueillir et interpréter de l'information sur les annuités), D2.2 (déterminer la valeur future d'une annuité simple de fin de période), D2.4 (résoudre des problèmes portant sur la valeur future d'annuités), D2.5 (effet d'un changement des conditions)",
    prior: [
      [S`Évalue \(1000(1.05)^3\).`, S`\(1157.63\).`],
      [S`Trouve \(i\) et \(n\) : versements mensuels pendant \(10\) ans à \(4.2\%\) composé mensuellement.`, S`\(0.0035\); \(120\).`],
      [S`Additionne \(1+1.05+1.05^2+1.05^3\).`, S`\(\approx4.310\).`],
    ],
    words: [
      ["Annuité", "versements égaux à intervalles égaux", "150 dollars par mois"],
      ["Annuité de fin de période", "versements à la FIN de chaque période", "dépôt le dernier jour"],
      ["Annuité simple", "période de versement = période de capitalisation", "mensuelle et mensuelle"],
      ["Versement régulier R", "le montant de chaque versement", "R = 150"],
      ["Valeur future FV", "valeur totale de tous les versements plus l'intérêt, à la fin", "FV = R[(1 + i)ⁿ − 1]/i"],
    ],
  }),

  section("📌 Additionner les versements", S`
  ${TL({ n: 4, unit: "années", title: "1000 dollars à la fin de chaque année, 5% composé annuellement", flows: [...payments(4, "1000", []).map((f) => ({ ...f, up: false })), { at: 4, label: "FV = ?" }] })}
  ${table(["Versement à la fin de l'année", "Années d'intérêt", "Valeur à l'année 4"], [["1", "3", "\\(1000(1.05)^3\\approx1157.63\\)"], ["2", "2", "\\(1000(1.05)^2=1102.50\\)"], ["3", "1", "\\(1000(1.05)=1050\\)"], ["4", "0", "\\(1000\\)"], ["total", "", "\\(\\approx4310.13\\)"]])}
  ${keyIdea(S`Le dernier versement ne rapporte rien; le premier rapporte pendant \(n-1\) périodes. En les additionnant tous, on obtient \(FV=R\cdot\frac{(1+i)^n-1}{i}\) avec \(i=\frac rm\) et \(n=mt\).`)}`),

  widget("annuityFV", { init: [1200, 4, 15] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Dans une annuité de fin de période, le DERNIER versement ne rapporte pas d'intérêt.",
    "Utilise le taux par période de versement i et le nombre de versements n.",
    "Total des dépôts = n × R; intérêt = FV − nR.",
    "Entre toute la formule en une seule ligne dans la calculatrice, avec des parenthèses autour de (1 + i)ⁿ − 1.",
    "La FV d'une annuité n'est pas P(1 + i)ⁿ : il n'y a pas de montant de départ unique.",
  ])}`),

  examples([
    ["Additionner les versements", S`On dépose \(1000\) dollars à la fin de chaque année pendant \(4\) ans à \(5\%\) composé annuellement. Trouve la valeur future en additionnant, puis vérifie avec la formule.`,
      [S`<b>Chaque versement.</b> \(1157.63+1102.50+1050+1000\).`,
        S`<b>Somme.</b> \(\approx4310.13\) dollars.`,
        S`<b>Formule.</b> \(FV=1000\cdot\frac{1.05^4-1}{0.05}\approx1000(4.310125)\approx4310.13\) ✓`,
        S`<b>Intérêt.</b> \(4310.13-4000=310.13\) dollars.`],
      S`FV ≈ 4310.13 dollars`,
      TL({ n: 4, unit: "années", flows: [...payments(4, "1000").map((f) => ({ ...f, up: false })), { at: 4, label: "4310.13" }] })],

    ["Épargne mensuelle", S`Mia épargne \(150\) dollars à la fin de chaque mois pendant \(10\) ans dans un compte à \(4.2\%\) composé mensuellement. Trouve la valeur future.`,
      [S`<b>Par période.</b> \(i=0.0035\); \(n=120\).`,
        S`<b>Formule.</b> \(FV=150\cdot\frac{1.0035^{120}-1}{0.0035}\).`,
        S`<b>Évaluer.</b> \(FV\approx22321.97\) dollars.`,
        S`<b>Vraisemblance.</b> Plus que les \(18\,000\) déposés ✓`],
      S`FV ≈ 22 321.97 dollars`,
      TL({ n: 120, unit: "mois", flows: [...payments(120, "150").map((f) => ({ ...f, up: false })), { at: 120, label: "22 321.97" }] })],

    ["L'intérêt gagné", S`Pour le plan de Mia, quel est le total des dépôts et combien d'intérêt a été gagné?`,
      [S`<b>Dépôts.</b> \(120\times150=18000\) dollars.`,
        S`<b>Intérêt.</b> \(22321.97-18000=4321.97\) dollars.`,
        S`<b>Part.</b> Environ \(19\%\) du montant final est de l'intérêt.`,
        S`<b>Graphique.</b> La courbe du solde se redresse au-dessus de la droite des dépôts ✓`],
      S`dépôts 18 000 dollars; intérêt ≈ 4321.97 dollars`,
      FG([{ f: (t) => fv(150, 0.0035, 12 * t), color: "violet" }, { f: (t) => 1800 * t, color: "green" }], { view: { xmin: 0, xmax: 10.5, ymin: 0, ymax: 24000 }, step: { x: 1, y: 2000 }, points: [P(10, 22321.97, "(10, 22 321.97)"), P(10, 18000, "dépôts 18 000", "green")] })],

    ["Versement pour un objectif", S`Combien faut-il déposer à la fin de chaque mois à \(4.8\%\) composé mensuellement pour avoir \(20\,000\) dollars dans \(5\) ans?`,
      [S`<b>Réécrire.</b> \(R=\frac{FV\cdot i}{(1+i)^n-1}\).`,
        S`<b>Valeurs.</b> \(i=0.004\), \(n=60\).`,
        S`<b>Évaluer.</b> \(R=\frac{20000(0.004)}{1.004^{60}-1}\approx295.59\) dollars par mois.`,
        S`<b>Vérification.</b> \(295.59\cdot\frac{1.004^{60}-1}{0.004}\approx20000\) ✓`],
      S`R ≈ 295.59 dollars par mois`,
      TL({ n: 60, unit: "mois", flows: [...payments(60, "R").map((f) => ({ ...f, up: false })), { at: 60, label: "20 000" }] })],

    ["Commencer tôt", S`Compare \(100\) dollars par mois pendant \(40\) ans avec \(200\) dollars par mois pendant \(20\) ans, les deux à \(6\%\) composé mensuellement.`,
      [S`<b>Même total des dépôts.</b> \(480\times100=240\times200=48000\) dollars.`,
        S`<b>40 ans.</b> \(100\cdot\frac{1.005^{480}-1}{0.005}\approx199149.07\).`,
        S`<b>20 ans.</b> \(200\cdot\frac{1.005^{240}-1}{0.005}\approx92408.18\).`,
        S`<b>Leçon.</b> Le même argent déposé, mais plus du double à la fin : c'est le temps qui fait le travail.`],
      S`≈ 199 149.07 contre ≈ 92 408.18 dollars`,
      FG([{ f: (t) => fv(100, 0.005, 12 * t), color: "violet" }, { f: (t) => (t > 20 ? fv(200, 0.005, 12 * (t - 20)) : 0), color: "green" }], { view: { xmin: 0, xmax: 42, ymin: 0, ymax: 210000 }, step: { x: 5, y: 20000 }, points: [P(40, 199149.07, "100/mois, 40 ans"), P(40, 92408.18, "200/mois, 20 ans", "green")] })],
  ]),

  practice([
    q("fv1", S`Trouve la valeur future de \(500\) dollars déposés à la fin de chaque année pendant \(3\) ans à \(4\%\) composé annuellement.`, num(1560.80, 0.011), "500(1.04³ − 1)/0.04.", [S`\(1560.80\).`], S`\(1560.80\)`),
    q("n", S`Versements mensuels pendant \(5\) ans : combien de versements?`, num(60), "12 × 5.", [S`\(60\).`], S`\(60\)`),
    q("dép.", S`Quel est le total déposé avec \(200\) dollars par mois pendant \(2\) ans?`, num(4800), "24 × 200.", [S`\(4800\).`], S`\(4800\)`),
    q("fv2", S`Trouve la valeur future de \(100\) dollars à la fin de chaque trimestre pendant \(2\) ans à \(8\%\) composé trimestriellement.`, num(858.30, 0.011), "i = 0.02, n = 8.", [S`\(\approx858.30\).`], S`\(858.30\)`),
    q("lequel", S`Dans une annuité de fin de période, les versements sont faits …`, choice(["à la fin de chaque période", "au début de chaque période", "une seule fois", "à des moments aléatoires"], 0), "Définition.", [S`À la fin.`], S`à la fin de chaque période`),
  ]),

  ...hard([
    ["Épargne mensuelle pour une voiture", S`Raj veut \(20\,000\) dollars dans \(5\) ans. En épargnant \(250\) dollars par mois à \(3.6\%\) composé mensuellement, Raj atteindra-t-il l'objectif?`,
      [S`<b>Par période.</b> \(i=0.003\), \(n=60\).`,
        S`<b>FV.</b> \(250\cdot\frac{1.003^{60}-1}{0.003}\approx16407.90\).`,
        S`<b>Décision.</b> Non — il manque environ \(3592\) dollars; il faut environ \(305\) dollars par mois.`],
      S`Non : ≈ 16 407.90 dollars`,
      FG([{ f: (t) => fv(250, 0.003, 12 * t), color: "violet" }], { view: { xmin: 0, xmax: 6, ymin: 0, ymax: 22000 }, step: { x: 1, y: 2000 }, lines: [{ m: 0, b: 20000, color: "green", dash: true, label: "objectif" }], points: [P(5, 16407.9, "(5, 16 407.90)")] })],
    ["Épargner tôt ou épargner tard", S`Ana dépose \(2000\) dollars à la fin de chaque année de \(25\) à \(35\) ans (\(10\) dépôts), puis arrête. Ben dépose \(2000\) par an de \(35\) à \(65\) ans (\(30\) dépôts). Les deux obtiennent \(7\%\) composé annuellement. Qui a le plus d'argent à \(65\) ans?`,
      [S`<b>Ana à 35 ans.</b> \(2000\cdot\frac{1.07^{10}-1}{0.07}\approx27632.90\).`,
        S`<b>Ana à 65 ans.</b> Laissé pendant \(30\) ans : \(27632.90(1.07)^{30}\approx210348.65\).`,
        S`<b>Ben à 65 ans.</b> \(2000\cdot\frac{1.07^{30}-1}{0.07}\approx188921.57\).`,
        S`<b>Conclusion.</b> Ana a déposé \(20\,000\), Ben \(60\,000\) — pourtant, Ana a plus d'argent.`],
      S`Ana ≈ 210 348.65 contre Ben ≈ 188 921.57 dollars`],
  ], [
    q("hard", S`Trouve la valeur future de \(75\) dollars à la fin de chaque mois pendant \(3\) ans à \(3\%\) composé mensuellement.`, num(2821.54, 0.011), "i = 0.0025, n = 36.", [S`\(\approx2821.54\).`], S`\(2821.54\)`),
    q("hard", S`Trouve la valeur future de \(1200\) dollars à la fin de chaque trimestre pendant \(5\) ans à \(6\%\) composé trimestriellement.`, num(27748.40, 0.011), "i = 0.015, n = 20.", [S`\(\approx27748.40\).`], S`\(27748.40\)`),
    q("hard", S`\(300\) dollars par mois pendant \(10\) ans à \(4\%\) composé mensuellement. Combien d'intérêt gagne-t-on?`, num(8174.94, 0.011), "FV − 36 000.", [S`\(\approx8174.94\).`], S`\(8174.94\)`),
    q("hard", S`Quel dépôt trimestriel à \(4\%\) composé trimestriellement atteint \(50\,000\) dollars en \(10\) ans?`, num(1022.78, 0.011), "R = FV·i/((1+i)ⁿ − 1).", [S`\(\approx1022.78\).`], S`\(1022.78\)`),
    q("hard", S`Combien de dépôts de fin d'année de \(1000\) dollars à \(5\%\) composé annuellement faut-il pour atteindre \(10\,000\) dollars pour la première fois?`, num(9), "FV(8) ≈ 9549.11; FV(9) ≈ 11 026.56.", [S`\(9\).`], S`\(9\)`),
  ]),

  wrapUp({
    qas: [
      ["Qu'est-ce qu'une annuité simple de fin de période?", "Des versements égaux à la fin de chaque période, avec une capitalisation qui correspond à la période de versement."],
      ["Quelle est la formule de la valeur future?", "FV = R[(1 + i)ⁿ − 1]/i."],
      ["Comment trouver l'intérêt gagné?", "FV − nR."],
      ["Comment trouver le versement pour un objectif?", "R = FV·i ÷ [(1 + i)ⁿ − 1]."],
      ["Pourquoi commencer à épargner tôt?", "Les premiers versements sont capitalisés plus longtemps; le temps les multiplie."],
    ],
    summary: [
      "Annuité : versements égaux, intervalles égaux.",
      "FV = R[(1 + i)ⁿ − 1]/i.",
      "Intérêt = FV − nR.",
      "R = FV·i/[(1 + i)ⁿ − 1].",
    ],
    next: "la leçon 8.6 trouve la valeur actuelle d'une annuité : le prêt que tu peux te permettre.",
  }),
];
