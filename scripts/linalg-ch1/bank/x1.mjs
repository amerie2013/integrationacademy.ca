// LINALG1 chapter 1 hard bank — exam-level replacements (2026-12 upgrade): parameters inside norms and angle
// conditions (quadratics, extraneous roots), "find all values", and ℝ⁴/ℝ⁵ work. Each set replaces three one-step
// items in h1_N.mjs. Every answer is computed or checked below; the data appear nowhere else in the course.
import { mc, num } from "./kit.mjs";
import { add, sub, sc, dot, norm, cross, deg } from "./la.mjs";
import { vdoc } from "../vecfig.mjs";

const S = String.raw;
const must = (ok, msg) => { if (!ok) throw new Error(`x1: ${msg}`); };
const close = (a, b) => Math.abs(a - b) < 1e-9;
const eqv = (a, b) => a.length === b.length && a.every((x, i) => close(x, b[i]));

must(eqv(add(sc(2, [1, 1, 0, 2]), sc(4, [0, 1, 1, 1])), [2, 6, 4, 8]) && eqv(add(sc(-3, [1, 1, 0, 2]), sc(9, [0, 1, 1, 1])), [-3, 6, 9, 3]), "1_1a");
must(eqv(add([2, 0, 4, -2], sc(1.5, sub([4, 2, 0, 2], [2, 0, 4, -2]))), [5, 3, -2, 4]), "1_1b");
must(eqv(add(add(sc(2, [1, 2, 0, 1]), sc(1, [2, 1, 1, 0])), sc(2, [0, 1, 1, 1])), [4, 7, 3, 4]), "1_1c");
must(eqv(add([1, 0, 1, 7], sc(2, [1, 1, 0, 1])), add([3, 1, 2, 7], sc(1, [0, 1, -1, 2]))), "1_2a");
must([2, -3].every((k) => k * k + k - 1 === 5), "1_2b");
must([1, -1 / 3].every((a) => close(dot(sub([a, 1, 2 * a, 0], [1, a, 0, 2]), sub([a, 1, 2 * a, 0], [1, a, 0, 2])), 8)), "1_3a");
must(close(norm([6, 6, 2, 2, 1]), 9) && close(norm([0, 0, 2, 2, 1]), 3), "1_3b");
const a14 = deg([2, 1, 0, -1, 3], [1, -2, 2, 1, 1]);
must(close(deg([1, 1, 1, 1], [15, 3, 2, 2]), 45) && close(deg([1, 1, 1, 1], [-1, 3, 2, 2]), 45), "1_4b");
must(close(4 - (-1) + 2.5 * -1 - 2.5 * 1, 0), "1_4c");
must(eqv(cross([1, 2, 2.5], [2, 0, 1]), [2, 4, -4]) && close(norm(cross([1, 2, 2.5], [2, 0, 1])) / 2, 3), "1_5a");
must(dot([1, 0, 2], cross([2, 1, 0], [0, 1, 1])) === 5, "1_5b");
const n15 = cross([1, 1, 0], [0, 1, 1]);
must(eqv(n15, [1, -1, 1]) && close(Math.abs(dot(sub([0, 1, 0], [1, 0, 2]), n15)) / norm(n15), 4 / Math.sqrt(3)), "1_5c");
must(dot([3, 1, -2], [2, 0, 3]) === 0 && dot([3, 1, -2], [1, -1, 1]) === 0, "1_6a");
must(eqv(add([1, 2, 0, 1], sc(3, [1, -1, 2, 0])), [4, -1, 6, 1]), "1_6c");
const q17 = [2, 0, 1, 3], d17 = [1, 2, 0, 2];
must(close(norm(sub(q17, sc(dot(q17, d17) / 9, d17))), Math.sqrt(62) / 3), "1_7b");
must(eqv(sc(dot([-11, 2, 1], [1, 2, -2]) / 9, [1, 2, -2]), [-1, -2, 2]), "1_7c");

export const X1 = {
  "1_1": [
    num(S`Find every $c$ for which $(c,\ 6,\ c^2,\ c+6)$ is a linear combination of $(1,1,0,2)$ and $(0,1,1,1)$. Enter the sum of all such $c$.`, -1,
      S`$x(1,1,0,2)+y(0,1,1,1)=(x,\ x+y,\ y,\ 2x+y)$. Coordinates 1 and 3: $x=c$, $y=c^2$. Coordinate 2: $c+c^2=6$, so $(c-2)(c+3)=0$. Coordinate 4: $2c+c^2=c+6$ is the same equation ✓. $c=2$: $(2,6,4,8)=2(1,1,0,2)+4(0,1,1,1)$ ✓; $c=-3$: $(-3,6,9,3)$ ✓. Sum $-1$.`),
    num(S`In $\mathbb R^4$, $P$ lies on line $AB$ beyond $B$ with $AP=3\,PB$, where $A(2,0,4,-2)$ and $B(4,2,0,2)$. Find the third component of $P$.`, -2,
      S`$AP=AB+BP=3BP$ gives $BP=\tfrac12AB$, so $\vec p=\vec a+\tfrac32\overrightarrow{AB}=(2,0,4,-2)+\tfrac32(2,2,-4,4)=(5,3,-2,4)$.`),
    num(S`$x(1,2,0,1)+y(2,1,1,0)+z(0,1,1,1)=(4,7,3,4)$. Find $x+y+z$.`, 5,
      S`$x+2y=4$, $2x+y+z=7$, $y+z=3$, $x+z=4$. From the first and last: $x=4-2y$, $z=2y$; then $3y=3$: $y=1$, $z=2$, $x=2$. Check equation 2: $4+1+2=7$ ✓. Sum 5.`),
  ],
  "1_2": [
    num(S`The lines $(1,0,1,k)+t(1,1,0,1)$ and $(3,1,2,7)+s(0,1,-1,2)$ in $\mathbb R^4$ meet. Find $k$.`, 7,
      S`Coordinate 1: $1+t=3$, $t=2$. Coordinate 2: $t=1+s$, $s=1$. Coordinate 3: $1=2-s$ ✓. Coordinate 4: $k+t=7+2s$, so $k+2=9$, $k=7$. Meeting point $(3,2,1,9)$.`),
    num(S`$(k,\ k^2,\ 5)$ lies on the plane $\vec x=(1,0,0)+s(0,1,1)+t(1,0,1)$ for two values of $k$. Find their product.`, -6,
      S`The plane's points are $(1+t,\ s,\ s+t)$: $t=k-1$, $s=k^2$, and $k^2+k-1=5$, so $k^2+k-6=(k-2)(k+3)=0$. Product $-6$.`),
    mc(S`Classify $L_1:\ (1,2,0,1)+t(1,0,1,1)$ and $L_2:\ (2,2,1,3)+s(2,0,2,2)$ in $\mathbb R^4$.`, "parallel and distinct", ["the same line", "intersecting", "skew"],
      S`$(2,0,2,2)=2(1,0,1,1)$: parallel. Is $(2,2,1,3)$ on $L_1$? Coordinate 1 needs $t=1$, giving $(2,2,1,2)\ne(2,2,1,3)$. So parallel and distinct.`),
  ],
  "1_3": [
    num(S`The points $(a,1,2a,0)$ and $(1,a,0,2)$ in $\mathbb R^4$ are $\sqrt8$ apart. Find the positive value of $a$.`, 1,
      S`Difference $(a-1,\ 1-a,\ 2a,\ -2)$: squared length $2(a-1)^2+4a^2+4=6a^2-4a+6=8$, so $3a^2-2a-1=(3a+1)(a-1)=0$. $a=1$ or $a=-\tfrac13$; positive: 1.`),
    num(S`Solve $\|(t,t,2,2,1)\|=2t-3$.`, 6,
      S`Square: $2t^2+9=4t^2-12t+9$, so $2t^2-12t=0$: $t=0$ or $t=6$. $t=0$ gives $\sqrt9=3$ but $2t-3=-3$: extraneous. $t=6$: $\sqrt{81}=9=2(6)-3$ ✓.`),
    mc(S`How many points of the line $(1,1,1,1)+t(1,0,-1,0)$ in $\mathbb R^4$ are at distance 1 from the origin?`, "none", ["one", "two", "infinitely many"],
      S`$\|\vec x\|^2=(1+t)^2+1+(1-t)^2+1=2t^2+4\ge4$, so every point is at least 2 from $O$.`),
  ],
  "1_4": [
    num(S`Find the angle in degrees between $(2,1,0,-1,3)$ and $(1,-2,2,1,1)$ in $\mathbb R^5$ (1 decimal).`, Math.round(a14 * 10) / 10,
      S`Dot product $2-2+0-1+3=2$; norms $\sqrt{15}$ and $\sqrt{11}$. $\cos\theta=\frac{2}{\sqrt{165}}\approx0.156$, $\theta\approx${(Math.round(a14 * 10) / 10).toFixed(1)}^\circ$.`, undefined, 0.06),
    num(S`The angle between $(1,1,1,1)$ and $(k,3,2,2)$ is $45^\circ$. Find the sum of all such $k$.`, 14,
      S`$\vec u\cdot\vec v=k+7$, $\|\vec u\|=2$, $\|\vec v\|=\sqrt{k^2+17}$: $k+7=\sqrt2\sqrt{k^2+17}$. Square: $k^2+14k+49=2k^2+34$, $k^2-14k-15=(k-15)(k+1)=0$. Both make $k+7\gt0$, so both are valid: $15+(-1)=14$.`),
    num(S`$\|\vec u\|=2$, $\|\vec v\|=1$ and the angle between them is $120^\circ$. Find $t$ with $(\vec u+t\vec v)\perp(\vec u-\vec v)$.`, 2.5,
      S`$\vec u\cdot\vec v=2\cdot1\cdot(-\tfrac12)=-1$. $(\vec u+t\vec v)\cdot(\vec u-\vec v)=4-(-1)+t(-1)-t=5-2t=0$, so $t=2.5$.`,
      vdoc({ view: { xmin: -1, xmax: 2.6, ymin: -0.5, ymax: 1.3 }, grid: false, arrows: [{ from: [0, 0], to: [2, 0], vl: "u", off: 14 }, { from: [0, 0], to: [-0.5, 0.866], color: "red", vl: "v", off: -14 }], texts: [{ x: 0.35, y: 0.3, t: "120°" }] })),
  ],
  "1_5": [
    num(S`The triangle with vertices $O$, $(1,2,k)$ and $(2,0,1)$ has area 3. Find the positive $k$.`, 2.5,
      S`$(1,2,k)\times(2,0,1)=(2,\ 2k-1,\ -4)$. Area $\tfrac12\sqrt{4+(2k-1)^2+16}=3$ gives $(2k-1)^2=16$: $k=2.5$ or $k=-1.5$.`),
    num(S`The parallelepiped with edges $(1,0,k)$, $(k,1,0)$, $(0,1,1)$ has volume 5. Find the positive $k$.`, 2,
      S`$(k,1,0)\times(0,1,1)=(1,-k,k)$; $(1,0,k)\cdot(1,-k,k)=1+k^2$. $|1+k^2|=5$ gives $k=\pm2$; positive: 2.`),
    num(S`Find the distance between the skew lines $(1,0,2)+t(1,1,0)$ and $(0,1,0)+s(0,1,1)$ (3 decimals).`, 4 / Math.sqrt(3),
      S`$\vec n=(1,1,0)\times(0,1,1)=(1,-1,1)$. $\overrightarrow{P_1P_2}=(-1,1,-2)$, $\overrightarrow{P_1P_2}\cdot\vec n=-4$. Distance $\frac{4}{\sqrt3}\approx2.309$.`, undefined, 0.002),
  ],
  "1_6": [
    num(S`The plane through the origin containing the line where $x_1+x_2=2$ and $x_2+x_3=3$ meet is $3x_1+bx_2-2x_3=0$. Find $b$.`, 1,
      S`Line direction $(1,1,0)\times(0,1,1)=(1,-1,1)$, point $(2,0,3)$. Normal $\perp(1,-1,1)$ and $\perp(2,0,3)$: $(1,-1,1)\times(2,0,3)=(-3,-1,2)$, i.e. $3x_1+x_2-2x_3=0$. Check $(2,0,3)$: $6-6=0$ ✓. $b=1$.`),
    num(S`The planes $x_1+x_2=1$ and $x_2+kx_3=2$ meet at $60^\circ$. Find the positive $k$.`, 1,
      S`$\cos60^\circ=\frac{|(1,1,0)\cdot(0,1,k)|}{\sqrt2\sqrt{1+k^2}}=\frac1{\sqrt2\sqrt{1+k^2}}=\tfrac12$, so $1+k^2=2$, $k=\pm1$.`),
    num(S`The line $(1,2,0,1)+t(1,-1,2,0)$ meets the hyperplane $x_1+x_2+x_3+x_4=10$ of $\mathbb R^4$. Find the third component of the meeting point.`, 6,
      S`$(1+t)+(2-t)+2t+1=4+2t=10$: $t=3$, point $(4,-1,6,1)$.`),
  ],
  "1_7": [
    num(S`$(k,0,1)$ is at distance 2 from the plane $x_1-2x_2+2x_3=5$. Find the sum of all such $k$.`, 6,
      S`$\frac{|k+2-5|}{3}=2$: $|k-3|=6$, $k=9$ or $k=-3$. Sum 6.`),
    num(S`Find the distance from $Q(2,0,1,3)$ to the line through $O$ with direction $(1,2,0,2)$ in $\mathbb R^4$ (3 decimals).`, Math.sqrt(62) / 3,
      S`$\vec q\cdot\vec d=8$, $\|\vec d\|^2=9$, $\|\vec q\|^2=14$. $\|\operatorname{perp}\|^2=14-\frac{64}9=\frac{62}9$: distance $\frac{\sqrt{62}}3\approx2.625$.`, undefined, 0.002),
    num(S`$\operatorname{proj}_{(1,2,-2)}(k,2,1)=-(1,2,-2)$. Find $k$.`, -11,
      S`$\operatorname{proj}=\frac{k+4-2}{9}(1,2,-2)$, so $\frac{k+2}9=-1$: $k=-11$.`),
  ],
};
