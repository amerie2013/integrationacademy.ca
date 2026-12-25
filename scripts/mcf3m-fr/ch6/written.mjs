// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/written.mjs — modifier i18n/, pas ce fichier.
// MCF3M chapter 6 written-response questions (Part C of printed tests), each with a figure and a marking guide.
import { sDoc, sd, cd, sinF, repeat, P } from "./sfig.mjs";
import { lesson } from "../plan.mjs";
const S = String.raw;
const W = (code, difficulty, points, prompt, feedback, fig) => ({ topic: lesson(code).full, difficulty, points, prompt, feedback, kind: "long_answer", answer: null, choices: null, fig });
const f = (v) => v.toFixed(2);
const asd = (v) => (Math.asin(v) * 180) / Math.PI;
const wave = (a, d, c, o = {}) => sDoc([{ f: sinF(a, d, c), color: "violet" }], { base: false, view: { xmin: o.xmin ?? 0, xmax: o.xmax ?? 360, ymin: o.ymin ?? Math.min(-1.5, c - Math.abs(a) - 1), ymax: o.ymax ?? Math.max(1.5, c + Math.abs(a) + 1) }, step: { x: o.sx ?? 90, y: o.sy ?? 1 }, points: o.points ?? [], lines: o.lines ?? [] });
const wheel = (r, hub, T) => (t) => hub - r * cd((360 * t) / T);
const tg = (fn, view, step, o = {}) => sDoc([{ f: fn, color: "violet" }], { base: false, view, step, xlabel: o.xlabel ?? "t", ylabel: o.ylabel ?? "y", lines: o.lines ?? [], points: o.points ?? [] });

export const WRITTEN = [
  W("6.1", "medium", 4, S`Le graphique montre un motif qui se répète. (a) Donne la période, l'axe et l'amplitude. (b) Trouve $f(53)$. (c) Explique comment tu as utilisé la période.`,
    S`(a) période $8$, axe $y=3$, amplitude $4$. (b) $53=6(8)+5$, donc $f(53)=f(5)$; le graphique descend de $2$ par unité à partir de $(4,7)$ : $f(5)=5$. (c) $f(x+8)=f(x)$, on enlève des périodes entières. [2, 1, 1.]`,
    sDoc([], { base: false, segs: [repeat([[0, -1], [4, 7], [8, -1]], 8, 3)], view: { xmin: 0, xmax: 24, ymin: -2, ymax: 8 }, step: { x: 2, y: 1 } })),
  W("6.1", "hard", 5, S`La marée haute de $6.8$ m est à 2:10 du matin; la marée basse suivante de $1.2$ m est à 8:25 du matin. (a) Trouve l'amplitude et l'axe. (b) Trouve la période. (c) Prédis les heures des deux prochaines marées hautes. (d) Esquisse un cycle.`,
    S`(a) $2.8$ m, $y=4$. (b) $2\times6$ h $15$ min $=12.5$ h. (c) 2:40 de l'après-midi, 3:10 du matin. (d) onde lisse qui descend de $6.8$ à $1.2$ et remonte. [1, 1, 2, 1.]`,
    tg((t) => 4 + 2.8 * cd((360 / 12.5) * (t - 2.1667)), { xmin: 0, xmax: 16, ymin: 0, ymax: 8 }, { x: 2, y: 1 }, { xlabel: "t (h)", ylabel: "d (m)" })),
  W("6.2", "medium", 4, S`(a) On fait tourner un rayon de $12$ de $145^\circ$. Trouve l'extrémité et $\sin145^\circ$. (b) Résous $\sin x=0.45$ pour $0^\circ\le x\le360^\circ$.`,
    S`(a) $(${f(12 * cd(145))},\ ${f(12 * sd(145))})$, $\sin145^\circ\approx${f(sd(145))}$. (b) $${f(asd(0.45))}^\circ$, $${f(180 - asd(0.45))}^\circ$. [2, 2.]`,
    wave(1, 0, 0, { sy: 0.5, lines: [{ m: 0, b: 0.45, color: "green", dash: true }] })),
  W("6.2", "hard", 5, S`(a) Résous $\sin x=-0.68$ pour $0^\circ\le x\le720^\circ$. (b) Explique, à l'aide du graphique, pourquoi il y a quatre solutions. (c) Trouve $\sin(-490^\circ)$.`,
    S`(a) $${f(180 + asd(0.68))}^\circ$, $${f(360 - asd(0.68))}^\circ$, $${f(540 + asd(0.68))}^\circ$, $${f(720 - asd(0.68))}^\circ$. (b) deux intersections par cycle, deux cycles. (c) $-490+720=230$ : $${f(sd(230))}$. [3, 1, 1.]`,
    wave(1, 0, 0, { xmax: 720, sy: 0.5, lines: [{ m: 0, b: -0.68, color: "green", dash: true }] })),
  W("6.3", "medium", 4, S`Pour $y=-3\sin x+2$ : (a) donne l'amplitude, l'axe et l'image; (b) donne les points clés et esquisse le graphique; (c) trouve le point maximum.`,
    S`(a) $3$, $y=2$, $-1\le y\le5$. (b) $(0,2),(90,-1),(180,2),(270,5),(360,2)$. (c) $(270,\,5)$. [1, 2, 1.]`,
    wave(-3, 0, 2, { points: [P(90, -1, null, "red"), P(270, 5)] })),
  W("6.3", "hard", 5, S`Le graphique montré a la forme $y=a\sin x+c$. (a) Trouve $a$ et $c$. (b) Résous $a\sin x+c=0$ pour $0^\circ\le x\le360^\circ$. (c) Pendant quelle fraction du cycle a-t-on $y>0$?`,
    S`(a) $a=4$, $c=-2$. (b) $\sin x=0.5$: $30^\circ$, $150^\circ$. (c) $\frac{120}{360}=\frac13$. [2, 2, 1.]`,
    wave(4, 0, -2, { points: [P(90, 2), P(270, -6, null, "red")] })),
  W("6.4", "medium", 4, S`Pour $y=2\sin(x-45^\circ)+1$ : (a) décris les transformations; (b) donne les points clés; (c) donne les points max. et min.`,
    S`(a) étirement d'un facteur $2$, droite $45^\circ$, haut $1$. (b) $(45,1),(135,3),(225,1),(315,-1),(405,1)$. (c) max. $(135,3)$, min. $(315,-1)$. [1, 2, 1.]`,
    wave(2, 45, 1, { xmax: 450, points: [P(135, 3), P(315, -1, null, "red")] })),
  W("6.4", "hard", 5, S`Le graphique montre une onde sinusoïdale. (a) Écris son équation sous la forme $y=a\sin(x-d)+c$ avec $a>0$. (b) Écris une deuxième équation avec $a<0$. (c) Trouve $y$ à $x=0$.`,
    S`(a) $y=3\sin(x-30^\circ)+1$ (max. $(120,4)$). (b) $y=-3\sin(x-210^\circ)+1$. (c) $3\sin(-30^\circ)+1=-0.5$. [2, 2, 1.]`,
    wave(3, 30, 1, { xmax: 420, points: [P(120, 4), P(300, -2, null, "red")] })),
  W("6.5", "medium", 4, S`Une roue a un rayon de $12$ m, son moyeu est à $14$ m, elle fait un tour toutes les $48$ s et on monte à bord en bas. (a) Esquisse deux tours. (b) Trouve la hauteur à $t=8$ s et à $t=100$ s.`,
    S`(a) $(0,2),(12,14),(24,26),(36,14),(48,2)$, puis on répète. (b) $8$ s $=60^\circ$ : $14-12\cos60^\circ=8$ m; $100-96=4$ s $=30^\circ$ : $14-12\cos30^\circ\approx${f(wheel(12, 14, 48)(100))}$ m. [2, 2.]`,
    tg(wheel(12, 14, 48), { xmin: 0, xmax: 96, ymin: 0, ymax: 28 }, { x: 12, y: 2 }, { xlabel: "t (s)", ylabel: "h (m)" })),
  W("6.5", "hard", 5, S`La profondeur du port est de $d(t)=3\sin(30(t-1))+6$ m, $t$ en heures après minuit. (a) Trouve les profondeurs maximale et minimale et la période. (b) Un navire a besoin d'au moins $7.5$ m : trouve l'intervalle sûr pendant les $12$ premières heures. (c) Comment le graphique changerait-il si une tempête élevait toutes les profondeurs de $0.8$ m?`,
    S`(a) $9$ m, $3$ m, $12$ h. (b) $\sin(30(t-1))\ge0.5$ : $2\le t\le6$ (de 2:00 à 6:00 du matin). (c) déplacé de $0.8$ vers le haut (axe $6.8$), même amplitude et même période. [1, 3, 1.]`,
    tg((t) => 3 * sd(30 * (t - 1)) + 6, { xmin: 0, xmax: 24, ymin: 0, ymax: 10 }, { x: 2, y: 1 }, { xlabel: "t (h)", ylabel: "d (m)", lines: [{ m: 0, b: 7.5, color: "green", dash: true }] })),
];
