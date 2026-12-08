// LINALG1 chapter 1 worksheets — exam-level Level 3 problems with full worked solutions (2026-12 upgrade).
// Two per topic replace two older Level 3 problems: parameters inside norms and angle conditions (quadratics after
// squaring, extraneous roots rejected), ℝ⁴/ℝ⁵ work, and chained multi-part questions. Every number is checked below;
// the data appear nowhere else in the course.
import { scene3, a3, pt3, seg3, line3 } from "../vecfig.mjs";
import { S, VF } from "./wkit.mjs";
import { add, sub, sc, dot, norm, cross, deg } from "../bank/la.mjs";

const must = (ok, msg) => { if (!ok) throw new Error(`l3_1: ${msg}`); };
const close = (a, b) => Math.abs(a - b) < 1e-9;
const eqv = (a, b) => a.length === b.length && a.every((x, i) => close(x, b[i]));
const L3 = (q, ans, sol, fig) => ({ level: 3, space: 7, q, ans, sol, fig });

// 1.1
const u1 = [1, 0, 1, -1], v1 = [1, 1, 0, 2], w1 = (c) => [c + 4, 2, c * c, 2 - c];
must(eqv(add(sc(4, u1), sc(2, v1)), w1(2)) && eqv(add(u1, sc(2, v1)), w1(-1)), "1.1a");
const A1 = [2, 1, 0, 3], B1 = [4, -1, 2, 1], C1 = [1, 3, 5, -2];
const D1 = sub(add(A1, C1), B1);
must(eqv(D1, [-1, 5, 3, 0]) && eqv(sc(0.5, add(A1, C1)), sc(0.5, add(B1, D1))), "1.1b");
must(eqv(sub(add(A1, B1), C1), [5, -3, -3, 6]) && eqv(sub(add(B1, C1), A1), [3, 1, 7, -4]), "1.1b2");
// 1.2
const L1 = (t) => add([1, 2, 0, 1], sc(t, [2, 1, 1, 0])), L2 = (s) => add([4, 3, 2, 2], sc(s, [1, 0, 1, 1]));
must(eqv(L1(1), L2(-1)) && eqv(L1(1), [3, 3, 1, 1]), "1.2a");
const Pl = (s, t) => add(add([1, 0, 1, 2], sc(s, [1, 1, 0, 1])), sc(t, [0, 2, -1, 0]));
must(eqv(Pl(2, 0), [3, 2, 1, 4]) && eqv(Pl(2, 0.75), [3, 3.5, 0.25, 4]), "1.2b");
must([-1, 0.5].every((a) => close(2 * a * a + a - 1, 0)), "1.2b roots");
// 1.3
const p3a = (k) => [k, k - 1, 2, k + 1], q3a = (k) => [k, 3, 1, 2];
must([2, -2].every((k) => close(norm(p3a(k)), norm(q3a(k))) && close(norm(p3a(k)), Math.sqrt(18))), "1.3a");
const r3 = (t) => [t, t, 2, 1, 1, 1];
must(close(norm(r3(3)), 5) && close(norm(r3(-1)), 3) && 2 * 3 - 1 === 5 && 2 * -1 - 1 === -3, "1.3b");
// 1.4
const u4 = [1, 1, 1, 0, 0], v4 = (k) => [k, 2, -1, 3, 3];
must(close(deg(u4, v4(-13)), 120) && close(deg(u4, v4(5)), 60), "1.4a");
const uv = (16 - 4 - 9) / 2, t4 = -4 / uv;
must(close(uv, 1.5) && close(t4, -8 / 3) && close(4 + 2 * t4 * uv + 9 * t4 * t4, 60) && close(+(Math.acos(uv / 6) * 180 / Math.PI).toFixed(1), 75.5), "1.4b");
// 1.5
const tri = (k) => dot([1, k, 1], cross([2, 1, 0], [0, 1, k]));
must([0, 1, 2, -1, 0.5].every((k) => close(tri(k), -2 * k * k + k + 2)), "1.5a f");
must([1, -0.5].every((k) => close(tri(k), 1)) && [1.5, -1].every((k) => close(tri(k), -1)), "1.5a roots");
const A5 = [1, 0, 2], AB = (k) => sub([2, 1, k], A5), AC = sub([0, 2, 1], A5);
must([0, 1, 3, -2].every((k) => eqv(cross(AB(k), AC), [3 - 2 * k, 3 - k, 3])), "1.5b cross");
must([0, 3.6].every((k) => close(dot(cross(AB(k), AC), cross(AB(k), AC)), 27)) && close(dot(cross(AB(1.8), AC), cross(AB(1.8), AC)), 10.8), "1.5b");
// 1.6
const d61 = [1, 2, -1], d62 = [2, 1, 1], n6 = cross(d61, d62);
must(eqv(n6, [3, -3, -3]) && dot(sub([3, 3, 1], [1, 0, 2]), n6) === 0, "1.6a");
const X6 = add([1, 0, 2], sc(4 / 3, d61));
must(eqv(X6, add([3, 3, 1], sc(-1 / 3, d62))) && close(dot([1, -1, -1], X6), -1), "1.6a pt");
const nB = cross([-2, 0, 2], [1, -1, 1]);
must(eqv(nB, [2, 4, 2]) && eqv(cross([1, 2, 1], [1, -1, 1]), [3, 0, -3]), "1.6b");
must(dot([1, 2, 1], [4, 0, 0]) === 4 && dot([1, -1, 1], [4, 0, 0]) === 4 && dot([1, 2, 1], [2, 1, 0]) === 4 && dot([1, 2, 1], [0, 1, 2]) === 4, "1.6b pts");
// 1.7
const dist7 = (k) => { const U = [2, 1, k, 0], v = [1, 1, 1, 1]; return norm(sub(U, sc(dot(U, v) / 4, v))); };
must([3, -1].every((k) => close(dist7(k), Math.sqrt(5))) && close(dist7(1), Math.SQRT2), "1.7a");
const n7 = [2, -1, 2], P7 = [1, 12, 2];
must(close(Math.abs(dot(n7, P7) - 3) / 3, 3) && close(Math.abs(dot(n7, [1, -6, 2]) - 3) / 3, 3), "1.7b k");
must(eqv(add(P7, n7), [3, 11, 4]) && dot(n7, [3, 11, 4]) === 3 && eqv(add(P7, sc(2, n7)), [5, 10, 6]) && dot(n7, [5, 10, 6]) - 3 === 9, "1.7b foot");

export const L3P = {
  "1.1": [
    L3(S`Let $\vec u=(1,0,1,-1)$ and $\vec v=(1,1,0,2)$ in $\mathbb R^4$, and $\vec w=(c+4,\ 2,\ c^2,\ 2-c)$.
(a) Write $x\vec u+y\vec v$ in components.
(b) Find every $c$ for which $\vec w$ is a linear combination of $\vec u$ and $\vec v$.
(c) For each such $c$, write $\vec w$ as a combination and check it.`,
      S`$c=2$: $\vec w=(6,2,4,0)=4\vec u+2\vec v$; $c=-1$: $\vec w=(3,2,1,3)=\vec u+2\vec v$`,
      [S`(a) $x\vec u+y\vec v=(x+y,\ y,\ x,\ -x+2y)$.`,
        S`(b) Coordinate 2: $y=2$. Coordinate 1: $x+2=c+4$, so $x=c+2$.`,
        S`Coordinate 4 then reads $-(c+2)+4=2-c$: true for every $c$. Coordinate 3: $x=c^2$, so $c^2=c+2$.`,
        S`$c^2-c-2=(c-2)(c+1)=0$: $c=2$ or $c=-1$. For any other $c$ coordinate 3 fails, so $\vec w$ is not a combination.`,
        S`(c) $c=2$: $x=4$, $y=2$: $4(1,0,1,-1)+2(1,1,0,2)=(6,2,4,0)=\vec w$ ✓. $c=-1$: $x=1$, $y=2$: $(1,0,1,-1)+(2,2,0,4)=(3,2,1,3)=\vec w$ ✓.`]),
    L3(S`In $\mathbb R^4$ let $A(2,1,0,3)$, $B(4,-1,2,1)$, $C(1,3,5,-2)$.
(a) Find $D$ so that $ABCD$ (in this order) is a parallelogram.
(b) Show that its diagonals bisect each other.
(c) Find the other two points that complete a parallelogram with $A$, $B$, $C$ as three of its vertices.`,
      S`(a) $D(-1,5,3,0)$; (b) both midpoints are $(1.5,2,2.5,0.5)$; (c) $(5,-3,-3,6)$ and $(3,1,7,-4)$`,
      [S`(a) $ABCD$ is a parallelogram when $\overrightarrow{AD}=\overrightarrow{BC}$, so $\vec d=\vec a+\vec c-\vec b=(2+1-4,\ 1+3+1,\ 0+5-2,\ 3-2-1)=(-1,5,3,0)$.`,
        S`Check: $\overrightarrow{BC}=(-3,4,3,-3)$ and $\overrightarrow{AD}=(-3,4,3,-3)$ ✓.`,
        S`(b) Midpoint of $AC$: $\tfrac12(3,4,5,1)=(1.5,2,2.5,0.5)$. Midpoint of $BD$: $\tfrac12(3,4,5,1)=(1.5,2,2.5,0.5)$. The same point, so the diagonals bisect each other.`,
        S`(c) The fourth vertex can be opposite $A$, $B$ or $C$: $\vec b+\vec c-\vec a=(3,1,7,-4)$ (opposite $A$) and $\vec a+\vec b-\vec c=(5,-3,-3,6)$ (opposite $C$); opposite $B$ is the $D$ of (a).`]),
  ],
  "1.2": [
    L3(S`$L_1:\ \vec x=(1,2,0,1)+t(2,1,1,0)$ and $L_2:\ \vec x=(4,k,2,2)+s(1,0,1,1)$ in $\mathbb R^4$.
(a) Write the four component equations of $L_1=L_2$.
(b) Find the value of $k$ for which the lines meet, and the point where they meet.
(c) Describe the lines for every other $k$.`,
      S`$k=3$, meeting at $(3,3,1,1)$; for $k\ne3$ the lines are skew`,
      [S`(a) $1+2t=4+s$, $2+t=k$, $t=2+s$, $1=2+s$.`,
        S`(b) Equation 4: $s=-1$. Equation 3: $t=1$. Equation 1: $3=3$ ✓ (no condition). Equation 2: $k=2+1=3$.`,
        S`The point: $L_1(1)=(3,3,1,1)$ and $L_2(-1)=(4-1,3,2-1,2-1)=(3,3,1,1)$ ✓.`,
        S`(c) Equations 1, 3, 4 force $t=1$, $s=-1$ whatever $k$ is, so for $k\ne3$ there is no solution. The directions $(2,1,1,0)$ and $(1,0,1,1)$ are not parallel, so the lines are skew.`]),
    L3(S`The plane $\Pi$ in $\mathbb R^4$ passes through $A(1,0,1,2)$, $B(2,1,1,3)$ and $C(1,2,0,2)$.
(a) Write a vector equation of $\Pi$.
(b) Find every $a$ for which $(3,\ a+3,\ a^2,\ 4)$ lies on $\Pi$.
(c) Show that $(3,5,1,5)$ is not on $\Pi$.`,
      S`(a) $\vec x=(1,0,1,2)+s(1,1,0,1)+t(0,2,-1,0)$; (b) $a=-1$ or $a=\tfrac12$; (c) coordinate 4 would need $5=4$`,
      [S`(a) $\overrightarrow{AB}=(1,1,0,1)$, $\overrightarrow{AC}=(0,2,-1,0)$ (not parallel): $\vec x=(1,0,1,2)+s(1,1,0,1)+t(0,2,-1,0)=(1+s,\ s+2t,\ 1-t,\ 2+s)$.`,
        S`(b) Coordinate 1: $s=2$; coordinate 4: $2+2=4$ ✓. Coordinate 3: $1-t=a^2$, so $t=1-a^2$.`,
        S`Coordinate 2: $2+2(1-a^2)=a+3$, so $2a^2+a-1=(2a-1)(a+1)=0$: $a=\tfrac12$ or $a=-1$.`,
        S`Check $a=-1$: $(3,2,1,4)$ with $s=2$, $t=0$ ✓. $a=\tfrac12$: $(3,3.5,0.25,4)$ with $s=2$, $t=0.75$: $(3,\ 2+1.5,\ 0.25,\ 4)$ ✓.`,
        S`(c) Coordinate 1 forces $s=2$, and then coordinate 4 is $4\ne5$.`]),
  ],
  "1.3": [
    L3(S`(a) Find every $k$ for which $\vec p=(k,\ k-1,\ 2,\ k+1)$ and $\vec q=(k,3,1,2)$ have the same length.
(b) For each such $k$, find the unit vector in the direction of $\vec p$.
(c) Explain why no $k$ makes $\vec p$ a unit vector.`,
      S`(a) $k=\pm2$; (b) $\tfrac1{3\sqrt2}(2,1,2,3)$ and $\tfrac1{3\sqrt2}(-2,-3,2,-1)$; (c) $\|\vec p\|^2=3k^2+6\ge6$`,
      [S`(a) $\|\vec p\|^2=k^2+(k-1)^2+4+(k+1)^2=3k^2+6$ and $\|\vec q\|^2=k^2+9+1+4=k^2+14$.`,
        S`Lengths are never negative, so equal lengths $\Leftrightarrow$ equal squares: $3k^2+6=k^2+14\Rightarrow k^2=4\Rightarrow k=\pm2$.`,
        S`(b) $k=2$: $\vec p=(2,1,2,3)$, $\|\vec p\|=\sqrt{18}=3\sqrt2$, unit vector $\tfrac1{3\sqrt2}(2,1,2,3)$. $k=-2$: $\vec p=(-2,-3,2,-1)$, also length $3\sqrt2$: $\tfrac1{3\sqrt2}(-2,-3,2,-1)$.`,
        S`Check: $\|\vec q\|^2=4+14=18$ for both ✓.`,
        S`(c) A unit vector needs $3k^2+6=1$, i.e. $k^2=-\tfrac53$: impossible for real $k$.`]),
    L3(S`Let $\vec r=(t,t,2,1,1,1)$ in $\mathbb R^6$.
(a) Solve $\|\vec r\|=2t-1$. Check every root in the original equation.
(b) Solve $\|\vec r\|=|2t-1|$ and explain why the answer differs from (a).`,
      S`(a) $t=3$ only ($t=-1$ is extraneous); (b) $t=3$ or $t=-1$`,
      [S`(a) $\|\vec r\|^2=2t^2+4+1+1+1=2t^2+7$. Squaring $\sqrt{2t^2+7}=2t-1$: $2t^2+7=4t^2-4t+1$.`,
        S`$2t^2-4t-6=0\Rightarrow t^2-2t-3=(t-3)(t+1)=0$: $t=3$ or $t=-1$.`,
        S`Check $t=3$: $\|\vec r\|=\sqrt{25}=5$ and $2t-1=5$ ✓. Check $t=-1$: $\|\vec r\|=\sqrt9=3$ but $2t-1=-3$: a length cannot equal $-3$. Reject: it came from squaring.`,
        S`(b) $|2t-1|$ is never negative, and squaring gives the same quadratic, so both roots work: $t=3$ ($|5|=5$) and $t=-1$ ($|-3|=3$) ✓.`]),
  ],
  "1.4": [
    L3(S`Let $\vec u=(1,1,1,0,0)$ and $\vec v=(k,2,-1,3,3)$ in $\mathbb R^5$.
(a) Write $\cos\theta$ in terms of $k$.
(b) Find every $k$ for which the angle between $\vec u$ and $\vec v$ is $120^\circ$. Check each root.`,
      S`(a) $\cos\theta=\dfrac{k+1}{\sqrt3\sqrt{k^2+23}}$; (b) $k=-13$ only ($k=5$ gives $60^\circ$)`,
      [S`(a) $\vec u\cdot\vec v=k+2-1=k+1$, $\|\vec u\|=\sqrt3$, $\|\vec v\|=\sqrt{k^2+4+1+9+9}=\sqrt{k^2+23}$.`,
        S`(b) $\cos120^\circ=-\tfrac12$: $k+1=-\tfrac12\sqrt3\sqrt{k^2+23}$. The right side is negative, so a valid root needs $k+1\lt0$.`,
        S`Squaring: $4(k+1)^2=3(k^2+23)\Rightarrow4k^2+8k+4=3k^2+69\Rightarrow k^2+8k-65=(k+13)(k-5)=0$.`,
        S`$k=-13$: $\|\vec v\|=\sqrt{192}=8\sqrt3$, $\cos\theta=\frac{-12}{\sqrt3\cdot8\sqrt3}=-\tfrac12$ ✓ ($120^\circ$).`,
        S`$k=5$: $\|\vec v\|=\sqrt{48}=4\sqrt3$, $\cos\theta=\frac{6}{\sqrt3\cdot4\sqrt3}=\tfrac12$: that is $60^\circ$, so $k=5$ is extraneous.`]),
    L3(S`$\|\vec u\|=2$, $\|\vec v\|=3$ and $\|\vec u+\vec v\|=4$.
(a) Find $\vec u\cdot\vec v$ and the angle between $\vec u$ and $\vec v$.
(b) Find $t$ so that $\vec u+t\vec v$ is orthogonal to $\vec u$.
(c) Find $\|\vec u+t\vec v\|$ for that $t$, and check it with the Pythagorean theorem.`,
      S`(a) $\vec u\cdot\vec v=1.5$, $\theta\approx75.5^\circ$; (b) $t=-\tfrac83$; (c) $\sqrt{60}=2\sqrt{15}$`,
      [S`(a) $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$: $16=4+2\,\vec u\cdot\vec v+9$, so $\vec u\cdot\vec v=1.5$.`,
        S`$\cos\theta=\frac{1.5}{2\cdot3}=0.25$, $\theta\approx75.5^\circ$.`,
        S`(b) $\vec u\cdot(\vec u+t\vec v)=\|\vec u\|^2+t\,\vec u\cdot\vec v=4+1.5t=0\Rightarrow t=-\tfrac83$.`,
        S`(c) $\|\vec u+t\vec v\|^2=4+2t(1.5)+9t^2=4-8+64=60$, so the length is $\sqrt{60}=2\sqrt{15}$.`,
        S`Check: $t\vec v=(\vec u+t\vec v)-\vec u$ and the two parts are orthogonal, so by Pythagoras $\|t\vec v\|^2=60+4=64$. Directly: $\|t\vec v\|^2=\tfrac{64}9\cdot9=64$ ✓.`]),
  ],
  "1.5": [
    L3(S`A parallelepiped has edges $\vec a=(1,k,1)$, $\vec b=(2,1,0)$, $\vec c=(0,1,k)$.
(a) Show that $\vec a\cdot(\vec b\times\vec c)=-2k^2+k+2$.
(b) Find every $k$ for which the volume is 1.
(c) For $k=1$, find the volume of the tetrahedron with the same three edges.`,
      S`(b) $k=1,\ -\tfrac12,\ \tfrac32,\ -1$; (c) $\tfrac16$`,
      [S`(a) $\vec b\times\vec c=(1\cdot k-0\cdot1,\ 0\cdot0-2k,\ 2\cdot1-1\cdot0)=(k,-2k,2)$; $\vec a\cdot(\vec b\times\vec c)=k-2k^2+2$.`,
        S`(b) Volume $=|{-2k^2+k+2}|=1$ gives two equations. $-2k^2+k+2=1$: $2k^2-k-1=(2k+1)(k-1)=0$, $k=1$ or $k=-\tfrac12$.`,
        S`$-2k^2+k+2=-1$: $2k^2-k-3=(2k-3)(k+1)=0$, $k=\tfrac32$ or $k=-1$.`,
        S`Check $k=-1$: $-2-1+2=-1$, volume $|-1|=1$ ✓. Four values in all.`,
        S`(c) $k=1$: triple product $1$; the tetrahedron is $\tfrac16$ of the parallelepiped: $\tfrac16$.`],
      VF(scene3(2.6, { arrows: [a3([0, 0, 0], [1, 1, 1], { color: "blue", vl: "a" }), a3([0, 0, 0], [2, 1, 0], { color: "red", vl: "b" }), a3([0, 0, 0], [0, 1, 1], { color: "green", vl: "c" })] }), 4.2)),
    L3(S`Triangle $A(1,0,2)$, $B(2,1,k)$, $C(0,2,1)$.
(a) Show that $\overrightarrow{AB}\times\overrightarrow{AC}=(3-2k,\ 3-k,\ 3)$.
(b) Find every $k$ for which the area is $\tfrac32\sqrt3$.
(c) Find the $k$ that makes the area as small as possible, and that area (3 decimals).`,
      S`(b) $k=0$ or $k=\tfrac{18}5$; (c) $k=\tfrac95$, area $\tfrac12\sqrt{10.8}\approx1.643$`,
      [S`(a) $\overrightarrow{AB}=(1,1,k-2)$, $\overrightarrow{AC}=(-1,2,-1)$. Cross product: $(1(-1)-(k-2)2,\ (k-2)(-1)-1(-1),\ 1\cdot2-1(-1))=(3-2k,\ 3-k,\ 3)$.`,
        S`(b) Area $=\tfrac12\|\cdot\|$, and $\|\cdot\|^2=(3-2k)^2+(3-k)^2+9=5k^2-18k+27$.`,
        S`$\tfrac12\sqrt{5k^2-18k+27}=\tfrac32\sqrt3\Rightarrow5k^2-18k+27=27\Rightarrow k(5k-18)=0$: $k=0$ or $k=\tfrac{18}5$.`,
        S`(c) $5k^2-18k+27$ is smallest at $k=\frac{18}{10}=\tfrac95$, where it equals $16.2-32.4+27=10.8$. Area $\tfrac12\sqrt{10.8}\approx1.643$.`],
      VF(scene3(3, { segs: [seg3([[1, 0, 2], [2, 1, 0], [0, 2, 1], [1, 0, 2]], { color: "violet", w: 2 })], points: [pt3([1, 0, 2], "A"), pt3([2, 1, 0], "B (k = 0)"), pt3([0, 2, 1], "C")] }), 4.2)),
  ],
  "1.6": [
    L3(S`$L_1:\ \vec x=(1,0,2)+t(1,2,-1)$ and $L_2:\ \vec x=(3,k,1)+s(2,1,1)$.
(a) Find the value of $k$ for which the two lines lie in one plane. (Hint: $\overrightarrow{P_1P_2}$ must be orthogonal to $\vec d_1\times\vec d_2$.)
(b) Find the scalar equation of that plane.
(c) Find where the lines meet.`,
      S`(a) $k=3$; (b) $x_1-x_2-x_3=-1$; (c) $\left(\tfrac73,\tfrac83,\tfrac23\right)$`,
      [S`(a) $\vec d_1\times\vec d_2=(1,2,-1)\times(2,1,1)=(2+1,\ -2-1,\ 1-4)=(3,-3,-3)$. $\overrightarrow{P_1P_2}=(2,k,-1)$.`,
        S`Coplanar $\Leftrightarrow(2,k,-1)\cdot(3,-3,-3)=6-3k+3=0\Leftrightarrow k=3$.`,
        S`(b) Normal $\tfrac13(3,-3,-3)=(1,-1,-1)$ through $(1,0,2)$: $x_1-x_2-x_3=1-0-2=-1$. Check $P_2(3,3,1)$: $3-3-1=-1$ ✓.`,
        S`(c) $1+t=3+2s$, $2t=3+s$, $2-t=1+s$. The third gives $s=1-t$; the second: $2t=4-t$, $t=\tfrac43$, $s=-\tfrac13$. First: $\tfrac73=3-\tfrac23$ ✓.`,
        S`Point $L_1(\tfrac43)=(\tfrac73,\tfrac83,\tfrac23)$; it satisfies $\tfrac73-\tfrac83-\tfrac23=-1$ ✓.`],
      VF(scene3(4, { segs: [line3([1, 0, 2], [1, 2, -1], -1, 2.2, "violet", 2.2), line3([3, 3, 1], [2, 1, 1], -1.4, 0.6, "blue", 2.2)], points: [pt3([7 / 3, 8 / 3, 2 / 3], "X", { color: "red" })] }), 4.4)),
    L3(S`The plane $\Pi$ contains $P(2,1,0)$ and $Q(0,1,2)$ and is perpendicular to the plane $x_1-x_2+x_3=4$.
(a) Find the scalar equation of $\Pi$.
(b) Find a vector equation of the line where $\Pi$ meets $x_1-x_2+x_3=4$.`,
      S`(a) $x_1+2x_2+x_3=4$; (b) $\vec x=(4,0,0)+t(1,0,-1)$`,
      [S`(a) The normal $\vec n$ of $\Pi$ is orthogonal to $\overrightarrow{PQ}=(-2,0,2)$ (it lies in $\Pi$) and to $(1,-1,1)$ (the planes are perpendicular).`,
        S`$\vec n=(-2,0,2)\times(1,-1,1)=(0+2,\ 2+2,\ 2-0)=(2,4,2)$, use $(1,2,1)$. Through $P$: $x_1+2x_2+x_3=2+2+0=4$. Check $Q$: $0+2+2=4$ ✓.`,
        S`(b) Direction $(1,2,1)\times(1,-1,1)=(2+1,\ 1-1,\ -1-2)=(3,0,-3)$, use $(1,0,-1)$.`,
        S`A common point: subtract the equations: $3x_2=0$, so $x_2=0$ and $x_1+x_3=4$; take $(4,0,0)$. Check: $4=4$ in both ✓.`,
        S`Line: $\vec x=(4,0,0)+t(1,0,-1)$.`],
      VF(scene3(4, { segs: [line3([4, 0, 0], [1, 0, -1], -3, 0.5, "violet", 2.2)], points: [pt3([2, 1, 0], "P"), pt3([0, 1, 2], "Q")] }), 4.4)),
  ],
  "1.7": [
    L3(S`In $\mathbb R^4$, $U=(2,1,k,0)$ and $\ell$ is the line through $O$ with direction $\vec v=(1,1,1,1)$.
(a) Find $\operatorname{proj}_{\vec v}\vec u$ and the squared distance from $U$ to $\ell$ in terms of $k$.
(b) Find every $k$ for which that distance is $\sqrt5$.
(c) Which $k$ brings $U$ closest to $\ell$? Give that distance.`,
      S`(a) $\tfrac{3+k}4(1,1,1,1)$, $d^2=\tfrac{3k^2-6k+11}4$; (b) $k=3$ or $k=-1$; (c) $k=1$, $\sqrt2$`,
      [S`(a) $\vec u\cdot\vec v=3+k$, $\|\vec v\|^2=4$: $\operatorname{proj}_{\vec v}\vec u=\tfrac{3+k}4(1,1,1,1)$.`,
        S`$d^2=\|\operatorname{perp}\|^2=\|\vec u\|^2-\frac{(\vec u\cdot\vec v)^2}{\|\vec v\|^2}=(5+k^2)-\frac{(3+k)^2}4=\frac{3k^2-6k+11}4$.`,
        S`(b) $\frac{3k^2-6k+11}4=5\Rightarrow3k^2-6k-9=0\Rightarrow k^2-2k-3=(k-3)(k+1)=0$: $k=3$ or $k=-1$.`,
        S`Check $k=3$: $\operatorname{proj}=(1.5,1.5,1.5,1.5)$, $\operatorname{perp}=(0.5,-0.5,1.5,-1.5)$, $\|\operatorname{perp}\|^2=0.25+0.25+2.25+2.25=5$ ✓.`,
        S`(c) $3k^2-6k+11$ is smallest at $k=1$: $\frac{8}4=2$, distance $\sqrt2$.`]),
    L3(S`$P(1,k,2)$ is at distance 3 from the plane $2x_1-x_2+2x_3=3$.
(a) Find every $k$.
(b) For the positive $k$, find the foot of the perpendicular from $P$ to the plane.
(c) Find the reflection of $P$ in the plane, and check that it is also at distance 3.`,
      S`(a) $k=12$ or $k=-6$; (b) $(3,11,4)$; (c) $(5,10,6)$`,
      [S`(a) $\frac{|2(1)-k+2(2)-3|}{\sqrt{4+1+4}}=\frac{|3-k|}3=3\Rightarrow3-k=\pm9$: $k=-6$ or $k=12$.`,
        S`(b) $k=12$: $\vec n\cdot P-d=2-12+4-3=-9$. Foot $F=P-\frac{-9}{9}\vec n=P+\vec n=(1,12,2)+(2,-1,2)=(3,11,4)$.`,
        S`Check: $2(3)-11+2(4)=3$ ✓, and $\overrightarrow{PF}=(2,-1,2)\parallel\vec n$ with length 3 ✓.`,
        S`(c) $P'=P+2\vec n=(5,10,6)$. Distance: $\frac{|10-10+12-3|}3=\frac93=3$ ✓, on the other side ($+9$ against $-9$).`],
      VF(scene3(12, { segs: [seg3([[1, 12, 2], [5, 10, 6]], { color: "violet", w: 2, dash: true })], points: [pt3([1, 12, 2], "P"), pt3([3, 11, 4], "F", { color: "red" }), pt3([5, 10, 6], "P′", { color: "blue" })] }), 4.4)),
  ],
};
