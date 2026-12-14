// MPM2D Worksheet 7.4 — Applications of the Sine & Cosine Laws (teacher edition)
import { atriT, sceneT, polygon } from "./figT.mjs";
import { atri } from "../lib.mjs";
import { routine, triSAS, triSSS, sinD, cosD, fx } from "../routine.mjs";
const RT = routine("tex");
const R_ = String.raw;


const r = Math.PI / 180;
const sas = (b, c, A, l = {}) => { const C = [b * Math.cos(A * r), b * Math.sin(A * r)]; return sceneT(polygon([[0, 0], [c, 0], C], { sides: [l.c ?? "", l.a ?? "", l.b ?? ""], names: l.names ?? ["A", "B", "C"], angles: l.A ? [[0, l.A]] : [], fill: l.fill ?? "blue", color: l.color ?? "blue" }), 5.5, 340); };

const u1 = RT.sideCos({ x: "AB", X: "C", ax: 64, s1: "CA", v1: 450, s2: "CB", v2: 380, dp: 1 });
const u2F = RT.third({ X: "F", a1: 52, a2: 57 });
const u2a = RT.sideSine({ x: "AF", X: "B", ax: 57, k: "AB", K: "F", ak: 71, vk: 15 }), u2b = RT.sideSine({ x: "BF", X: "A", ax: 52, k: "AB", K: "F", ak: 71, vk: 15 });
const u3C = RT.angleCos({ X: "C", x: "c", vx: 9, s1: "a", v1: 6, s2: "b", v2: 8 }), u3B = RT.angleCos({ X: "B", x: "b", vx: 8, s1: "a", v1: 6, s2: "c", v2: 9 }), u3A = RT.third({ X: "A", a1: u3C.v, a2: u3B.v, dp: 1 });
const u4C = RT.third({ X: "C", a1: 64, a2: 59 }), u4 = RT.sideSine({ x: "AC", X: "B", ax: 59, k: "AB", K: "C", ak: 57, vk: 120 });
const u5K = RT.third({ X: "K", a1: 48, a2: 57 }), u5 = RT.sideSine({ x: "PK", X: "Q", ax: 57, k: "PQ", K: "K", ak: 75, vk: 60 });
const u6T = RT.third({ X: "T", a1: 49, a2: 58 }), u6 = RT.sideSine({ x: "PT", X: "Q", ax: 58, k: "PQ", K: "T", ak: 73, vk: 70 });
const u7 = RT.sideCos({ x: "a", X: "A", ax: 58, s1: "b", v1: 25, s2: "c", v2: 30 });
const u8 = RT.sideCos({ x: "a", X: "A", ax: 72, s1: "b", v1: 120, s2: "c", v2: 95, dp: 1 });
const u9B = RT.third({ X: "B", a1: 64, a2: 71 }), u9 = RT.sideSine({ x: "PB", X: "Q", ax: 71, k: "PQ", K: "B", ak: 45, vk: 500, dp: 1 });
const hgt = (v, ang) => fx(v * sinD(ang), 1);
const EXAMPLES = [
  { title: "Length of a lake", q: R_`From point $C$, the ends of a lake are $450$ m and $380$ m away, with a $64^\circ$ angle between the sightlines. How long is the lake?`,
    fig: sas(450, 380, 64, { b: "CA = 450 m", c: "CB = 380 m", a: "AB = ?", A: "64°", names: ["C", "B", "A"] }),
    steps: [R_`SAS: cosine law, unknown $AB$ first.`, ...u1.steps], ans: R_`about $${fx(u1.v, 0)}$ m` },
  { title: "Locating a fire", q: R_`Ranger towers $A$ and $B$ are $15$ km apart. A fire is seen at $52^\circ$ from $A$ and $57^\circ$ from $B$ (angles to the line $AB$). How far is it from each tower?`,
    fig: atriT(52, 57, 15, { c: "15 km", b: "AF = ?", a: "BF = ?", A: "52°", B: "57°", names: ["A", "B", "F"], fill: "red", color: "red" }),
    steps: [...u2F.steps, ...u2a.steps, ...u2b.steps], ans: R_`$${fx(u2a.v, 1)}$ km from $A$, $${fx(u2b.v, 1)}$ km from $B$` },
  { title: "A truss", q: R_`A triangular truss has sides $6$, $8$ and $9$ m. Find its angles.`,
    fig: atriT(triSSS(6, 8, 9).A, triSSS(6, 8, 9).B, 9, { a: "6 m", b: "8 m", c: "9 m", A: "?", B: "?", C: "?", fill: "amber", color: "amber" }),
    steps: [R_`SSS: label $a=6$, $b=8$, $c=9$; largest angle first.`, ...u3C.steps, ...u3B.steps, ...u3A.steps], ans: R_`$${u3C.v}^\circ$, $${u3B.v}^\circ$, $${u3A.v}^\circ$` },
  { title: "Width of a canyon", q: R_`Points $A$ and $B$ on one rim are $120$ m apart. A point $C$ on the far rim makes $\angle CAB=64^\circ$ and $\angle CBA=59^\circ$. Find the width of the canyon.`,
    fig: sceneT([...atri(64, 59, 120, { c: "120 m", b: "AC = ?", A: "64°", B: "59°", fill: "amber", color: "amber" }), { seg: [[u4.v * cosD(64), 0], [u4.v * cosD(64), u4.v * sinD(64)]], color: "red", dash: true }, { text: "w", at: [u4.v * cosD(64) + 6, u4.v * sinD(64) / 2], color: "red", bold: true }], 5.5, 340),
    steps: [...u4C.steps, ...u4.steps, R_`Width: $w=AC\sin64^\circ=${u4.v}\sin64^\circ\approx${hgt(u4.v, 64)}$.`], ans: R_`about $${fx(u4.v * sinD(64), 0)}$ m` },
  { title: "A kite", q: R_`Two people $P$ and $Q$, $60$ m apart on opposite sides of a kite $K$, see it at angles of elevation of $48^\circ$ and $57^\circ$. How high is the kite?`,
    fig: atriT(48, 57, 60, { c: "60 m", b: "PK = ?", A: "48°", B: "57°", names: ["P", "Q", "K"], fill: "amber", color: "amber" }),
    steps: [...u5K.steps, ...u5.steps, R_`Height: $h=PK\sin48^\circ=${u5.v}\sin48^\circ\approx${hgt(u5.v, 48)}$.`], ans: R_`about $${hgt(u5.v, 48)}$ m` },
  { title: "Sightings from both sides", q: R_`Two people $P$ and $Q$, $70$ m apart on opposite sides of a tower, see its top $T$ at angles of elevation of $49^\circ$ and $58^\circ$. Find the tower's height.`,
    fig: atriT(49, 58, 70, { c: "70 m", b: "PT = ?", A: "49°", B: "58°", names: ["P", "Q", "T"] }),
    steps: [...u6T.steps, ...u6.steps, R_`Height: $h=PT\sin49^\circ=${u6.v}\sin49^\circ\approx${hgt(u6.v, 49)}$.`], ans: R_`about $${hgt(u6.v, 49)}$ m` },
  { title: "Ships", q: R_`Two ships leave port on courses $58^\circ$ apart and sail $25$ km and $30$ km. How far apart are they?`,
    fig: sas(25, 30, 58, { b: "b = 25 km", c: "c = 30 km", a: "a = ?", A: "58°", names: ["A (port)", "", ""], fill: "green", color: "green" }),
    steps: [R_`Label: $A$ is the port, $b=25$, $c=30$, and $a$ is the distance between the ships.`, ...u7.steps], ans: R_`about $${fx(u7.v, 1)}$ km` },
  { title: "A triangular park", q: R_`Two sides of a triangular park are $120$ m and $95$ m with a $72^\circ$ angle between them. Find the length of fencing needed for the whole perimeter.`,
    fig: sas(120, 95, 72, { b: "120 m", c: "95 m", a: "a = ?", A: "72°", fill: "green", color: "green" }),
    steps: [R_`Label: $b=120$, $c=95$, $\angle A=72^\circ$ between them; $a$ is the third side.`, ...u8.steps, R_`Perimeter $\approx120+95+${u8.v}=${fx(215 + u8.v, 1)}$.`], ans: R_`about $${fx(215 + u8.v, 0)}$ m` },
  { title: "A hot-air balloon", q: R_`Two observers $P$ and $Q$, $500$ m apart on opposite sides of a balloon $B$, measure angles of elevation of $64^\circ$ and $71^\circ$. How high is the balloon?`,
    fig: atriT(64, 71, 500, { c: "500 m", b: "PB = ?", A: "64°", B: "71°", names: ["P", "Q", "B"], fill: "violet", color: "violet" }),
    steps: [...u9B.steps, ...u9.steps, R_`Height: $h=PB\sin64^\circ=${u9.v}\sin64^\circ\approx${hgt(u9.v, 64)}$.`], ans: R_`about $${fx(u9.v * sinD(64), 0)}$ m` },
];

const PROBLEMS = [
  { level: 1, q: String.raw`From a point, the ends of a pond are $280$ m and $350$ m away with $52^\circ$ between the sightlines. How long is the pond?`, recap: "Pond.", ans: String.raw`$\approx283.2$ m` },
  { level: 1, q: String.raw`Towers $9$ km apart see a fire at $55^\circ$ and $60^\circ$. How far is the fire from the tower with the $55^\circ$ angle?`, recap: "Fire.", ans: String.raw`$\frac{9\sin60^\circ}{\sin65^\circ}\approx8.6$ km` },
  { level: 1, q: String.raw`A truss has sides $3$, $4$ and $4.5$ m. Find its largest angle.`, recap: "Truss.", ans: String.raw`$\approx78.6^\circ$` },
  { level: 2, q: String.raw`A mast is supported by two guy wires anchored $18$ m apart on opposite sides. The wires make angles of $62^\circ$ and $70^\circ$ with the ground. Find the length of the first wire and the height where the wires meet.`, recap: "Guy wires.", ans: String.raw`$\frac{18\sin70^\circ}{\sin48^\circ}\approx22.8$ m; height $\approx20.1$ m`, fig: atriT(62, 70, 18, { c: "18 m", A: "62°", B: "70°", names: ["P", "Q", "top"] }) },
  { level: 2, q: String.raw`Two surveyors $85$ m apart, on opposite sides of a monument, see its top at angles of elevation of $56^\circ$ and $61^\circ$. Find the monument's height.`, recap: "Both-side sightings.", ans: String.raw`top angle $63^\circ$; height $\approx\frac{85\sin61^\circ}{\sin63^\circ}\sin56^\circ\approx69.2$ m` },
  { level: 2, q: String.raw`Two boats leave a dock on paths $66^\circ$ apart at $12$ km/h and $15$ km/h. How far apart are they after $2$ hours?`, recap: "Boats.", ans: String.raw`sides $24$ and $30$: $\approx29.7$ km` },
  { level: 2, q: String.raw`A surveyor's baseline $AB$ is $250$ m. A landmark $C$ makes $\angle A=58^\circ$ and $\angle B=66^\circ$. Find $BC$.`, recap: "Triangulation.", ans: String.raw`$\angle C=56^\circ$; $BC=\frac{250\sin58^\circ}{\sin56^\circ}\approx255.7$ m` },
  { level: 2, q: String.raw`A triangular garden has sides $14$ m, $16$ m and $18$ m. Find the angle at the corner between the $14$ m and $16$ m sides.`, recap: "Garden corner.", ans: String.raw`opposite $18$: $\approx73.4^\circ$` },
  { level: 3, space: 5.5, q: String.raw`From the top of a $60$ m building, the angle of depression to a car is $35^\circ$, and from the top of a second building across the street (same height) it is $50^\circ$. The car is between the buildings. Find the distance between the buildings.`, recap: "Two buildings.", ans: String.raw`$\frac{60}{\tan35^\circ}+\frac{60}{\tan50^\circ}\approx85.7+50.3=136.0$ m` },
  { level: 3, space: 5, q: String.raw`Plan how you could find the width of a river using only a measuring tape and a protractor, without crossing it. Include a diagram and the law you would use.`, recap: "Plan a survey.", ans: "baseline and two angles; sine law, then a right-triangle step for the width" },
  { level: 3, space: 5, q: String.raw`A plane flies $320$ km, then turns and flies $210$ km. It is now $300$ km from its start. Find the angle between the two legs at the turn.`, recap: "Find the turn angle.", ans: String.raw`$\cos\theta=\frac{320^2+210^2-300^2}{2(320)(210)}$: $\approx65.1^\circ$` },
  { level: 3, space: 5, q: String.raw`Two observers $1.2$ km apart, on opposite sides of a drone, see it at angles of elevation of $62^\circ$ and $70^\circ$. Find the drone's altitude and explain why the triangle is acute.`, recap: "Both-side sightings.", ans: String.raw`angle at drone $48^\circ$ (all angles under $90^\circ$); altitude $\approx\frac{1.2\sin70^\circ}{\sin48^\circ}\sin62^\circ\approx1.34$ km` },
  { level: 3, space: 5, q: String.raw`A triangular sail has sides $5$ m, $6$ m and $7$ m. Find the angle between the $6$ m and $7$ m sides, then the height of the sail measured to the $7$ m side.`, recap: "Sail.", ans: String.raw`$\approx44.4^\circ$; height $=6\sin44.4^\circ\approx4.2$ m` },
];

export const WS = {
  code: "7.4",
  title: "Applications of the Sine & Cosine Laws",
  bigideas: String.raw`Real measurements usually give a baseline and two angles (sine law, after finding the third angle), two distances and the angle between them (cosine law), or three distances (cosine law). Sketch and label the triangle first. Heights and perpendicular widths need one more right-triangle step: height $=$ side $\times\sin(\text{angle})$. Two angles of elevation from points on a line make a triangle whose angle at the top is the difference of the angles.`,
  goals: ["Model situations with acute triangles.", "Choose the law.", "Solve distance, angle and height problems.", "Combine oblique and right triangles."],
  curriculum: "T3",
  vocab: [["Triangulation", "baseline + two angles"], ["Baseline", "a measured segment"], ["Perpendicular distance", "shortest distance to a line"]],
  hook: String.raw`Show a map with two fire towers and smoke between them. Ask how the rangers could pinpoint the fire using only the directions from each tower.`,
  concepts: [
    ["1. Triangulation", String.raw`Baseline + two angles → sine law.
${atriT(62, 54, 200, { c: "baseline", A: "62°", B: "54°", fill: "green", color: "green" }, 5)}`],
    ["2. Distances", String.raw`Two distances + included angle → cosine law: unknown first, $a^2=b^2+c^2-2bc\cos A$, substitute, simplify, square root. With a known side–angle pair → sine law: unknown first, then move the left denominator to the right numerator.`],
    ["3. Heights", String.raw`Drop a perpendicular: height $=$ side $\times\sin$.`],
  ],
  tips: ["Sketch first.", "Use angles inside the triangle.", "Third angle first.", "Perpendicular for heights.", "Units in the answer."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
