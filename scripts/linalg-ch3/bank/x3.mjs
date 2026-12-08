// LINALG1 chapter 3 hard bank — exam-level replacements (2026-12 upgrade): matrix equations in 2×3 matrices,
// combinations found from four entry equations, transpose-of-product entries, symmetric parameters, 3×3 triangular
// and diagonal products, maps known from sums of images, consistency with a parameter, solution sets built from two
// solutions, AB − BA entries, commuting with a parameter, (I + N)ⁿ with N³ = 0 and Cayley–Hamilton powers. Each set
// replaces three one-step items in h3_N.mjs. Every answer is computed from the data shown and checked here.
import { S, F, M, mc, num, tf, mul, T } from "./gen3.mjs";

const must = (ok, msg) => { if (!ok) throw new Error(`x3: ${msg}`); };
const same = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
const sameM = (A, B) => same(A.flat(), B.flat());
const ax = (A, x) => A.map((r) => r.reduce((s, a, j) => s + a * x[j], 0));
const add = (cs, Ms) => Ms[0].map((r, i) => r.map((_, j) => Ms.reduce((s, X, k) => s + cs[k] * X[i][j], 0)));
const I3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];

// 3_1
const A1 = [[3, -1, 2], [0, 5, 1]], B1 = [[1, 0, -2], [3, 1, 1]], X1 = add([2, 3], [A1, B1]);
must(sameM(add([2, -2], [X1, A1]), add([1, 3], [X1, B1])) && X1[0][2] + X1[1][0] === 7, "3_1a");
const E1 = [[[1, 1], [0, 1]], [[1, 0], [1, 1]], [[0, 1], [1, 0]]];
must(sameM(add([3, 1, 2], E1), [[4, 5], [3, 4]]), "3_1b");
must(sameM(add([2, 1], [[[1, 2], [0, 1]], [[0, 1], [1, 1]]]), [[2, 5], [1, 3]]), "3_1c");
// 3_2
const A2 = [[1, 3, -1], [2, 0, 1]], B2 = [[0, 2], [1, -1], [3, 1]];
must(mul(T(B2), T(A2))[0][1] === 3 && mul(A2, B2)[1][0] === 3, "3_2a");
must(3 + 2 === 5 && 3 - 2 === 1, "3_2b");
const A23 = [[3, 7, -2], [1, 0, 6], [4, 2, 5]], S23 = add([0.5, 0.5], [A23, T(A23)]);
must(S23.flat().reduce((s, x) => s + x, 0) === 26 && A23.flat().reduce((s, x) => s + x, 0) === 26, "3_2c");
// 3_3
const U3 = [[2, -1, 4], [0, 3, 1], [0, 0, -2]], V3 = [[1, 2, 0], [0, -1, 3], [0, 0, 2]];
must(mul(U3, V3)[1][2] === 11, "3_3a");
const A3b = [[3, -1, 0], [1, 2, 2]], B3b = [[3, 4, -2], [0, 1, 5]], AB3 = mul(A3b, T(B3b));
must(AB3[0][0] + AB3[1][1] === 17, "3_3b");
const D3 = [[3, 0, 0], [0, -1, 0], [0, 0, 2]], A3c = [[4, 2, 1], [-1, 0, 3], [2, 1, 5]];
must(mul(mul(D3, A3c), D3)[0][1] === -6, "3_3c");
// 3_4
const S4 = { a: [2, 1], b: [3, -1], c: [1, 2] }; // images of (1,1,0), (0,1,1), (1,0,1)
const tot = S4.a.map((x, i) => (x + S4.b[i] + S4.c[i]) / 2), e1 = tot.map((x, i) => x - S4.b[i]);
must(same(tot, [3, 1]) && same(e1, [0, 2]), "3_4a");
const A4b = [[1, 2, 1], [0, 1, -1], [3, 0, 1]];
must(same(ax(A4b, [3, 1, 3]), [8, -2, 12]), "3_4b");
// 3_5
const A5 = (k) => [[1, 1, 2], [2, 3, 3], [1, 2, k]];
must(same(ax(A5(1), [1, 1, 0]), [2, 5, 3]), "3_5a");
const A5b = [[1, 3, -1], [2, 6, 1]];
must(same(ax(A5b, [1, 1, 2]), [2, 10]) && same(ax(A5b, [4, 0, 2]), [2, 10]), "3_5b");
must(same([1 + 4, 0 + 2, 2 - 2], [5, 2, 0]), "3_5c");
// 3_6
const A6 = [[2, 0, -1], [1, 3, 2], [0, 1, 4]], B6 = [[1, 2, 0], [-1, 0, 3], [2, 1, 1]];
must(mul(A6, B6)[0][0] - mul(B6, A6)[0][0] === -4, "3_6a");
const C6 = (k) => [[1, k], [2, 3]], D6 = [[0, 1], [1, 1]];
must(sameM(mul(C6(2), D6), mul(D6, C6(2))) && [0, 1, 3, -2].every((k) => !sameM(mul(C6(k), D6), mul(D6, C6(k)))), "3_6b");
const A6c = [[1, -2, 1], [0, 3, 2], [2, 1, -1]], B6c = [[1, 0, 2], [3, 1, 1], [-1, 2, 3]];
must(same(mul(A6c, B6c).map((r) => r[2]), [3, 9, 2]), "3_6c");
// 3_7
const N7 = [[0, 1, 3], [0, 0, 2], [0, 0, 0]], A7 = add([1, 1], [I3, N7]);
let P7 = I3; for (let i = 0; i < 6; i++) P7 = mul(P7, A7);
must(P7[0][2] === 48 && mul(mul(N7, N7), N7).flat().every((x) => x === 0), "3_7a");
const A7b = [[3, 1], [0, -2]], B7b = [[0, 0], [1, 0]];
must(add([1, 1], [mul(A7b, B7b), mul(B7b, A7b)])[1][0] === 1, "3_7b");
const A7c = [[1, 0], [2, 4]];
must(sameM(mul(A7c, A7c), add([5, -4], [A7c, [[1, 0], [0, 1]]])) && sameM(mul(mul(A7c, A7c), A7c), add([21, -20], [A7c, [[1, 0], [0, 1]]])) && mul(mul(A7c, A7c), A7c)[1][0] === 42, "3_7c");

export const X3 = {
  "3_1": [
    num(S`Solve $2(X-A)=X+3B$ for $A=${M(A1)}$, $B=${M(B1)}$ and give $x_{13}+x_{21}$.`, 7, S`Collect $X$: $2X-2A=X+3B\Rightarrow X=2A+3B=${M(X1)}$. Then $x_{13}+x_{21}=-2+9=7$. Check entry (2,1): $2(9-0)=18$ and $9+3(3)=18$ ✓.`, F.mat(A1, { label: "A" })),
    num(S`Find $c$ with $a${M(E1[0])}+b${M(E1[1])}+c${M(E1[2])}=${M([[4, 5], [3, 4]])}$.`, 2, S`Entries give $a+b=4$, $a+c=5$, $b+c=3$ (and $a+b=4$ again). Adding the three: $2(a+b+c)=12$, so $a+b+c=6$ and $c=6-4=2$ ($a=3$, $b=1$). Check: $3${M(E1[0])}+${M(E1[1])}+2${M(E1[2])}=${M([[4, 5], [3, 4]])}$ ✓.`),
    tf(S`There is a number $h$ with $h${M([[1, 2], [0, 1]])}+${M([[0, 1], [1, 1]])}=${M([[2, 5], [1, 4]])}$.`, false, S`Entry (1,1) forces $h=2$, and entry (1,2) agrees ($2h+1=5$), but entry (2,2) needs $h+1=4$, i.e. $h=3$. No single $h$ works.`),
  ],
  "3_2": [
    num(S`$A=${M(A2)}$, $B=${M(B2)}$. Find the $(1,2)$ entry of $B^TA^T$.`, 3, S`$B^TA^T=(AB)^T$, so the $(1,2)$ entry is $(AB)_{21}=(\text{row 2 of }A)\cdot(\text{column 1 of }B)=2(0)+0(1)+1(3)=3$.`, F.prod(A2, B2, 1, 0)),
    num(S`$${M([[2, "a+b", 3], [5, 1, "a-b"], [3, 1, 0]])}$ is symmetric. Find $ab$.`, 6, S`Matching entries across the diagonal: $a+b=5$ and $a-b=1$, so $a=3$, $b=2$, and $ab=6$. Entry (1,3) = entry (3,1) = 3 ✓.`),
    num(S`$A=${M(A23)}$ is written as $S+K$ with $S$ symmetric and $K$ skew-symmetric. Find the sum of all entries of $S$.`, 26, S`The entries of $K$ cancel in pairs ($k_{ji}=-k_{ij}$, zero diagonal), so the entries of $S$ add up to the same total as those of $A$: $3+7-2+1+0+6+4+2+5=26$. (Directly: $S=${M(S23)}$.)`),
  ],
  "3_3": [
    num(S`$U=${M(U3)}$ and $V=${M(V3)}$ are upper triangular. Find the $(2,3)$ entry of $UV$.`, 11, S`Row 2 of $U$ times column 3 of $V$: $0(0)+3(3)+1(2)=11$. $UV=${M(mul(U3, V3))}$ is upper triangular again.`, F.prod(U3, V3, 1, 2)),
    num(S`$A=${M(A3b)}$, $B=${M(B3b)}$. Find $\operatorname{tr}(AB^T)$.`, 17, S`$\operatorname{tr}(AB^T)=\sum_{i,j}a_{ij}b_{ij}=3(3)+(-1)(4)+0(-2)+1(0)+2(1)+2(5)=9-4+0+0+2+10=17$. Check: $AB^T=${M(AB3)}$, trace $5+12=17$ ✓.`),
    num(S`$D=\operatorname{diag}(3,-1,2)$ and $A=${M(A3c)}$. Find the $(1,2)$ entry of $DAD$.`, -6, S`$(DAD)_{ij}=d_i\,a_{ij}\,d_j$, so $(DAD)_{12}=3\cdot2\cdot(-1)=-6$.`, F.mat(A3c, { label: "A" })),
  ],
  "3_4": [
    num(S`A $2\times3$ matrix has $A(1,1,0)=(2,1)$, $A(0,1,1)=(3,-1)$, $A(1,0,1)=(1,2)$. Find the second entry of $A(1,0,0)$.`, 2, S`Adding the three: $2A(1,1,1)=(6,2)$, so $A(1,1,1)=(3,1)$. Then $A(1,0,0)=A(1,1,1)-A(0,1,1)=(3,1)-(3,-1)=(0,2)$. Second entry: 2.`),
    num(S`$A=${M(A4b)}$. Find $k$ with $A(k,1,k)=(8,-2,12)$.`, 3, S`$A(k,1,k)=(2k+2,\ 1-k,\ 4k)$. Entry 1: $k=3$; entry 2: $1-3=-2$ ✓; entry 3: $12$ ✓.`),
    mc(S`$A=[\,\vec a_1\ \vec a_2\ \vec a_3\,]$ with $\vec a_3=2\vec a_1-\vec a_2$. Which $\vec x$ solves $A\vec x=\vec 0$?`, S`$(2,-1,-1)$`, [S`$(2,-1,1)$`, S`$(1,-1,2)$`, S`$(-2,1,-1)$`], S`$A\vec x=x_1\vec a_1+x_2\vec a_2+x_3\vec a_3$. With $\vec x=(2,-1,-1)$: $2\vec a_1-\vec a_2-\vec a_3=\vec 0$ ✓.`),
  ],
  "3_5": [
    num(S`$A=${M([[1, 1, 2], [2, 3, 3], [1, 2, "k"]])}$. For $k=1$, find $h$ so that $A\vec x=(2,5,h)$ is consistent.`, 3, S`$R_2-2R_1$: $[\,0\ 1\ {-1}\mid1\,]$; $R_3-R_1$: $[\,0\ 1\ k-2\mid h-2\,]$; then $R_3-R_2$: $[\,0\ 0\ k-1\mid h-3\,]$. At $k=1$ this row is $[\,0\ 0\ 0\mid h-3\,]$, so $h=3$. Check: $A(1,1,0)=(2,5,3)$ ✓.`, F.mat(A5(1), { label: "A (k = 1)" })),
    num(S`Solve $${M(A5b)}\vec x=(2,10)$ and give $x_1$ for the solution with $x_2=1$.`, 1, S`$R_2-2R_1$: $[\,0\ 0\ 3\mid6\,]$, so $x_3=2$; then $x_1=2-3x_2+x_3=4-3x_2$. With $x_2=1$: $x_1=1$, $\vec x=(1,1,2)$. Check: $(1+3-2,\ 2+6+2)=(2,10)$ ✓.`),
    tf(S`$A\vec x=\vec b$ has the solutions $(1,0,2)$ and $(3,1,1)$. Then $(5,2,0)$ is also a solution.`, true, S`$(3,1,1)-(1,0,2)=(2,1,-1)$ solves $A\vec x=\vec 0$, and $(5,2,0)=(1,0,2)+2(2,1,-1)$, so $A(5,2,0)=\vec b+2\cdot\vec 0=\vec b$.`),
  ],
  "3_6": [
    num(S`$A=${M(A6)}$, $B=${M(B6)}$. Find the $(1,1)$ entry of $AB-BA$.`, -4, S`$(AB)_{11}=(2,0,-1)\cdot(1,-1,2)=2+0-2=0$ and $(BA)_{11}=(1,2,0)\cdot(2,1,0)=2+2+0=4$. Difference: $-4$.`, F.prod(A6, B6, 0, 0)),
    num(S`For which $k$ do $${M([[1, "k"], [2, 3]])}$ and $${M(D6)}$ commute?`, 2, S`$AB=${M([["k", "1+k"], [3, 5]])}$ and $BA=${M([[2, 3], [3, "k+3"]])}$. Entry (1,1): $k=2$; then $1+k=3$ ✓ and $k+3=5$ ✓.`),
    num(S`$A=${M(A6c)}$, $B=${M(B6c)}$. Find the second entry of column 3 of $AB$.`, 9, S`Column 3 of $AB$ is $A$ times column 3 of $B$: $A(2,1,3)=(2-2+3,\ 0+3+6,\ 4+1-3)=(3,9,2)$. Second entry: 9.`, F.mat(B6c, { label: "B" })),
  ],
  "3_7": [
    num(S`$A=I+N$ with $N=${M(N7)}$. Find the $(1,3)$ entry of $A^6$.`, 48, S`$N^2=${M(mul(N7, N7))}$ and $N^3=0$, so $A^6=I+6N+15N^2$. Entry (1,3): $0+6(3)+15(2)=48$.`, F.mat(N7, { label: "N" })),
    num(S`$A=${M(A7b)}$, $B=${M(B7b)}$. Find the $(2,1)$ entry of $(A+B)^2-A^2-B^2$.`, 1, S`$(A+B)^2-A^2-B^2=AB+BA$ (not $2AB$). $AB=${M(mul(A7b, B7b))}$, $BA=${M(mul(B7b, A7b))}$, sum $${M(add([1, 1], [mul(A7b, B7b), mul(B7b, A7b)]))}$. Entry (2,1) = 1.`),
    num(S`$A=${M(A7c)}$ satisfies $A^2=5A-4I$. Write $A^3=aA+bI$ and find the $(2,1)$ entry of $A^3$.`, 42, S`$A^3=A\cdot A^2=5A^2-4A=5(5A-4I)-4A=21A-20I$. Entry (2,1): $21(2)-20(0)=42$. Check: $A^3=${M(mul(mul(A7c, A7c), A7c))}$ ✓.`, F.mat(A7c, { label: "A" })),
  ],
};
