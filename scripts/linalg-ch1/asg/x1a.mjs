// LINALG1 chapter 1 assignments — exam-length Hard Level question 12 (2026-12 upgrade): "find all values" with a
// quadratic, an area condition with a parameter, and a line-in-plane condition. Data used nowhere else; checked on load.
import { add, sc, dot, norm, cross } from "../bank/la.mjs";

const S = String.raw;
const must = (ok, msg) => { if (!ok) throw new Error(`x1a: ${msg}`); };
const close = (a, b) => Math.abs(a - b) < 1e-9;
const eqv = (a, b) => a.every((x, i) => close(x, b[i]));
const u = [1, 0, 2, 1], v = [0, 1, 1, -1], w = (c) => [c * c, c, 3, c * c - c];
must([1, -1.5].every((c) => eqv(add(sc(c * c, u), sc(c, v)), w(c))), "1.1");
const AB = (k) => [-1, k, 0], AC = [-1, 0, 2];
must([2, -2].every((k) => close(norm(cross(AB(k), AC)) / 2, Math.sqrt(6))) && close(2 / Math.sqrt(6), Math.abs(dot([2, 1, 1], [0, 0, 0]) - 2) / Math.sqrt(6)), "1.5");
must(dot([2, 1, -1], [1, -1, 1]) === 0 && dot([1, -1, 1], [1, 0, 2]) === 3 && dot(cross([2, 1, -1], [1, -1, 1]), [0, 1, 1]) === -6 && dot([2, 1, -1], [0, 1, 1]) === 0, "1.6");

export const X1A = {
  "1.1": S`12. Let \(\vec u=(1,0,2,1)\), \(\vec v=(0,1,1,-1)\) and \(\vec w=(c^2,\ c,\ 3,\ c^2-c)\) in \(\mathbb R^4\). (a) Find every \(c\) for which \(\vec w\) is a linear combination of \(\vec u\) and \(\vec v\). (b) For each such \(c\), write \(\vec w\) as a combination and check all four components. (c) Explain why, for every other \(c\), no choice of coefficients works.`,
  "1.5": S`12. Let \(A(1,0,0)\), \(B(0,k,0)\), \(C(0,0,2)\). (a) Find \(\overrightarrow{AB}\times\overrightarrow{AC}\) in terms of \(k\). (b) Find every \(k\) for which triangle \(ABC\) has area \(\sqrt6\). (c) For the positive such \(k\), find the volume of the tetrahedron \(OABC\) and use it to find the distance from \(O\) to the plane \(ABC\). (d) Check (c) with the scalar equation of the plane.`,
  "1.6": S`12. The line \(L:\ \vec x=(1,k,2)+t(2,1,-1)\) and the plane \(\Pi:\ x_1-x_2+x_3=3\). (a) Show that \(L\) is parallel to \(\Pi\) for every \(k\). (b) Find the \(k\) for which \(L\) lies in \(\Pi\), and for every other \(k\) the distance between \(L\) and \(\Pi\). (c) For that \(k\), find the scalar equation of the plane that contains \(L\) and is perpendicular to \(\Pi\), and check it.`,
};
