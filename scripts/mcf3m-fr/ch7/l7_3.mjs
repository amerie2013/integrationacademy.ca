// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/l7_3.mjs — modifier i18n/, pas ce fichier.
// MCF3M 7.3 — Rational Exponents: b^(1/n) as the nth root, b^(m/n) = (ⁿ√b)^m, negative rational exponents,
// simplifying with the exponent laws, an application to squares and cubes.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard } from "../lib.mjs";
import { strip, EG, P } from "./efig.mjs";
const S = String.raw;

export const TITLE = "7.3 Les exposants rationnels";
const sq = EG([{ f: (x) => Math.sqrt(x), a: 0, color: "violet" }, { f: (x) => Math.cbrt(x), color: "green" }], { view: { xmin: -1, xmax: 30, ymin: -0.5, ymax: 6 }, step: { x: 3, y: 1 }, points: [P(9, 3, "(9, 3)"), P(27, 3, "(27, 3)", "green")], cap: "violet : y = x^(1/2) · vert : y = x^(1/3)" });

export const blocks = () => [
  intro({
    icon: "√",
    title: "Les exposants rationnels",
    overview: S`Que pourrait signifier \(9^{\frac12}\)? Si la loi du produit est encore valable, \(9^{\frac12}\times9^{\frac12}=9^{1}=9\), donc \(9^{\frac12}\) est le nombre qui, multiplié par lui-même, donne \(9\) : la racine carrée, \(3\). De la même façon, \(b^{\frac1n}\) est la racine \(n\)-ième de \(b\), et \(b^{\frac mn}\) est cette racine élevée à la puissance \(m\). Les exposants fractionnaires relient les puissances et les racines, et toutes les lois des exposants fonctionnent aussi avec des fractions.`,
    goals: [
      "expliquer pourquoi b^(1/2) = √b et b^(1/n) = ⁿ√b;",
      "évaluer b^(m/n) comme (ⁿ√b)^m;",
      "évaluer des puissances à exposants rationnels négatifs;",
      "simplifier des expressions à exposants rationnels à l'aide des lois des exposants;",
      "utiliser des exposants rationnels dans des problèmes de mesure.",
    ],
    curriculum: "B1.3 (approfondissement : utiliser les lois des exposants pour simplifier et évaluer des expressions à exposants rationnels)",
    prior: [
      [S`Évalue \(\sqrt{49}\) et \(\sqrt[3]{64}\).`, S`\(7\); \(4\).`],
      [S`Simplifie \(x^{a}\cdot x^{b}\).`, S`\(x^{a+b}\).`],
      [S`Évalue \(5^{-2}\).`, S`\(\frac1{25}\).`],
    ],
    words: [
      ["racine n-ième", "un nombre dont la puissance n-ième est b", "∛27 = 3"],
      ["b^(1/n)", "la racine n-ième de b", "27^(1/3) = 3"],
      ["b^(m/n)", "(ⁿ√b)^m : la racine d'abord, puis la puissance", "8^(2/3) = 4"],
      ["Exposant rationnel", "un exposant qui est une fraction", "3/4"],
      ["Radical", "un symbole de racine √, ∛, ⁿ√", "√5 = 5^(1/2)"],
    ],
  }),

  section("📌 Des fractions comme exposants", S`
  ${table(["Puissance", "Signification", "Valeur"], [
    ["\\(9^{\\frac12}\\)", "\\(\\sqrt9\\)", "3"],
    ["\\(27^{\\frac13}\\)", "\\(\\sqrt[3]{27}\\)", "3"],
    ["\\(16^{\\frac34}\\)", "\\((\\sqrt[4]{16})^3\\)", "8"],
    ["\\(25^{-\\frac12}\\)", "\\(\\frac1{\\sqrt{25}}\\)", "\\(\\frac15\\)"],
  ])}
  ${sq}
  ${keyIdea(S`\(b^{\frac mn}=\left(\sqrt[n]{b}\right)^m\) : le <b>dénominateur</b> est la racine, le <b>numérateur</b> est la puissance. Prends la racine d'abord pour garder de petits nombres. Un exposant négatif signifie toujours inverse.`)}`),

  widget("rationalPower", { init: [16, 3, 4] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "9^(1/2) est 3, et non 4.5 : c'est une racine, pas une moitié.",
    "Dans b^(m/n), n est la racine et m, la puissance — et non l'inverse.",
    "La racine d'abord : 16^(3/4) = 2³ = 8 est plus facile que ⁴√4096.",
    "25^(−1/2) = 1/5, et non −5.",
    "La racine paire d'un nombre négatif n'est pas un nombre réel : (−16)^(1/2) n'est pas défini.",
  ])}`),

  examples([
    ["Fractions unitaires", S`Sers-toi de la loi du produit pour expliquer pourquoi \(9^{\frac12}=3\), puis évalue \(27^{\frac13}\) et \(625^{\frac14}\).`,
      [S`<b>Loi du produit.</b> \(9^{\frac12}\cdot9^{\frac12}=9^{\frac12+\frac12}=9^1=9\).`,
        S`<b>Donc</b> \(9^{\frac12}\) est un nombre dont le carré est \(9\) : \(\sqrt9=3\).`,
        S`<b>Racine cubique.</b> \(27^{\frac13}\cdot27^{\frac13}\cdot27^{\frac13}=27\), donc \(27^{\frac13}=\sqrt[3]{27}=3\).`,
        S`<b>Racine quatrième.</b> \(625^{\frac14}=5\), puisque \(5^4=625\).`],
      S`9^(1/2) = 3, 27^(1/3) = 3, 625^(1/4) = 5`,
      sq],

    ["Racine, puis puissance", S`Évalue \(16^{\frac34}\) et \(32^{\frac35}\).`,
      [S`<b>\(16^{\frac34}\).</b> Racine quatrième : \(\sqrt[4]{16}=2\); cube : \(2^3=8\).`,
        S`<b>\(32^{\frac35}\).</b> Racine cinquième : \(\sqrt[5]{32}=2\); cube : \(2^3=8\).`,
        S`<b>Même réponse?</b> Oui : \(16=2^4\) et \(32=2^5\), donc les deux valent \(2^3\).`,
        S`<b>Vérification.</b> \(8^4=4096=16^3\) ✓`],
      S`16^(3/4) = 8, 32^(3/5) = 8`,
      strip([{ label: "16 = 2⁴", items: ["2", "2", "2", "2"] }, { label: "⁴√16", items: ["2"], color: "green" }, { label: "(⁴√16)³", items: ["2", "2", "2"], color: "red" }], "la racine d'abord, puis la puissance")],

    ["Exposants rationnels négatifs", S`Évalue \(25^{-\frac32}\) et \(\left(\frac{27}{64}\right)^{-\frac23}\).`,
      [S`<b>L'inverse d'abord.</b> \(25^{-\frac32}=\frac1{25^{\frac32}}\).`,
        S`<b>Racine, puissance.</b> \(\sqrt{25}=5\), \(5^3=125\) : \(\frac1{125}=0.008\).`,
        S`<b>Base fractionnaire.</b> Renverse : \(\left(\frac{64}{27}\right)^{\frac23}\). Racines cubiques \(\frac43\); carré : \(\frac{16}9\).`,
        S`<b>Vérification.</b> \(\left(\frac{16}9\right)^{\frac32}=\frac{64}{27}\), l'inverse de \(\frac{27}{64}\) ✓`],
      S`1/125; 16/9`,
      strip([{ label: "(27/64)^(−2/3)", items: ["27/64"], color: "gray" }, { label: "renverser", items: ["64/27"] }, { label: "racine cubique", items: ["4/3"], color: "green" }, { label: "carré", items: ["16/9"], color: "red" }])],

    ["Les lois avec des fractions", S`Évalue \(2^{\frac12}\times2^{\frac52}\) et \(\left(81^{\frac18}\right)^{2}\).`,
      [S`<b>Produit.</b> \(2^{\frac12+\frac52}=2^{3}=8\).`,
        S`<b>Puissance d'une puissance.</b> \(81^{\frac18\times2}=81^{\frac14}\).`,
        S`<b>Évaluer.</b> \(\sqrt[4]{81}=3\).`,
        S`<b>Remarque.</b> Ni \(2^{\frac12}\) ni \(81^{\frac18}\) n'est un nombre entier, mais les résultats le sont.`],
      S`8; 3`,
      EG([(x) => 2 ** x], { view: { xmin: -1, xmax: 3.5, ymin: -0.5, ymax: 10 }, step: { x: 0.5, y: 1 }, points: [P(0.5, 1.41, "(½, 1.41)"), P(2.5, 5.66, "(2.5, 5.66)"), P(3, 8, "(3, 8)", "red")] })],

    ["Cubes et carrés", S`Un cube a un volume de \(125\) cm³. Utilise des exposants rationnels pour trouver la longueur de son arête et son aire totale.`,
      [S`<b>Arête.</b> \(V=s^3\Rightarrow s=V^{\frac13}=125^{\frac13}=5\) cm.`,
        S`<b>Une face.</b> \(s^2=\left(V^{\frac13}\right)^2=V^{\frac23}=25\) cm².`,
        S`<b>Aire totale.</b> \(6V^{\frac23}=6\times25=150\) cm².`,
        S`<b>Vérification.</b> \(5^3=125\) ✓`],
      S`arête 5 cm; aire totale 150 cm²`,
      EG([{ f: (x) => Math.cbrt(x), a: 0, color: "violet" }], { view: { xmin: -5, xmax: 140, ymin: -0.5, ymax: 6.5 }, step: { x: 20, y: 1 }, points: [P(125, 5, "(125, 5)")], xlabel: "V", ylabel: "s" })],
  ]),

  practice([
    q("rac. carrée", S`Évalue \(49^{\frac12}\).`, num(7), "Racine carrée.", [S`\(7\).`], S`\(7\)`),
    q("rac. cubique", S`Évalue \(64^{\frac13}\).`, num(4), "Racine cubique.", [S`\(4\).`], S`\(4\)`),
    q("mn", S`Évalue \(81^{\frac34}\).`, num(27), "⁴√81 = 3, puis cube.", [S`\(3^3=27\).`], S`\(27\)`),
    q("négatif", S`Évalue \(8^{-\frac23}\) sous forme décimale.`, num(0.25, 0.0001), "1/(∛8)².", [S`\(\frac14=0.25\).`], S`\(0.25\)`),
    q("lequel", S`Lequel est égal à \(5^{\frac12}\)?`, choice(["√5", "2.5", "5/2", "1/√5"], 0), "Exposant ½ = racine carrée.", [S`\(\sqrt5\).`], S`√5`),
  ]),

  ...hard([
    ["Une base négative", S`Évalue \((-8)^{\frac23}\), et explique pourquoi \((-16)^{\frac12}\) n'est pas un nombre réel.`,
      [S`<b>La racine cubique d'abord.</b> \(\sqrt[3]{-8}=-2\) (les racines impaires de nombres négatifs existent).`,
        S`<b>Carré.</b> \((-2)^2=4\).`,
        S`<b>Racine paire.</b> Aucun nombre réel n'a pour carré \(-16\), donc \((-16)^{\frac12}\) n'est pas défini dans les nombres réels.`],
      S`4; non réel`,
      EG([{ f: (x) => Math.cbrt(x), color: "violet" }], { view: { xmin: -10, xmax: 10, ymin: -3, ymax: 3 }, step: { x: 2, y: 1 }, points: [P(-8, -2, "(−8, −2)")] })],
    ["Algèbre", S`Simplifie \(\frac{\left(x^{\frac12}y^{-\frac13}\right)^6}{x^2y^{-1}}\).`,
      [S`<b>Puissance d'une puissance.</b> \(x^{3}y^{-2}\).`,
        S`<b>Diviser.</b> \(x^{3-2}y^{-2-(-1)}=xy^{-1}\).`,
        S`<b>Exposants positifs.</b> \(\frac xy\).`],
      S`x/y`],
  ], [
    q("hard", S`Évalue \(0.25^{-\frac12}\).`, num(2), "0.25 = 1/4.", [S`\((4)^{\frac12}=2\).`], S`\(2\)`),
    q("hard", S`Évalue \(1000^{\frac23}\).`, num(100), "∛1000 = 10.", [S`\(10^2=100\).`], S`\(100\)`),
    q("hard", S`Évalue \(\left(16^{\frac14}\right)^{-3}\) sous forme décimale.`, num(0.125, 0.0001), "2⁻³.", [S`\(0.125\).`], S`\(0.125\)`),
    q("hard", S`Évalue \(9^{1.5}\).`, num(27), "1.5 = 3/2.", [S`\(3^3=27\).`], S`\(27\)`),
    q("hard", S`Si \(4^x=32\), trouve \(x\).`, num(2.5, 0.001), "2^(2x) = 2⁵.", [S`\(x=2.5\).`], S`\(2.5\)`),
  ]),

  wrapUp({
    qas: [
      ["Que signifie b^(1/n)?", "La racine n-ième de b, parce que (b^(1/n))ⁿ = b."],
      ["Comment évaluer b^(m/n)?", "Prends la racine n-ième, puis élève à la puissance m."],
      ["Et un exposant rationnel négatif?", "Prends d'abord l'inverse, puis la racine et la puissance."],
      ["Les lois des exposants s'appliquent-elles encore?", "Oui : additionne, soustrais ou multiplie les exposants fractionnaires."],
      ["Quand b^(1/n) n'est-il pas réel?", "Quand b < 0 et que n est pair."],
    ],
    summary: [
      "b^(1/n) = ⁿ√b.",
      "b^(m/n) = (ⁿ√b)^m.",
      "b^(−m/n) = 1/b^(m/n).",
      "Les mêmes lois des exposants.",
    ],
    next: "la leçon 7.4 trace la fonction exponentielle y = bˣ.",
  }),
];
