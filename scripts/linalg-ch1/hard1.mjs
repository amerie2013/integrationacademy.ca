// LINALG1 chapter 1 — exam-level Hard-level material (2026-12 upgrade): chained problems in ℝ⁴ and ℝ⁵, a parameter
// inside a norm or an angle condition (a quadratic after squaring), and "find all values" with the extraneous root
// rejected. Each H1k = { qs: [3 hard practice questions], item?: a new worked challenge }. Every value is checked.
import { q, num, choice, vec } from "./lib.mjs";
import { add, sub, sc, dot, norm, cross, deg } from "./bank/la.mjs";

const S = String.raw;
const must = (ok, msg) => { if (!ok) throw new Error(`hard1: ${msg}`); };
const close = (a, b) => Math.abs(a - b) < 1e-9;
const eqv = (a, b) => a.length === b.length && a.every((x, i) => close(x, b[i]));

// 1.1
const u11 = [1, 0, 1, 1], v11 = [0, 1, 1, 2];
must([2, -1].every((a) => eqv(add(sc(2, u11), sc(a, v11)), [2, a, a * a, 2 + 2 * a])), "1.1a");
const c3 = [[1, 0, 1, 2], [0, 1, 1, 1], [1, 1, 0, 1]];
must(eqv(add(add(sc(1, c3[0]), sc(2, c3[1])), sc(2, c3[2])), [3, 4, 3, 6]), "1.1b");
const A11 = [1, 0, 2, -1], B11 = [3, 4, 0, 1], G11 = [2, 1, 1, 2], C11 = sub(sub(sc(3, G11), A11), B11);
must(eqv(C11, [2, -1, 1, 6]), "1.1c");
// 1.2
const P12 = (t) => add([1, 0, 2, 1], sc(t, [1, 1, 0, 1])), Q12 = (s) => add([2, 3, 1, 1], sc(s, [1, -1, 1, 2]));
must(eqv(P12(2), Q12(1)) && eqv(P12(2), [3, 2, 2, 3]), "1.2a");
must([0, 1].every((k) => k * k === k), "1.2b");
const A12 = [1, 4, -2, 0, 3], B12 = [7, 1, 4, 3, 0];
must(eqv(add(A12, sc(2 / 3, sub(B12, A12))), [5, 2, 2, 2, 1]), "1.2c");
// 1.3
must([2, 4 / 3].every((a) => close(dot(sub([a, 1, a, 2], [1, a, 3, 0]), sub([a, 1, a, 2], [1, a, 3, 0])), 7)), "1.3a");
must(close(norm(sub([0, 0.75, 0, 0], [1, 2, 0, 3])), norm(sub([0, 0.75, 0, 0], [3, 0, 1, -1]))), "1.3b");
must(close(norm([1, 1, -1, 3]), 2 * norm([1, 0, 1, 1])), "1.3c");
const L13 = (t) => [1 + t, t, 2, -1 + t], Q13 = [3, 0, 1, -3];
must([3, -3].every((t) => close(norm(sub(L13(t), Q13)), 6)) && close(norm(sub(L13(0), Q13)), 3), "1.3 item");
// 1.4
must(close(+deg([1, 2, 0, 2, 4], [2, 1, 2, 0, -4]).toFixed(1), 118.7), "1.4a");
must(close(deg([1, 1, 1, 1], [1, 1, 1, -1]), 60) && close(deg([1, 1, 1, 1], [-1, -1, 1, -1]), 120), "1.4b");
must([1 / 3, -1].every((t) => close(9 * t * t + 6 * t + 4, 7)), "1.4c");
const u14 = [1, 0, 0, 0, 1], v14 = (k) => [k, 1, 1, 2, 1];
must(close(deg(u14, v14(1)), 60) && close(deg(u14, v14(-5)), 120), "1.4 item");
// 1.5
must(eqv(cross([1, 3, 0], [0, 1, 1]), [3, -1, 1]) && close(norm(cross([1, 3, 0], [0, 1, 1])), Math.sqrt(11)), "1.5a");
const box = (k) => dot([1, 1, k], cross([0, k, 1], [1, 0, 1]));
must([-1, 0, 1, 2].every((k) => Math.abs(box(k)) === 1) && box(3) === -5, "1.5b");
must(close(norm(cross(sub([2, 1, 3], [1, 0, 0]), [1, 2, 2])) / 3, Math.SQRT2), "1.5c");
// 1.6
const d16 = cross([1, 1, 1], [1, -1, 2]);
must(eqv(d16, [3, -1, -2]) && dot(d16, [1, 0, 2]) === -1, "1.6a");
must([1, -1].every((k) => close(Math.abs(dot([1, 0, 1], [1, k, 0])) / (norm([1, 0, 1]) * norm([1, k, 0])), 0.5)), "1.6b");
must(dot([2, -1, 3, 1], [1, 2, -1, 3]) === 0 && dot([2, -1, 3, 1], [1, 1, 1, 1]) === 5, "1.6c");
// 1.7
must([4, -5].every((k) => close(Math.abs(dot([k, 1, 0], [2, 1, 2])) / 3, 3)) && dot([-5, 1, 0], [2, 1, 2]) < 0, "1.7a");
must([5, -1].every((t) => close(Math.abs(2 * t - 4) / 3, 2)), "1.7b");
const Q17 = [3, 1, 4, 2], d17 = [1, 1, 1, 1], perp = sub(Q17, sc(dot(Q17, d17) / 4, d17));
must(close(norm(perp), Math.sqrt(5)), "1.7c");

export const H11 = {
  qs: [
    q("hard", S`Find every \(a\) for which \((2,a,a^2,2+2a)\) is a linear combination of \(\vec u=(1,0,1,1)\) and \(\vec v=(0,1,1,2)\). Enter the product of all such \(a\).`, num(-2),
      "Match coordinates 1 and 2 first: they fix both coefficients.", [S`\(x\vec u+y\vec v=(x,\ y,\ x+y,\ x+2y)\). Coordinates 1 and 2 force \(x=2\), \(y=a\).`, S`Coordinate 4: \(2+2a=2+2a\) always holds. Coordinate 3: \(2+a=a^2\), so \(a^2-a-2=(a-2)(a+1)=0\).`, S`\(a=2\) or \(a=-1\); product \(-2\).`], S`\(-2\)`),
    q("hard", S`\(x(1,0,1,2)+y(0,1,1,1)+z(1,1,0,1)=(3,4,3,6)\). Find \(z\).`, num(2),
      "Add the first three coordinate equations.", [S`Coordinates 1–3: \(x+z=3\), \(y+z=4\), \(x+y=3\). Adding: \(2(x+y+z)=10\), so \(x+y+z=5\).`, S`\(z=5-3=2\), \(x=1\), \(y=2\). Check coordinate 4: \(2(1)+2+2=6\) ✓.`], S`\(2\)`),
    q("hard", S`In \(\mathbb R^4\), triangle \(ABC\) has \(A(1,0,2,-1)\), \(B(3,4,0,1)\) and centroid \(G(2,1,1,2)\). Find \(C\).`, vec(2, -1, 1, 6),
      "The centroid is (A + B + C)/3.", [S`\(\vec c=3\vec g-\vec a-\vec b=(6,3,3,6)-(1,0,2,-1)-(3,4,0,1)\).`, S`\(=(2,-1,1,6)\). Check: \((1+3+2,\ 0+4-1,\ 2+0+1,\ -1+1+6)/3=(2,1,1,2)\) ✓.`], S`\((2,-1,1,6)\)`),
  ],
};

export const H12 = {
  qs: [
    q("hard", S`Find the point where \(L_1:\ (1,0,2,1)+t(1,1,0,1)\) and \(L_2:\ (2,3,1,1)+s(1,-1,1,2)\) meet in \(\mathbb R^4\).`, vec(3, 2, 2, 3),
      "Four equations, two unknowns: solve two, check the other two.", [S`\(1+t=2+s,\ t=3-s,\ 2=1+s,\ 1+t=1+2s\).`, S`Equation 3: \(s=1\); equation 2: \(t=2\). Check 1: \(3=3\) ✓; check 4: \(3=3\) ✓.`, S`Point \((3,2,2,3)\).`], S`\((3,2,2,3)\)`),
    q("hard", S`For which \(k\) does \((k,k^2,1)\) lie on the plane \(\vec x=(1,0,0)+s(1,1,0)+t(0,1,1)\)?`, choice(["k = 0 or k = 1", "k = 1 only", "k = 0 only", "no value of k"], 0),
      "Write the plane point as (1 + s, s + t, t).", [S`\(t=1\) (coordinate 3), \(s=k-1\) (coordinate 1).`, S`Coordinate 2: \(k^2=(k-1)+1=k\), so \(k(k-1)=0\).`, S`Both roots work: \(k=0\) gives \(s=-1\); \(k=1\) gives \(s=0\).`], S`\(k=0\) or \(k=1\)`),
    q("hard", S`\(P\) lies on segment \(AB\) with \(AP:PB=2:1\), where \(A(1,4,-2,0,3)\), \(B(7,1,4,3,0)\) in \(\mathbb R^5\). Find \(P\).`, vec(5, 2, 2, 2, 1),
      "P = A + ⅔(B − A).", [S`\(\vec{AB}=(6,-3,6,3,-3)\); \(\tfrac23\vec{AB}=(4,-2,4,2,-2)\).`, S`\(P=(1+4,\ 4-2,\ -2+4,\ 0+2,\ 3-2)=(5,2,2,2,1)\).`], S`\((5,2,2,2,1)\)`),
  ],
};

export const H13 = {
  item: ["Points of a line in ℝ⁴ at a given distance",
    S`The line \(L:\ \vec x=(1,0,2,-1)+t(1,1,0,1)\) lies in \(\mathbb R^4\) and \(Q=(3,0,1,-3)\). (a) Find every point of \(L\) at distance 6 from \(Q\). (b) Find the point of \(L\) closest to \(Q\) and that shortest distance.`,
    [S`A point of \(L\): \(P(t)=(1+t,\ t,\ 2,\ -1+t)\), so \(P-Q=(t-2,\ t,\ 1,\ t+2)\).`,
      S`\(\|P-Q\|^2=(t-2)^2+t^2+1+(t+2)^2=3t^2+9\).`,
      S`(a) \(3t^2+9=36\Rightarrow t^2=9\Rightarrow t=\pm3\): \(P(3)=(4,3,2,2)\), \(P(-3)=(-2,-3,2,-4)\). Check: \(P(3)-Q=(1,3,1,5)\), norm \(\sqrt{36}=6\) ✓.`,
      S`(b) \(3t^2+9\) is smallest at \(t=0\): \(P(0)=(1,0,2,-1)\), distance \(\sqrt9=3\). Check: \(P(0)-Q=(-2,0,1,2)\) is orthogonal to \((1,1,0,1)\): \(-2+0+0+2=0\) ✓.`],
    S`\((4,3,2,2)\) and \((-2,-3,2,-4)\); closest point \((1,0,2,-1)\) at distance 3`],
  qs: [
    q("hard", S`\(P=(a,1,a,2)\) and \(Q=(1,a,3,0)\) in \(\mathbb R^4\) are \(\sqrt7\) apart. Find the larger value of \(a\).`, num(2),
      "Square the distance: a quadratic in a.", [S`\(P-Q=(a-1,\ 1-a,\ a-3,\ 2)\); \(\|P-Q\|^2=2(a-1)^2+(a-3)^2+4=3a^2-10a+15\).`, S`\(3a^2-10a+15=7\Rightarrow3a^2-10a+8=(3a-4)(a-2)=0\).`, S`\(a=2\) or \(a=\tfrac43\); the larger is 2.`], S`\(2\)`),
    q("hard", S`Find the point of the \(x_2\)-axis of \(\mathbb R^4\) equidistant from \(A(1,2,0,3)\) and \(B(3,0,1,-1)\). Enter its \(x_2\)-coordinate.`, num(0.75),
      "Set the squared distances equal; the t² terms cancel.", [S`\(P=(0,t,0,0)\): \(\|P-A\|^2=1+(t-2)^2+0+9=t^2-4t+14\); \(\|P-B\|^2=9+t^2+1+1=t^2+11\).`, S`\(-4t+14=11\Rightarrow t=\tfrac34\).`], S`\(0.75\)`),
    q("hard", S`Find \(a\) with \(\|(a,1,-1,a+2)\|=2\,\|(1,0,a,1)\|\).`, num(1),
      "Square both sides.", [S`Left: \(a^2+1+1+(a+2)^2=2a^2+4a+6\). Right: \(4(1+a^2+1)=4a^2+8\).`, S`\(2a^2-4a+2=0\Rightarrow(a-1)^2=0\): one value. (Both sides are norms, so no root is lost or gained.)`], S`\(1\)`),
  ],
};

export const H14 = {
  item: ["An angle condition with an extraneous root",
    S`In \(\mathbb R^5\) let \(\vec u=(1,0,0,0,1)\) and \(\vec v=(k,1,1,2,1)\). Find every \(k\) for which the angle between \(\vec u\) and \(\vec v\) is \(60^\circ\).`,
    [S`\(\vec u\cdot\vec v=k+1\), \(\|\vec u\|=\sqrt2\), \(\|\vec v\|=\sqrt{k^2+7}\). The condition is \(k+1=\tfrac12\sqrt2\sqrt{k^2+7}\).`,
      S`Squaring: \((k+1)^2=\tfrac14\cdot2(k^2+7)\Rightarrow2k^2+4k+2=k^2+7\Rightarrow k^2+4k-5=(k-1)(k+5)=0\).`,
      S`Squaring loses the sign: the left side \(k+1\) must be positive. \(k=1\): \(\cos\theta=\frac{2}{\sqrt2\sqrt8}=\tfrac12\), \(\theta=60^\circ\) ✓.`,
      S`\(k=-5\): \(\cos\theta=\frac{-4}{\sqrt2\sqrt{32}}=-\tfrac12\), \(\theta=120^\circ\) — this root solves the squared equation only. Reject it.`],
    S`\(k=1\) only; \(k=-5\) is extraneous (it gives \(120^\circ\))`],
  qs: [
    q("hard", S`Find the angle (degrees, 1 decimal) between \((1,2,0,2,4)\) and \((2,1,2,0,-4)\) in \(\mathbb R^5\).`, num(118.7, 0.06),
      "Both norms are 5.", [S`\(\vec u\cdot\vec v=2+2+0+0-16=-12\); \(\|\vec u\|=\|\vec v\|=\sqrt{25}=5\).`, S`\(\cos\theta=-\tfrac{12}{25}\); \(\theta\approx118.7^\circ\) (obtuse, since the dot product is negative).`], S`\(118.7\)`),
    q("hard", S`The angle between \((1,1,1,1)\) and \((k,k,1,-1)\) is \(60^\circ\). Find \(k\).`, num(1),
      "Square, then check the sign of the dot product.", [S`\(\vec u\cdot\vec v=2k\), \(\|\vec u\|=2\), \(\|\vec v\|=\sqrt{2k^2+2}\): \(2k=\tfrac12\cdot2\sqrt{2k^2+2}\).`, S`Squaring: \(4k^2=2k^2+2\Rightarrow k=\pm1\).`, S`\(k=-1\) makes \(\vec u\cdot\vec v=-2\lt0\) (angle \(120^\circ\)): reject. \(k=1\).`], S`\(1\)`),
    q("hard", S`\(\|\vec u\|=2\), \(\|\vec v\|=3\) and the angle between them is \(60^\circ\). Find the negative \(t\) with \(\|\vec u+t\vec v\|=\sqrt7\).`, num(-1),
      "Expand ‖u + tv‖² with u·v = ‖u‖‖v‖cos 60°.", [S`\(\vec u\cdot\vec v=2\cdot3\cdot\tfrac12=3\). \(\|\vec u+t\vec v\|^2=4+2t(3)+9t^2\).`, S`\(9t^2+6t+4=7\Rightarrow3t^2+2t-1=(3t-1)(t+1)=0\).`, S`\(t=\tfrac13\) or \(t=-1\); the negative one is \(-1\).`], S`\(-1\)`),
  ],
};

export const H15 = {
  qs: [
    q("hard", S`The parallelogram with sides \((1,k,0)\) and \((0,1,1)\) has area \(\sqrt{11}\). Find the positive \(k\).`, num(3),
      "Area = ‖u × v‖.", [S`\((1,k,0)\times(0,1,1)=(k,\ -1,\ 1)\).`, S`\(\|(k,-1,1)\|^2=k^2+2=11\Rightarrow k=\pm3\). Positive: 3.`], S`\(3\)`),
    q("hard", S`The parallelepiped with edges \((1,1,k)\), \((0,k,1)\), \((1,0,1)\) has volume 1. Find the sum of all possible \(k\).`, num(2),
      "Volume = |u · (v × w)|: the absolute value gives two equations.", [S`\((0,k,1)\times(1,0,1)=(k,\ 1,\ -k)\); \((1,1,k)\cdot(k,1,-k)=-k^2+k+1\).`, S`\(-k^2+k+1=1\Rightarrow k(k-1)=0\Rightarrow k=0,1\).`, S`\(-k^2+k+1=-1\Rightarrow k^2-k-2=0\Rightarrow k=2,-1\).`, S`Four values; sum \(0+1+2-1=2\).`], S`\(2\)`),
    q("hard", S`Use a cross product to find the distance (3 decimals) from \(Q(2,1,3)\) to the line \((1,0,0)+t(1,2,2)\).`, num(1.414, 0.002),
      "Distance = ‖PQ × d‖ / ‖d‖: the parallelogram area over its base.", [S`\(\vec{PQ}=(1,1,3)\); \(\vec{PQ}\times\vec d=(1,1,3)\times(1,2,2)=(-4,1,1)\).`, S`\(\|(-4,1,1)\|=\sqrt{18}\), \(\|\vec d\|=3\): distance \(\frac{\sqrt{18}}3=\sqrt2\approx1.414\).`], S`\(1.414\)`),
  ],
};

export const H16 = {
  qs: [
    q("hard", S`The plane through \((1,0,2)\) perpendicular to the line where \(x_1+x_2+x_3=1\) meets \(x_1-x_2+2x_3=0\) is \(3x_1-x_2-2x_3=d\). Find \(d\).`, num(-1),
      "The line's direction is the cross product of the two normals.", [S`\(\vec d=(1,1,1)\times(1,-1,2)=(3,-1,-2)\): this is the new plane's normal.`, S`\(d=3(1)-0-2(2)=-1\).`], S`\(-1\)`),
    q("hard", S`The planes \(x_1+x_3=4\) and \(x_1+kx_2=1\) meet at \(60^\circ\). Find every \(k\).`, choice(["k = ±1", "k = 1 only", "k = ±√2", "no value of k"], 0),
      "cos θ = |n₁ · n₂| / (‖n₁‖‖n₂‖) — the absolute value keeps both roots.", [S`\(\vec n_1=(1,0,1)\), \(\vec n_2=(1,k,0)\): \(\frac{1}{\sqrt2\sqrt{1+k^2}}=\tfrac12\).`, S`\(2(1+k^2)=4\Rightarrow k^2=1\). Both \(k=\pm1\) give \(\cos\theta=\tfrac12\).`], S`\(k=\pm1\)`),
    q("hard", S`The line \((1,1,1,1)+t(1,2,a,3)\) lies in the hyperplane \(2x_1-x_2+3x_3+x_4=d\) of \(\mathbb R^4\). Find \(a\).`, num(-1),
      "The direction must be orthogonal to the normal.", [S`\(\vec n\cdot\vec d=2-2+3a+3=0\Rightarrow a=-1\).`, S`The point \((1,1,1,1)\) fixes \(d=2-1+3+1=5\).`], S`\(-1\)`),
  ],
};

export const H17 = {
  qs: [
    q("hard", S`The projection of \((k,1,0)\) onto \(\vec v=(2,1,2)\) has length 3 and points opposite to \(\vec v\). Find \(k\).`, num(-5),
      "Length |u · v|/‖v‖; the sign of u · v gives the direction.", [S`\(\frac{|2k+1|}{3}=3\Rightarrow2k+1=\pm9\Rightarrow k=4\) or \(k=-5\).`, S`Opposite to \(\vec v\) needs \(\vec u\cdot\vec v\lt0\): \(k=-5\) (\(2k+1=-9\)).`], S`\(-5\)`),
    q("hard", S`Find the point of the \(x_3\)-axis with negative \(x_3\)-coordinate at distance 2 from the plane \(x_1+2x_2+2x_3=4\).`, vec(0, 0, -1),
      "|n · P − d| / ‖n‖ = 2 gives two values.", [S`\(P=(0,0,t)\): \(\frac{|2t-4|}{3}=2\Rightarrow2t-4=\pm6\).`, S`\(t=5\) or \(t=-1\); the negative one gives \((0,0,-1)\).`], S`\((0,0,-1)\)`),
    q("hard", S`Find the distance (3 decimals) from \(Q(3,1,4,2)\) to the line through \(O\) with direction \((1,1,1,1)\) in \(\mathbb R^4\).`, num(2.236, 0.002),
      "Distance = ‖perp of OQ‖.", [S`\(\operatorname{proj}=\frac{10}{4}(1,1,1,1)=(2.5,2.5,2.5,2.5)\).`, S`\(\operatorname{perp}=(0.5,-1.5,1.5,-0.5)\); \(\|\operatorname{perp}\|^2=0.25+2.25+2.25+0.25=5\).`, S`Distance \(\sqrt5\approx2.236\).`], S`\(2.236\)`),
  ],
};
