// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/l1_4.mjs — modifier i18n/, pas ce fichier.
// MCF3M 1.4 — Comparing Linear and Quadratic Relations: first and second differences, rate of change,
// recognising the relation from tables, graphs and equations, second difference = 2a.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, plane, tv } from "../lib.mjs";
const S = String.raw;

export const TITLE = "1.4 Comparer les relations affines et du second degré";

/** a difference table as HTML: x row, y row, first and second differences */
const dt = (xs, f) => {
  const ys = xs.map(f), d1 = ys.slice(1).map((y, i) => y - ys[i]), d2 = d1.slice(1).map((d, i) => d - d1[i]);
  const c = (v) => `<td style="padding:3px 9px;border:1px solid #cbd5e1;text-align:center;">${String(Math.round(v * 1000) / 1000).replace("-", "−")}</td>`;
  const blank = `<td style="border:1px solid #e2e8f0;"></td>`;
  const th = (t) => `<th style="padding:3px 9px;border:1px solid #cbd5e1;background:#f1f5f9;">${t}</th>`;
  return `<table style="margin:8px auto;border-collapse:collapse;"><tr>${th("x")}${xs.map(c).join("")}</tr><tr>${th("y")}${ys.map(c).join("")}</tr><tr>${th("1re diff.")}${blank}${d1.map(c).join("")}</tr><tr>${th("2e diff.")}${blank}${blank}${d2.map(c).join("")}</tr></table>`;
};

export const blocks = () => [
  intro({
    icon: "📊",
    title: "Comparer les relations affines et du second degré",
    overview: S`Une table de valeurs cache la forme d'une relation dans ses <b>différences</b>. Si \(y\) change de la même quantité chaque fois que \(x\) augmente de \(1\), la relation est affine et son graphique est une droite. Si ces changements varient eux-mêmes d'une quantité constante, la relation est du second degré et son graphique est une parabole. Cette leçon utilise les premières et deuxièmes différences, les graphiques et les équations pour distinguer les deux, et relie la deuxième différence au coefficient \(a\).`,
    goals: [
      "calculer les premières et deuxièmes différences à partir d'une table où les valeurs de \\(x\\) sont également espacées;",
      "classer une relation comme affine, du second degré ou ni l'une ni l'autre à partir de ses différences;",
      "expliquer le taux de variation d'une relation affine et la façon dont il change pour une relation du second degré;",
      "reconnaître les relations affines et du second degré à partir de leurs graphiques et de leurs équations;",
      "utiliser le fait que la deuxième différence est égale à \\(2a\\) (pour des pas de 1) pour trouver \\(a\\).",
    ],
    curriculum: "A1.1 (poser et résoudre des problèmes portant sur des relations du second degré représentées par des tables de valeurs et des graphiques), A3.1 (recueillir des données que l'on peut modéliser par une fonction du second degré), B1.6 (distinguer les relations affines et du second degré à l'aide des différences finies — en préparation aux relations exponentielles)",
    prior: [
      [S`Quelle est la pente de \(y=3x-4\)?`, S`\(3\) : \(y\) augmente de \(3\) chaque fois que \(x\) augmente de \(1\).`],
      [S`Complète : \(1,\,4,\,9,\,16,\,\square\)`, S`\(25\) (les carrés).`],
      [S`Évalue \(2x^2-x\) en \(x=-1\).`, S`\(2(1)+1=3\).`],
    ],
    words: [
      ["Premières différences", "variations de y entre deux lignes consécutives de la table", "\\(4-1=3\\)"],
      ["Deuxièmes différences", "variations des premières différences", "\\(5-3=2\\)"],
      ["Taux de variation", "variation de y par unité de variation de x", "pente d'une droite"],
      ["Relation affine", "premières différences constantes; le graphique est une droite", "\\(y=mx+b\\)"],
      ["Relation du second degré", "deuxièmes différences constantes (non nulles); le graphique est une parabole", "\\(y=ax^2+bx+c\\)"],
    ],
  }),

  section("📌 Les différences révèlent la forme", S`
  <p>Assure-toi que les valeurs de \(x\) augmentent toujours du même pas (habituellement \(1\)). Soustrais chaque \(y\) du suivant pour obtenir les premières différences; recommence avec celles-ci pour obtenir les deuxièmes différences.</p>
  <div style="display:flex;flex-wrap:wrap;gap:18px;justify-content:center;">
  <div><p style="text-align:center;margin:0;"><b>Affine :</b> \(y=2x+1\)</p>${dt([0, 1, 2, 3, 4], (x) => 2 * x + 1)}</div>
  <div><p style="text-align:center;margin:0;"><b>Second degré :</b> \(y=x^2+1\)</p>${dt([0, 1, 2, 3, 4], (x) => x * x + 1)}</div>
  </div>
  ${keyIdea(S`Premières différences constantes \(\Rightarrow\) relation <b>affine</b> (la première différence est la pente lorsque le pas est 1). Deuxièmes différences constantes et non nulles \(\Rightarrow\) relation <b>du second degré</b>, et pour des pas de \(x\) égaux à \(1\), la deuxième différence est égale à \(2a\), où \(a\) est le coefficient de \(x^2\).`)}
  ${plane({ view: { xmin: -1, xmax: 5, ymin: -1, ymax: 18 }, lines: [{ m: 2, b: 1, color: "blue" }], curves: [{ f: (x) => x * x + 1, color: "violet" }], points: [{ x: 4, y: 9, label: "(4, 9) droite", color: "blue" }, { x: 4, y: 17, label: "(4, 17) parabole", color: "violet" }], step: { x: 1, y: 2 } }, "La droite monte de la même quantité à chaque pas; la parabole monte de plus en plus vite.")}`),

  widget("diffLab", { init: ["quad", 1, -2, 3] }),

  section("⚠️ Avant de te fier aux différences", S`
  ${watchOut([
    "Les valeurs de x doivent être également espacées; trie d'abord la table si elle n'est pas en ordre.",
    "Si le pas n'est pas 1, la deuxième différence est 2a × (pas)², et non 2a.",
    "Une relation dont la deuxième différence constante est 0 est affine, et non du second degré.",
    "Les données réelles ne sont jamais parfaites : des différences presque constantes suggèrent un modèle, pas une règle exacte.",
    "Aucune des deux rangées n'est constante? La relation n'est ni affine ni du second degré (elle peut être exponentielle — voir le chapitre 7).",
  ])}`),

  examples([
    ["Classer à partir d'une table", S`Décide si chaque relation est affine, du second degré ou ni l'une ni l'autre.` + `<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;">${tv([[0, 5], [1, 2], [2, -1], [3, -4], [4, -7]], "x", "A: y")}${tv([[0, 3], [1, 4], [2, 7], [3, 12], [4, 19]], "x", "B: y")}${tv([[0, 1], [1, 2], [2, 4], [3, 8], [4, 16]], "x", "C: y")}</div>`,
      [S`<b>Méthode.</b> Les valeurs de \(x\) augmentent de \(1\) dans chaque table, donc on peut utiliser directement les différences.`,
        S`<b>A.</b> Premières différences : \(2-5=-3\), \(-1-2=-3\), \(-4-(-1)=-3\), \(-7-(-4)=-3\). Toutes égales à \(-3\), donc A est <b>affine</b>, de pente \(-3\) : \(y=-3x+5\).`,
        S`<b>B.</b> Premières différences : \(1,\,3,\,5,\,7\) — non constantes. Deuxièmes différences : \(3-1=2\), \(5-3=2\), \(7-5=2\) — constantes, donc B est <b>du second degré</b>.`,
        S`<b>C.</b> Premières différences : \(1,\,2,\,4,\,8\). Deuxièmes différences : \(1,\,2,\,4\). Aucune rangée n'est constante, donc C n'est <b>ni l'une ni l'autre</b>. (Chaque \(y\) est le double du précédent — une régularité exponentielle.)`,
        S`<b>Vérifier avec les graphiques.</b> A donne une droite, B se courbe comme une parabole et C croît plus vite que les deux ✓`],
      S`A affine, B du second degré, C ni l'une ni l'autre`,
      plane({ view: { xmin: -0.5, xmax: 4.5, ymin: -8, ymax: 20 }, curves: [{ f: (x) => -3 * x + 5, color: "blue" }, { f: (x) => x * x + 3, color: "violet" }, { f: (x) => 2 ** x, color: "green" }], points: [{ x: 4, y: -7, label: "A", color: "blue" }, { x: 4, y: 19, label: "B", color: "violet" }, { x: 4, y: 16, label: "C", color: "green" }], step: { x: 1, y: 4 } })],

    ["Trouver a à partir de la deuxième différence", S`Une relation du second degré a la table ci-dessous. Trouve la valeur de \(a\) dans \(y=ax^2+bx+c\), puis trouve \(c\).` + tv([[0, 4], [1, 1], [2, -4], [3, -11], [4, -20]]),
      [S`<b>Règle.</b> Avec des pas de \(x\) égaux à \(1\), la deuxième différence est égale à \(2a\). La valeur en \(x=0\) est \(c\), car \(y(0)=a(0)+b(0)+c=c\).`,
        S`<b>Premières différences.</b> \(1-4=-3\), \(-4-1=-5\), \(-11-(-4)=-7\), \(-20-(-11)=-9\).`,
        S`<b>Deuxièmes différences.</b> \(-5-(-3)=-2\), \(-7-(-5)=-2\), \(-9-(-7)=-2\). Constantes, donc la relation est du second degré.`,
        S`<b>Trouver \(a\).</b> \(2a=-2\Rightarrow a=-1\). La valeur négative correspond à une parabole ouverte vers le bas.`,
        S`<b>Trouver \(c\) et \(b\).</b> \(c=4\). Avec \(x=1\) : \(-1+b+4=1\Rightarrow b=-2\). Donc \(y=-x^2-2x+4\).`,
        S`<b>Vérification.</b> \(x=3\) : \(-9-6+4=-11\) ✓. \(x=4\) : \(-16-8+4=-20\) ✓`],
      S`\(a=-1\), \(c=4\) (et \(b=-2\)) : \(y=-x^2-2x+4\)`,
      plane({ view: { xmin: -4, xmax: 5, ymin: -22, ymax: 8 }, curves: [{ f: (x) => -x * x - 2 * x + 4, color: "violet" }], points: [{ x: 0, y: 4, label: "(0, 4)", color: "amber" }, { x: 2, y: -4, label: "(2, −4)", color: "amber" }, { x: 4, y: -20, label: "(4, −20)", color: "amber" }], step: { x: 1, y: 4 } })],

    ["Taux de variation : droite et parabole", S`Compare la vitesse à laquelle \(f(x)=4x\) et \(g(x)=x^2\) croissent de \(x=0\) à \(x=6\). Quand \(g\) croît-elle plus vite que \(f\)?`,
      [S`<b>Taux de variation.</b> Sur un pas, le taux de variation est la première différence : la variation de \(y\) lorsque \(x\) augmente de \(1\).`,
        S`<b>Droite.</b> \(f\) varie de \(4\) à chaque pas : le taux est constant, \(4\) par unité.`,
        S`<b>Parabole.</b> \(g\) : \(0,\,1,\,4,\,9,\,16,\,25,\,36\), donc les premières différences sont \(1,\,3,\,5,\,7,\,9,\,11\). Le taux augmente toujours de \(2\) (la deuxième différence, \(2a=2\)).`,
        S`<b>Comparer.</b> \(g\) croît plus vite dès que sa première différence dépasse \(4\) : le pas de \(x=2\) à \(x=3\) donne \(5>4\). À partir de là, les pas de la parabole sont toujours plus grands.`,
        S`<b>Vérifier avec le graphique.</b> Les courbes se coupent où \(x^2=4x\), c'est-à-dire \(x(x-4)=0\), en \(x=0\) et \(x=4\). Après \(x=4\), la parabole est au-dessus de la droite et s'en éloigne ✓`],
      S`f croît au taux constant de 4 par unité; la croissance de g augmente de 2 à chaque pas et dépasse 4 à partir de x = 2 → 3; g dépasse f en x = 4.`,
      plane({ view: { xmin: -0.5, xmax: 6.5, ymin: -2, ymax: 38 }, lines: [{ m: 4, b: 0, color: "blue" }], curves: [{ f: (x) => x * x, color: "violet" }], points: [{ x: 4, y: 16, label: "(4, 16)", color: "amber" }], step: { x: 1, y: 4 } })],

    ["Reconnaître à partir de l'équation", S`Classe chaque relation sans table : (a) \(y=7-2x\); (b) \(y=(x-3)(x+1)\); (c) \(y=3x(2-x)+3x^2\).`,
      [S`<b>Règle.</b> Après avoir développé et réduit les termes semblables, la plus grande puissance de \(x\) détermine le type : la puissance \(1\) est affine, la puissance \(2\) (avec un coefficient non nul) est du second degré.`,
        S`<b>(a)</b> \(y=-2x+7\) : plus grande puissance \(1\), donc <b>affine</b> (pente \(-2\)).`,
        S`<b>(b)</b> Développe : \((x-3)(x+1)=x^2+x-3x-3=x^2-2x-3\). Plus grande puissance \(2\), donc <b>du second degré</b> avec \(a=1\).`,
        S`<b>(c)</b> Développe : \(3x(2-x)+3x^2=6x-3x^2+3x^2=6x\). Les termes en \(x^2\) s'annulent, donc elle est <b>affine</b>.`,
        S`<b>Vérifier (c) avec les différences.</b> \(x=0,1,2,3\) donnent \(0,\,6,\,12,\,18\) : première différence constante \(6\) ✓`],
      S`(a) affine; (b) du second degré; (c) affine (les termes en x² s'annulent)`,
      plane({ view: { xmin: -2, xmax: 5, ymin: -5, ymax: 12 }, lines: [{ m: -2, b: 7, color: "blue" }, { m: 6, b: 0, color: "green" }], curves: [{ f: (x) => x * x - 2 * x - 3, color: "violet" }], points: [{ x: 1, y: -4, label: "(1, −4)", color: "violet" }], step: { x: 1, y: 1 } })],

    ["Données d'une expérience", S`Une balle roule le long d'une rampe. On note la distance \(d\) (cm) après \(t\) secondes.` + tv([[0, 0], [1, 6], [2, 24], [3, 54], [4, 96]], "t (s)", "d (cm)") + S`Montre que la relation est du second degré, trouve une équation et prédis \(d\) en \(t=5\).`,
      [S`<b>Différences.</b> Premières : \(6,\,18,\,30,\,42\). Deuxièmes : \(12,\,12,\,12\). Constantes, donc la relation est <b>du second degré</b>.`,
        S`<b>Trouver \(a\).</b> \(2a=12\Rightarrow a=6\).`,
        S`<b>Autres coefficients.</b> En \(t=0\), \(d=0\), donc \(c=0\). En \(t=1\) : \(6+b=6\Rightarrow b=0\). Donc \(d=6t^2\).`,
        S`<b>Prédire.</b> \(d(5)=6(25)=150\) cm. Ou prolonge la table : prochaine première différence \(42+12=54\), et \(96+54=150\) ✓`,
        S`<b>Vérification.</b> \(d(3)=6(9)=54\) ✓. Les points sont sur la demi-parabole \(d=6t^2\), \(t\ge0\) ✓`],
      S`deuxièmes différences constantes (12) : \(d=6t^2\); \(d(5)=150\) cm`,
      plane({ view: { xmin: -0.5, xmax: 5.5, ymin: -5, ymax: 160 }, curves: [{ f: (t) => 6 * t * t, a: 0, color: "violet" }], points: [{ x: 1, y: 6, label: "", color: "blue" }, { x: 2, y: 24, label: "(2, 24)", color: "blue" }, { x: 3, y: 54, label: "(3, 54)", color: "blue" }, { x: 4, y: 96, label: "(4, 96)", color: "blue" }, { x: 5, y: 150, label: "(5, 150)", color: "amber" }], step: { x: 1, y: 20 }, xlabel: "t (s)", ylabel: "d (cm)" })],
  ]),

  practice([
    q("classer", S`Les valeurs de \(y\) pour \(x=0,1,2,3,4\) sont \(2,\,5,\,10,\,17,\,26\). Classe la relation.`, choice(["affine", "second degré", "ni l'une ni l'autre"], 1), "Calcule deux rangées de différences.", [S`Premières : \(3,5,7,9\). Deuxièmes : \(2,2,2\).`], S`second degré`),
    q("classer", S`Les valeurs de \(y\) pour \(x=0,1,2,3\) sont \(-4,\,-1,\,2,\,5\). Entre la première différence.`, num(3), "Soustrais les valeurs de y consécutives.", [S`\(-1-(-4)=3\), constante.`], S`\(3\)`),
    q("a", S`Une table du second degré (pas de 1) a une deuxième différence constante de \(-6\). Entre \(a\).`, num(-3), "Deuxième différence = 2a.", [S`\(2a=-6\Rightarrow a=-3\).`], S`\(-3\)`),
    q("prolonger", S`Pour \(x=0,1,2,3\), une fonction du second degré vaut \(y=1,\,3,\,9,\,19\). Entre \(y\) en \(x=4\).`, num(33), "Les premières différences 2, 6, 10 augmentent de 4.", [S`Prochaine première différence \(14\); \(19+14=33\).`], S`\(33\)`),
    q("équation", S`Quelle relation est du second degré?`, choice(["y = 2x(x + 1) − 2x²", "y = (x + 2)² − x", "y = 5 − 3x", "y = 4x − (x − 1)"], 1), "Développe et cherche un x² qui ne s'annule pas.", [S`\((x+2)^2-x=x^2+3x+4\).`], S`\(y=(x+2)^2-x\)`),
  ]),

  ...hard([
    ["Des pas de 2", S`Une fonction du second degré prend les valeurs \(y=3,\,11,\,35,\,75\) en \(x=0,\,2,\,4,\,6\). Trouve \(a\) dans \(y=ax^2+bx+c\) ainsi que l'équation complète.`,
      [S`<b>Différences.</b> Premières : \(8,\,24,\,40\). Deuxièmes : \(16,\,16\).`,
        S`<b>Taille du pas.</b> Avec des pas de \(x\) égaux à \(2\), la deuxième différence est \(2a(2)^2=8a\). Donc \(8a=16\Rightarrow a=2\).`,
        S`<b>Autres coefficients.</b> \(c=3\) (valeur en \(x=0\)). En \(x=2\) : \(8+2b+3=11\Rightarrow b=0\). Donc \(y=2x^2+3\).`,
        S`<b>Vérification :</b> \(x=6\) : \(72+3=75\) ✓. (Utiliser \(2a=16\) donnerait à tort \(a=8\).)`],
      S`a = 2; y = 2x² + 3`,
      plane({ view: { xmin: -1, xmax: 7, ymin: -5, ymax: 80 }, curves: [{ f: (x) => 2 * x * x + 3, color: "violet" }], points: [{ x: 2, y: 11, label: "(2, 11)", color: "amber" }, { x: 4, y: 35, label: "(4, 35)", color: "amber" }, { x: 6, y: 75, label: "(6, 75)", color: "amber" }], step: { x: 1, y: 10 } })],
    ["Des cubes peints", S`On construit un cube d'arête \(n\) avec \(n^3\) cubes unitaires et on le trempe dans la peinture. Le nombre de cubes unitaires ayant exactement une face peinte est \(F(n)=6(n-2)^2\) pour \(n\ge2\). Montre que \(F\) est du second degré à l'aide des différences pour \(n=2\) à \(6\), et trouve \(a\).`,
      [S`<b>Valeurs.</b> \(F(2)=0\), \(F(3)=6\), \(F(4)=24\), \(F(5)=54\), \(F(6)=96\).`,
        S`<b>Premières différences :</b> \(6,\,18,\,30,\,42\). <b>Deuxièmes :</b> \(12,\,12,\,12\) — constantes, donc du second degré.`,
        S`<b>\(a\) :</b> \(2a=12\Rightarrow a=6\), ce qui correspond à \(6(n-2)^2=6n^2-24n+24\).`,
        S`<b>Sens :</b> chaque face a un carré de \((n-2)\times(n-2)\) cubes ayant une seule face peinte, et il y a \(6\) faces.`],
      S`deuxièmes différences constantes (12), a = 6`],
  ], [
    q("hard", S`En \(x=0,3,6,9\), une fonction du second degré prend les valeurs \(y=1,\,10,\,37,\,82\). Entre \(a\).`, num(1), "Deuxième différence = 2a·(pas)² avec un pas de 3.", [S`Premières : \(9,27,45\); deuxièmes : \(18\). \(2a(9)=18\Rightarrow a=1\).`], S`\(1\)`),
    q("hard", S`Une fonction du second degré vérifie \(y(0)=5\), sa première différence de \(x=0\) à \(1\) est égale à \(-1\), et sa deuxième différence constante est \(4\). Entre \(y(3)\).`, num(14), "Construis les premières différences −1, 3, 7.", [S`\(5\to4\to7\to14\).`], S`\(14\)`),
    q("hard", S`Pour \(y=ax^2+bx+c\) avec des pas de \(x\) de 1, la première différence de \(x=0\) à \(x=1\) est \(a+b\). Si elle est égale à \(7\) et que la deuxième différence est \(6\), entre \(b\).`, num(4), "2a = 6.", [S`\(a=3\), donc \(b=7-3=4\).`], S`\(4\)`),
    q("hard", S`Une fonction du second degré vaut \(y=7,\,4,\,3,\,4\) en \(x=0,1,2,3\). Entre \(y\) en \(x=6\).`, num(19), "Trouve l'équation à partir des différences.", [S`Deuxième différence \(2\Rightarrow a=1\); \(c=7\); \(1+b+7=4\Rightarrow b=-4\).`, S`\(y(6)=36-24+7=19\).`], S`\(19\)`),
    q("hard", S`En \(x=0,\,0.5,\,1,\,1.5\), une fonction du second degré vaut \(y=0,\,1,\,4,\,9\). Entre \(a\).`, num(4), "Deuxième différence = 2a·h² avec h = 0.5.", [S`Premières : \(1,3,5\); deuxième \(2\). \(2a(0.25)=2\Rightarrow a=4\).`], S`\(4\)`),
  ]),

  wrapUp({
    qas: [
      ["Que m'indiquent des premières différences constantes?", "La relation est affine; avec des pas de 1, la différence est la pente."],
      ["Que m'indiquent des deuxièmes différences constantes?", "La relation est du second degré et, avec des pas de 1, la deuxième différence est 2a."],
      ["Et si aucune des deux rangées n'est constante?", "La relation n'est ni affine ni du second degré; elle peut être exponentielle (rapports constants)."],
      ["Pourquoi les valeurs de x doivent-elles être également espacées?", "Les différences comparent des pas égaux; des pas inégaux donnent des variations trompeuses."],
      ["En quoi le taux de variation est-il différent?", "Une droite varie à un taux constant; le taux de variation d'une parabole change lui-même régulièrement."],
    ],
    summary: [
      "Affine : premières différences constantes; le graphique est une droite.",
      "Second degré : deuxièmes différences constantes (= 2a pour un pas de 1); le graphique est une parabole.",
      "Pas h : deuxième différence = 2a·h².",
      "Développe les équations pour voir la plus grande puissance de x.",
    ],
    next: "la leçon 1.5 part de y = x² et étudie comment a, h et k déplacent et étirent la parabole.",
  }),
];
