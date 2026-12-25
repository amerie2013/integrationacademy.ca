// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/l4_1.mjs — modifier i18n/, pas ce fichier.
// MCF3M 4.1 — Vertex Form and Standard Form: expanding vertex form, verifying equivalence, finding the vertex of
// standard form by partial factoring (symmetric points), comparing the three forms.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, expr, hard, plane } from "../lib.mjs";
const S = String.raw;

export const TITLE = "4.1 Forme canonique et forme générale";

export const blocks = () => [
  intro({
    icon: "🔄",
    title: "Forme canonique et forme générale",
    overview: S`La même parabole peut s'écrire sous <b>forme canonique</b> \(y=a(x-h)^2+k\) et sous <b>forme générale</b> \(y=ax^2+bx+c\). Passer de la forme canonique à la forme générale, c'est simplement développer. Dans l'autre sens, il faut le sommet; une méthode rapide est la <b>factorisation partielle</b> — écris \(y=x(ax+b)+c\); les deux points où \(x(ax+b)=0\) ont la même valeur de \(y\), soit \(c\), donc l'axe de symétrie est à mi-chemin entre eux. Cette leçon passe d'une forme à l'autre et vérifie qu'elles décrivent vraiment le même graphique.`,
    goals: [
      "développer la forme canonique \\(a(x-h)^2+k\\) en forme générale;",
      "vérifier que deux formes sont équivalentes par substitution et à l'aide du graphique;",
      "trouver le sommet de \\(y=ax^2+bx+c\\) par factorisation partielle;",
      "utiliser le sommet pour passer de la forme générale à la forme canonique;",
      "choisir la forme qui répond le plus directement à une question.",
    ],
    curriculum: "A2.7 (exprimer l'équation d'une fonction du second degré sous forme générale à partir de la forme canonique, et vérifier que les formes sont équivalentes), A2.10 (renseignements tirés des formes générale, canonique et factorisée)",
    prior: [
      [S`Développe \((x-4)^2\).`, S`\(x^2-8x+16\).`],
      [S`Sommet de \(y=2(x+1)^2-5\)?`, S`\((-1,\,-5)\).`],
      [S`Résous \(x(x-6)=0\).`, S`\(x=0\) ou \(x=6\).`],
    ],
    words: [
      ["Forme canonique", "\\(y=a(x-h)^2+k\\)", "sommet \\((h,k)\\)"],
      ["Forme générale", "\\(y=ax^2+bx+c\\)", "ordonnée à l'origine c"],
      ["Factorisation partielle", "\\(y=x(ax+b)+c\\)", "\\(y=x(2x-8)+5\\)"],
      ["Équivalentes", "égales pour chaque x; même graphique", "\\((x-1)^2=x^2-2x+1\\)"],
      ["Axe de symétrie", "\\(x=h\\)", "à mi-chemin entre deux points de même hauteur"],
    ],
  }),

  section("📌 Développer la forme canonique", S`
  <p>Pour écrire \(y=3(x-2)^2-7\) sous forme générale : développe le carré, multiplie par \(a\), puis additionne \(k\).</p>
  <p style="text-align:center;">\(3(x-2)^2-7=3(x^2-4x+4)-7=3x^2-12x+12-7=3x^2-12x+5\)</p>
  ${keyIdea(S`<b>Factorisation partielle.</b> Dans \(y=ax^2+bx+c\), mets \(x\) en évidence dans les deux premiers termes : \(y=x(ax+b)+c\). Lorsque \(x=0\) ou \(x=-\frac ba\), la partie factorisée vaut \(0\) et \(y=c\). Ces deux points sont symétriques, donc l'axe est \(x=-\frac{b}{2a}\) et le sommet est \(\left(-\frac b{2a},\ y\!\left(-\frac b{2a}\right)\right)\).`)}
  ${plane({ view: { xmin: -1, xmax: 5, ymin: -8, ymax: 7 }, curves: [{ f: (x) => 3 * x * x - 12 * x + 5, color: "violet" }], lines: [{ m: 0, b: 5, color: "green", dash: true }], points: [{ x: 0, y: 5, label: "(0, 5)", color: "amber" }, { x: 4, y: 5, label: "(4, 5)", color: "amber" }, { x: 2, y: -7, label: "sommet (2, −7)", color: "blue" }], step: { x: 1, y: 1 } }, "y = 3x² − 12x + 5 = x(3x − 12) + 5 : hauteurs égales en x = 0 et x = 4, donc l'axe est x = 2.")}
  ${table(["Forme", "Montre directement"], [
    ["Canonique \\(a(x-h)^2+k\\)", "sommet, axe, valeur max. ou min., sens de l'ouverture"],
    ["Générale \\(ax^2+bx+c\\)", "ordonnée à l'origine, sens de l'ouverture"],
    ["Factorisée \\(a(x-r)(x-s)\\)", "zéros, sens de l'ouverture"],
  ])}`),

  widget("formConverter", { init: [3, 2, -7] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Élève la parenthèse au carré AVANT de multiplier par a : 2(x − 3)² ≠ (2x − 6)².",
    "(x − 5)² = x² − 10x + 25, et non x² + 25.",
    "Additionne k à la fin, après avoir multiplié le carré développé par a.",
    "Dans la factorisation partielle, le deuxième point est x = −b/a, pas b/a.",
    "Vérifie l'équivalence avec une valeur de x différente de 0 (les deux formes pourraient n'avoir en commun que l'ordonnée à l'origine).",
  ])}`),

  examples([
    ["De la forme canonique à la forme générale", S`Écris \(y=-2(x+3)^2+8\) sous forme générale et vérifie avec \(x=1\).`,
      [S`<b>Développer le carré.</b> \((x+3)^2=x^2+6x+9\).`,
        S`<b>Multiplier par \(a=-2\).</b> \(-2x^2-12x-18\).`,
        S`<b>Additionner \(k\).</b> \(y=-2x^2-12x-18+8=-2x^2-12x-10\).`,
        S`<b>Vérifier avec \(x=1\).</b> Forme canonique : \(-2(16)+8=-24\). Forme générale : \(-2-12-10=-24\) ✓`,
        S`<b>Vérifier avec le graphique.</b> Les deux ont pour sommet \((-3,\,8)\) et coupent l'axe des \(y\) en \(-10\) ✓`],
      S`\(y=-2x^2-12x-10\)`,
      plane({ view: { xmin: -7, xmax: 2, ymin: -26, ymax: 10 }, curves: [{ f: (x) => -2 * (x + 3) ** 2 + 8, color: "violet" }], points: [{ x: -3, y: 8, label: "(−3, 8)", color: "amber" }, { x: 0, y: -10, label: "(0, −10)", color: "blue" }, { x: 1, y: -24, label: "(1, −24)", color: "gray" }], step: { x: 1, y: 4 } })],

    ["Un a fractionnaire", S`Écris \(y=\tfrac12(x-4)^2-3\) sous forme générale.`,
      [S`<b>Développer.</b> \((x-4)^2=x^2-8x+16\).`,
        S`<b>Multiplier par \(\tfrac12\).</b> \(\tfrac12x^2-4x+8\).`,
        S`<b>Additionner \(-3\).</b> \(y=\tfrac12x^2-4x+5\).`,
        S`<b>Vérifier en \(x=2\).</b> \(\tfrac12(4)-3=-1\) et \(2-8+5=-1\) ✓`],
      S`\(y=\tfrac12x^2-4x+5\)`,
      plane({ view: { xmin: -1, xmax: 9, ymin: -4, ymax: 8 }, curves: [{ f: (x) => 0.5 * (x - 4) ** 2 - 3, color: "violet" }], points: [{ x: 4, y: -3, label: "(4, −3)", color: "amber" }, { x: 0, y: 5, label: "(0, 5)", color: "blue" }, { x: 2, y: -1, label: "(2, −1)", color: "gray" }], step: { x: 1, y: 1 } })],

    ["Sommet par factorisation partielle", S`Trouve le sommet de \(y=2x^2-12x+11\) par factorisation partielle, puis écris la forme canonique.`,
      [S`<b>Factoriser partiellement.</b> \(y=2x(x-6)+11\).`,
        S`<b>Hauteurs égales.</b> Lorsque \(x=0\) ou \(x=6\), \(2x(x-6)=0\) et \(y=11\). Donc \((0,\,11)\) et \((6,\,11)\) sont des points symétriques.`,
        S`<b>Axe et sommet.</b> \(x=3\); \(y=2(9)-36+11=-7\). Sommet \((3,\,-7)\).`,
        S`<b>Forme canonique.</b> \(a=2\) : \(y=2(x-3)^2-7\).`,
        S`<b>Vérifier en développant.</b> \(2(x^2-6x+9)-7=2x^2-12x+11\) ✓`],
      S`sommet (3, −7); \(y=2(x-3)^2-7\)`,
      plane({ view: { xmin: -1, xmax: 7, ymin: -8, ymax: 14 }, curves: [{ f: (x) => 2 * x * x - 12 * x + 11, color: "violet" }], lines: [{ m: 0, b: 11, color: "green", dash: true }], points: [{ x: 0, y: 11, label: "(0, 11)", color: "amber" }, { x: 6, y: 11, label: "(6, 11)", color: "amber" }, { x: 3, y: -7, label: "(3, −7)", color: "blue" }], step: { x: 1, y: 2 } })],

    ["Lorsque la parabole n'a pas de zéros", S`Trouve le sommet de \(y=-x^2+4x-7\) et explique pourquoi la factorisation ne permet pas de le trouver.`,
      [S`<b>La factorisation échoue.</b> \(-(x^2-4x+7)\) : aucun couple d'entiers n'a pour produit \(7\) et pour somme \(-4\). En fait, le graphique ne coupe jamais l'axe des \(x\).`,
        S`<b>Factoriser partiellement.</b> \(y=-x(x-4)-7\) : hauteurs égales \(-7\) en \(x=0\) et \(x=4\).`,
        S`<b>Sommet.</b> Axe \(x=2\) : \(y=-4+8-7=-3\). Sommet \((2,\,-3)\), un maximum.`,
        S`<b>Forme canonique.</b> \(y=-(x-2)^2-3\). Puisque le maximum est \(-3<0\), il n'y a aucun zéro ✓`],
      S`sommet (2, −3); \(y=-(x-2)^2-3\)`,
      plane({ view: { xmin: -1, xmax: 5, ymin: -9, ymax: 1 }, curves: [{ f: (x) => -x * x + 4 * x - 7, color: "violet" }], lines: [{ m: 0, b: -7, color: "green", dash: true }], points: [{ x: 0, y: -7, label: "(0, −7)", color: "amber" }, { x: 4, y: -7, label: "(4, −7)", color: "amber" }, { x: 2, y: -3, label: "(2, −3)", color: "blue" }], step: { x: 1, y: 1 } })],

    ["Quelle forme pour quelle question?", S`La hauteur d'une balle est \(h(t)=-5(t-2)^2+21\). (a) Quelle est sa hauteur maximale? (b) Quelle est sa hauteur au départ? (c) Écris la forme générale.`,
      [S`<b>(a) La forme canonique montre le maximum.</b> \(21\) m à \(t=2\) s.`,
        S`<b>(b) Le départ est à \(t=0\).</b> \(-5(4)+21=1\) m.`,
        S`<b>(c) Développer.</b> \(-5(t^2-4t+4)+21=-5t^2+20t+1\).`,
        S`<b>Vérification.</b> La forme générale montre directement la hauteur de départ : \(c=1\) ✓`],
      S`(a) 21 m; (b) 1 m; (c) \(h=-5t^2+20t+1\)`,
      plane({ view: { xmin: -0.3, xmax: 4.5, ymin: -1, ymax: 24 }, curves: [{ f: (t) => -5 * (t - 2) ** 2 + 21, a: 0, b: 4.05, color: "violet" }], points: [{ x: 2, y: 21, label: "(2, 21)", color: "amber" }, { x: 0, y: 1, label: "(0, 1)", color: "blue" }], step: { x: 0.5, y: 3 }, xlabel: "t (s)", ylabel: "h (m)" })],
  ]),

  practice([
    q("développer", S`Écris \(y=(x-5)^2+3\) sous forme générale.`, expr("x^2-10*x+28"), "x² − 10x + 25 + 3.", [S`\(x^2-10x+28\).`], S`\(x^2-10x+28\)`),
    q("développer", S`Écris \(y=3(x+1)^2-4\) sous forme générale.`, expr("3*x^2+6*x-1"), "3(x² + 2x + 1) − 4.", [S`\(3x^2+6x-1\).`], S`\(3x^2+6x-1\)`),
    q("partielle", S`Pour \(y=x^2-8x+20\), entre la coordonnée \(x\) du sommet.`, num(4), "x(x − 8) + 20.", [S`Hauteurs égales en \(0\) et \(8\) : axe \(4\).`], S`\(4\)`),
    q("partielle", S`Pour \(y=-2x^2+8x+3\), entre la valeur maximale.`, num(11), "−2x(x − 4) + 3; axe 2.", [S`\(-8+16+3=11\).`], S`\(11\)`),
    q("forme", S`Quelle forme montre directement l'intersection avec l'axe des \(y\)?`, choice(["générale", "sommet", "factorisée", "aucun"], 0), "c.", [S`\(y=ax^2+bx+c\): \(c\).`], S`générale`),
  ]),

  ...hard([
    ["Deux paraboles, une équation", S`Montre que \(y=2(x-3)^2-5\) et \(y=2x^2-12x+13\) sont la même fonction, puis trouve les points où le graphique coupe \(y=13\).`,
      [S`<b>Développer.</b> \(2(x^2-6x+9)-5=2x^2-12x+13\) ✓ identiques.`,
        S`<b>Intersection avec \(y=13\).</b> \(2x^2-12x=0\Rightarrow2x(x-6)=0\Rightarrow x=0,\ 6\).`,
        S`<b>Points.</b> \((0,\,13)\) et \((6,\,13)\), symétriques par rapport à \(x=3\) ✓`],
      S`identiques; (0, 13) et (6, 13)`,
      plane({ view: { xmin: -1, xmax: 7, ymin: -6, ymax: 15 }, curves: [{ f: (x) => 2 * (x - 3) ** 2 - 5, color: "violet" }], lines: [{ m: 0, b: 13, color: "green", dash: true }], points: [{ x: 0, y: 13, label: "(0, 13)", color: "amber" }, { x: 6, y: 13, label: "(6, 13)", color: "amber" }], step: { x: 1, y: 2 } })],
    ["Trouver b à partir du sommet", S`Le sommet de \(y=x^2+bx+11\) est sur la droite \(x=-3\). Trouve \(b\) et le sommet.`,
      [S`<b>Factorisation partielle.</b> \(y=x(x+b)+11\) : hauteurs égales en \(0\) et \(-b\), donc l'axe est \(x=-\frac b2\).`,
        S`<b>Résoudre.</b> \(-\frac b2=-3\Rightarrow b=6\).`,
        S`<b>Sommet.</b> \(y(-3)=9-18+11=2\) : \((-3,\,2)\).`],
      S`b = 6; sommet (−3, 2)`],
  ], [
    q("hard", S`Écris \(y=-\tfrac13(x-6)^2+4\) sous forme générale.`, expr("-x^2/3+4*x-8"), "−⅓(x² − 12x + 36) + 4.", [S`\(-\tfrac13x^2+4x-12+4\).`], S`\(-\tfrac13x^2+4x-8\)`),
    q("hard", S`Entre la valeur minimale de \(y=3x^2+18x+20\).`, num(-7), "3x(x + 6) + 20; axe −3.", [S`\(27-54+20=-7\).`], S`\(-7\)`),
    q("hard", S`\(y=ax^2-12x+5\) a pour axe \(x=2\). Entre \(a\).`, num(3), "Axe = 12/(2a).", [S`\(\frac{12}{2a}=2\Rightarrow a=3\).`], S`\(3\)`),
    q("hard", S`\(y=a(x-h)^2+k\) se développe en \(2x^2+8x+1\). Entre \(k\).`, num(-7), "Sommet en x = −2.", [S`\(y(-2)=8-16+1=-7\).`], S`\(-7\)`),
    q("hard", S`Une balle : \(h=-5t^2+30t+2\). Entre sa hauteur maximale (m).`, num(47), "Axe t = 3.", [S`\(-45+90+2=47\).`], S`\(47\)`),
  ]),

  wrapUp({
    qas: [
      ["Comment passer de la forme canonique à la forme générale?", "Développe le carré, multiplie par a, puis additionne k."],
      ["Comment trouver le sommet à partir de la forme générale sans factoriser?", "Factorisation partielle : y = x(ax + b) + c donne deux points de hauteur c; l'axe est à mi-chemin."],
      ["Quel est l'axe de y = ax² + bx + c?", "x = −b/(2a)."],
      ["Comment vérifier que deux formes sont équivalentes?", "Développe l'une pour obtenir l'autre, ou substitue quelques valeurs de x."],
      ["Quelle forme montre la hauteur maximale d'une balle?", "Forme canonique."],
    ],
    summary: [
      "Canonique → générale : développer.",
      "Générale → canonique : trouver le sommet (factorisation partielle), garder a.",
      "Axe x = −b/(2a).",
      "Chaque forme montre des caractéristiques différentes.",
    ],
    next: "la leçon 4.2 passe de la forme générale à la forme canonique en complétant le carré.",
  }),
];
