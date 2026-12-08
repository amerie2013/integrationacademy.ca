// LINALG1 chapter 1 — exam-length long-answer questions (2026-12 upgrade): 9–10 marks, linked parts. Appended to
// WRITTEN in written.mjs (inserted by prompt, so the older questions stay). An angle condition in ℝ⁴ with an
// extraneous root, a line in ℝ⁴ with distance conditions, a tetrahedron with a parameter, and distance / reflection
// work with a plane. Every value is checked below; the data appear nowhere else in the course.
import { vdoc, scene3, a3, pt3, seg3, patch3 } from "./vecfig.mjs";
import { add, sub, sc, dot, norm, cross, deg } from "./bank/la.mjs";

const S = String.raw;
const T = { 3: "1.3 Length, Distance and Unit Vectors", 4: "1.4 The Dot Product, Angles and Orthogonality", 5: "1.5 The Cross Product", 7: "1.7 Projections and Distances" };
const W = (t, points, prompt, feedback, fig) => ({ topic: T[t], difficulty: "hard", points, prompt, feedback, kind: "long_answer", answer: null, choices: null, fig });
const must = (ok, msg) => { if (!ok) throw new Error(`written1x: ${msg}`); };
const close = (a, b) => Math.abs(a - b) < 1e-9;
const eqv = (a, b) => a.length === b.length && a.every((x, i) => close(x, b[i]));

// 1.4
const u4 = [1, 1, 0, 0], v4 = (k) => [k, 1, 3, 2];
must(dot(u4, v4(-1)) === 0 && close(deg(u4, v4(-6)), 120) && close(deg(u4, v4(2)), 60), "4ab");
const pr4 = sc(dot(u4, v4(-6)) / 2, u4), pe4 = sub(v4(-6), pr4);
must(eqv(pr4, [-2.5, -2.5, 0, 0]) && eqv(pe4, [-3.5, 3.5, 3, 2]) && close(dot(pe4, u4), 0), "4c");
must(dot(sub(v4(-6), u4), sub(v4(-6), u4)) === 62, "4d");
// 1.3
const P3 = (t) => add([2, 1, 0, 1], sc(t, [1, -1, 1, 0])), A3 = [3, 0, 2, 1], B3 = [1, 2, 1, 3];
const d2 = (X, Y) => dot(sub(X, Y), sub(X, Y));
must([2, 2 / 3].every((t) => close(d2(P3(t), A3), 2)), "3a");
must(close(d2(P3(-0.1), A3), d2(P3(-0.1), B3)) && eqv(P3(-0.1), [1.9, 1.1, -0.1, 1]), "3b");
must(close(d2(P3(4 / 3), A3), 2 / 3) && close(dot(sub(P3(4 / 3), A3), [1, -1, 1, 0]), 0), "3c");
// 1.5
const A5 = [1, 0, 1], B5 = (k) => [2, 2, k], C5 = [0, 1, 3], D5 = [1, 1, 1];
const V5 = (k) => dot(sub(B5(k), A5), cross(sub(C5, A5), sub(D5, A5)));
must([0, 1, 5, -7, -1].every((k) => V5(k) === -1 - k) && Math.abs(V5(5)) / 6 === 1 && Math.abs(V5(-7)) / 6 === 1, "5abc");
const N5 = cross(sub(B5(5), A5), sub(C5, A5));
must(eqv(N5, [0, -6, 3]) && close(norm(N5) / 2, 1.5 * Math.sqrt(5)), "5d");
must(close(Math.abs(dot([0, -2, 1], D5) - 1) / Math.sqrt(5), 2 / Math.sqrt(5)) && close(3 * 1 / (1.5 * Math.sqrt(5)), 2 / Math.sqrt(5)), "5e");
// 1.7
const n7 = [2, 1, -2], Q7 = [3, -1, -1];
must([-1, -13].every((k) => close(Math.abs(dot(n7, [3, k, -1]) - 1) / 3, 2)), "7a");
const F7 = sub(Q7, sc(6 / 9, n7)), R7 = sub(Q7, sc(12 / 9, n7));
must(eqv(F7, [5 / 3, -5 / 3, 1 / 3]) && close(dot(n7, F7), 1) && eqv(R7, [1 / 3, -7 / 3, 5 / 3]) && close(dot(n7, R7) - 1, -6), "7b");
const QP = sub(Q7, [0, 0, 1]), dl = [1, 2, 2], pe7 = sub(QP, sc(dot(QP, dl) / 9, dl));
must(eqv(pe7, [10 / 3, -1 / 3, -4 / 3]) && close(dot(pe7, pe7), 13), "7c");

export const WX = [
  W(4, 10, S`In $\mathbb R^4$ let $\vec u=(1,1,0,0)$ and $\vec v=(k,1,3,2)$. (a) For which $k$ is $\vec u\perp\vec v$? [1] (b) Find every $k$ for which the angle between $\vec u$ and $\vec v$ is $120^\circ$. Justify rejecting any root. [4] (c) For that $k$, find $\operatorname{proj}_{\vec u}\vec v$ and $\operatorname{perp}_{\vec u}\vec v$, and check that the perpendicular part is orthogonal to $\vec u$. [3] (d) For that $k$, find $\|\vec v-\vec u\|^2$ by expanding the dot product, and confirm directly. [2]`,
    S`(a) $\vec u\cdot\vec v=k+1=0$: $k=-1$. (b) $\|\vec u\|=\sqrt2$, $\|\vec v\|=\sqrt{k^2+14}$. $\cos120^\circ=-\tfrac12$: $k+1=-\tfrac12\sqrt2\sqrt{k^2+14}$, so we need $k+1\lt0$. Squaring: $4(k+1)^2=2(k^2+14)\Rightarrow k^2+4k-12=(k+6)(k-2)=0$. $k=-6$: $\cos\theta=\frac{-5}{\sqrt2\sqrt{50}}=-\tfrac12$ ✓. $k=2$: $\cos\theta=\frac{3}{\sqrt2\sqrt{18}}=\tfrac12$, i.e. $60^\circ$: extraneous (squaring lost the sign). Answer $k=-6$. (c) $\vec v=(-6,1,3,2)$, $\vec u\cdot\vec v=-5$, $\|\vec u\|^2=2$: $\operatorname{proj}_{\vec u}\vec v=-\tfrac52(1,1,0,0)=(-2.5,-2.5,0,0)$, $\operatorname{perp}=(-3.5,3.5,3,2)$; $\operatorname{perp}\cdot\vec u=-3.5+3.5=0$ ✓. (d) $\|\vec v-\vec u\|^2=\|\vec v\|^2-2\,\vec u\cdot\vec v+\|\vec u\|^2=50+10+2=62$; directly $\vec v-\vec u=(-7,0,3,2)$: $49+0+9+4=62$ ✓.`,
    vdoc({ view: { xmin: -3.2, xmax: 2.4, ymin: -0.6, ymax: 3.2 }, grid: false, arrows: [{ from: [0, 0], to: [2, 0], vl: "u", off: 14 }, { from: [0, 0], to: [-1.5, 2.6], color: "red", vl: "v", off: -14 }, { from: [0, 0], to: [-1.5, 0], color: "green", vl: "proj", off: 14 }], segs: [{ pts: [[-1.5, 0], [-1.5, 2.6]], color: "gray", dash: true }], texts: [{ x: 0.45, y: 0.35, t: "120°" }] })),
  W(3, 9, S`In $\mathbb R^4$, $L:\ \vec x=(2,1,0,1)+t(1,-1,1,0)$, $A=(3,0,2,1)$ and $B=(1,2,1,3)$. (a) Show that the squared distance from the point $P(t)$ of $L$ to $A$ is $3t^2-8t+6$, and find every point of $L$ at distance $\sqrt2$ from $A$. [4] (b) Find the point of $L$ equidistant from $A$ and $B$. [2] (c) Find the point of $L$ closest to $A$ and that distance, and check that the segment from it to $A$ is orthogonal to $L$. [3]`,
    S`(a) $P(t)=(2+t,\ 1-t,\ t,\ 1)$, $P-A=(t-1,\ 1-t,\ t-2,\ 0)$: $2(t-1)^2+(t-2)^2=3t^2-8t+6$. Setting it to 2: $3t^2-8t+4=(3t-2)(t-2)=0$: $t=2$ gives $(4,-1,2,1)$, $t=\tfrac23$ gives $\left(\tfrac83,\tfrac13,\tfrac23,1\right)$. (b) $P-B=(1+t,\ -1-t,\ t-1,\ -2)$, squared $3t^2+2t+7$. Equal: $3t^2-8t+6=3t^2+2t+7\Rightarrow t=-0.1$: $(1.9,1.1,-0.1,1)$. (c) $3t^2-8t+6$ is smallest at $t=\tfrac43$: value $\tfrac{16}3-\tfrac{32}3+6=\tfrac23$, distance $\sqrt{2/3}\approx0.816$, point $\left(\tfrac{10}3,-\tfrac13,\tfrac43,1\right)$. Check: $P-A=\left(\tfrac13,-\tfrac13,-\tfrac23,0\right)$ and $\left(\tfrac13,-\tfrac13,-\tfrac23,0\right)\cdot(1,-1,1,0)=\tfrac13+\tfrac13-\tfrac23=0$ ✓.`,
    vdoc({ view: { xmin: -1, xmax: 6, ymin: -1.2, ymax: 2.6 }, grid: false, axes: false, segs: [{ pts: [[-0.5, 0], [5.5, 0]], color: "violet", w: 2.2 }, { pts: [[2.6, 1.6], [2.6, 0]], color: "gray", dash: true }], points: [{ x: 2.6, y: 1.6, label: "A", color: "red" }, { x: 2.6, y: 0, label: "closest", color: "green" }, { x: 1.2, y: 0, label: "t = 2/3" }, { x: 4, y: 0, label: "t = 2" }], texts: [{ x: 5.2, y: -0.5, t: "L (drawn in its plane with A)" }] })),
  W(5, 9, S`Let $A(1,0,1)$, $B(2,2,k)$, $C(0,1,3)$, $D(1,1,1)$. (a) Show that $\overrightarrow{AB}\cdot(\overrightarrow{AC}\times\overrightarrow{AD})=-1-k$. [3] (b) For which $k$ are the four points coplanar? [1] (c) Find every $k$ for which the tetrahedron $ABCD$ has volume 1. [2] (d) For the positive such $k$, find the area of face $ABC$. [2] (e) Use (c) and (d) to find the distance from $D$ to the plane $ABC$, and check it with the plane's equation. [1]`,
    S`(a) $\overrightarrow{AB}=(1,2,k-1)$, $\overrightarrow{AC}=(-1,1,2)$, $\overrightarrow{AD}=(0,1,0)$. $\overrightarrow{AC}\times\overrightarrow{AD}=(1\cdot0-2\cdot1,\ 2\cdot0-(-1)\cdot0,\ (-1)\cdot1-1\cdot0)=(-2,0,-1)$; dot with $\overrightarrow{AB}$: $-2+0-(k-1)=-1-k$. (b) $k=-1$. (c) $\tfrac16|-1-k|=1$: $k+1=\pm6$, $k=5$ or $k=-7$. (d) $k=5$: $\overrightarrow{AB}\times\overrightarrow{AC}=(1,2,4)\times(-1,1,2)=(0,-6,3)$, area $\tfrac12\sqrt{45}=\tfrac32\sqrt5\approx3.354$. (e) $V=\tfrac13(\text{area})h$: $h=\frac{3(1)}{\tfrac32\sqrt5}=\frac2{\sqrt5}\approx0.894$. Plane $ABC$: normal $(0,-2,1)$ through $A$: $-2x_2+x_3=1$; distance of $D$: $\frac{|-2+1-1|}{\sqrt5}=\frac2{\sqrt5}$ ✓.`,
    vdoc(scene3(3, { segs: [seg3([[1, 0, 1], [2, 2, 5], [0, 1, 3], [1, 0, 1], [1, 1, 1], [2, 2, 5]], { color: "violet", w: 1.8 }), seg3([[1, 1, 1], [0, 1, 3]], { color: "violet", w: 1.8, dash: true })], points: [pt3([1, 0, 1], "A"), pt3([2, 2, 5], "B (k = 5)"), pt3([0, 1, 3], "C"), pt3([1, 1, 1], "D", { color: "red" })] }))),
  W(7, 10, S`The plane $\Pi:\ 2x_1+x_2-2x_3=1$ and the point $Q(3,k,-1)$. (a) Find every $k$ for which $Q$ is at distance 2 from $\Pi$. [3] (b) For the larger $k$, find the foot of the perpendicular from $Q$ to $\Pi$ and the reflection of $Q$ in $\Pi$; check both. [4] (c) For the same $Q$, find the distance from $Q$ to the line $\ell:\ \vec x=(0,0,1)+s(1,2,2)$ using a projection. [3]`,
    S`(a) $\frac{|6+k+2-1|}{\sqrt{4+1+4}}=\frac{|k+7|}3=2$: $k+7=\pm6$, $k=-1$ or $k=-13$. (b) $k=-1$: $\vec n\cdot Q-1=6-1+2-1=6$. Foot $F=Q-\tfrac69\vec n=(3,-1,-1)-\tfrac23(2,1,-2)=\left(\tfrac53,-\tfrac53,\tfrac13\right)$; check $\tfrac{10}3-\tfrac53-\tfrac23=1$ ✓. Reflection $Q'=Q-\tfrac{12}9\vec n=\left(\tfrac13,-\tfrac73,\tfrac53\right)$; check $\vec n\cdot Q'-1=\tfrac23-\tfrac73-\tfrac{10}3-1=-6$, the opposite of 6, so $Q'$ is also 2 away, on the other side ✓. (c) $\overrightarrow{PQ}=(3,-1,-1)-(0,0,1)=(3,-1,-2)$, $\vec d=(1,2,2)$: $\operatorname{proj}_{\vec d}\overrightarrow{PQ}=\tfrac{3-2-4}{9}\vec d=-\tfrac13(1,2,2)$, $\operatorname{perp}=\left(\tfrac{10}3,-\tfrac13,-\tfrac43\right)$; $\|\operatorname{perp}\|^2=\tfrac{100+1+16}9=13$: distance $\sqrt{13}\approx3.606$. Check $\operatorname{perp}\cdot\vec d=\tfrac{10-2-8}3=0$ ✓.`,
    vdoc(scene3(3, { polys: [patch3([5 / 3, -5 / 3, 1 / 3], [1, 0, 1], [1, -2, 0], 1.1, "#dbeafe", "blue", 0.6)], segs: [seg3([[3, -1, -1], [1 / 3, -7 / 3, 5 / 3]], { color: "violet", dash: true, w: 1.6 })], points: [pt3([3, -1, -1], "Q"), pt3([5 / 3, -5 / 3, 1 / 3], "F", { color: "red" }), pt3([1 / 3, -7 / 3, 5 / 3], "Q′", { color: "green" })] }))),
];
