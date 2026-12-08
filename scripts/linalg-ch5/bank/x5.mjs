// LINALG1 chapter 5 hard bank — exam-level replacements (2026-12 upgrade): parameter subspace tests, consistency
// conditions, "vectors of the form …" with dependent spanning sets, pruning by pivot columns, dimension with a
// parameter, 4-D orthogonal coordinates, membership in Col/Row/Null of rank-deficient matrices, and Null Aᵀ with
// dimension reasoning from f: ℝⁿ → ℝᵐ. Each set replaces weaker items in h5_N.mjs; answers are computed and checked.
import { S, F, mc, num, tf, ms, dimSpanQ, indepQ, orthoCoordQ, colMemberQ, rowMemberQ, nullVecQ, am } from "./gen5.mjs";
import { stepsLine } from "./la.mjs";
import { matSvg } from "../ws/fig2.mjs";
import { info, T, coords, mulv, vt } from "../xk5.mjs";

const must = (ok, msg) => { if (!ok) throw new Error(`x5: ${msg}`); };

// 5.2
must(coords([[1, 0, 1, 1], [0, 1, 1, 2], [1, 1, 0, 1]], [3, 2, 2, 4]).join() === "1.5,0.5,1.5", "5.2 h");
const N52 = [[1, 2, 0, 1], [0, 1, 1, -1], [1, 3, 2, 1]];
must(info(N52).rank === 3, "5.2 null");
// 5.3
const F53 = [[1, 1, 2, 0], [1, 0, 1, 1], [2, -1, 1, 3]];
must(info(T(F53)).rank === 2, "5.3 form");
const P53 = [[1, -1, 2, 0], [0, 1, 1, 1], [2, -1, 5, 1], [1, 0, 3, 1]];
must(info(T(P53)).piv.join() === "0,1", "5.3 prune");
const D53 = [[1, 2, 0, 1], [0, 1, 1, 1], [1, 0, 1, 2], [2, 1, 0, 2]];
must(info(T(D53)).rank === 3, "5.3 dep");
// 5.4
const V54 = [[1, 2, 0, 1], [0, 1, 1, 2], [1, 3, 1, 3], [2, 3, -1, 0], [1, 1, 1, 1]];
must(info(T(V54)).rank === 3, "5.4 dim");
must(info([[1, 1, 1, 1], [1, 2, 3, 4], [2, 3, 4, 5]]).rank === 2 && info([[1, 1, 1, 1], [1, 2, 3, 4], [2, 3, 4, 6]]).rank === 3, "5.4 k");
// 5.5
const O55 = [[1, 1, 0, 0], [1, -1, 1, 1], [1, -1, -1, -1]];
must(coords(O55, [4, 0, 4, 4]).join() === "2,3,-1", "5.5");
// 5.6
const A56 = [[1, 2, 0, 1], [2, 4, 1, 3], [1, 2, 1, 2], [0, 0, 1, 1]], I56 = info(A56);
must(I56.rank === 2 && I56.rows.map(vt).join() === "(1,2,0,1),(0,0,1,1)", "5.6");
must(mulv(A56, [-3, 1, -1, 1]).every((x) => x === 0), "5.6 null");
// 5.7
const A57 = [[1, 2, 1], [0, 1, 1], [1, 3, 2], [2, 5, 3]], J57 = info(T(A57));
must(info(A57).rank === 2 && J57.nul.map(vt).join() === "(-1,-1,1,0),(-2,-1,0,1)", "5.7");

export const X5 = {
  "5_1": [
    num(S`For which $k$ is $W=\{(a,b,c)\in\mathbb R^3:\ a+kb=k-2,\ \ c=(k-2)ab\}$ a subspace?`, 2,
      S`$\vec 0\in W$ needs $k-2=0$. With $k=2$: $W=\{a+2b=0,\ c=0\}$, a homogeneous linear system, so a subspace. Any other $k$ misses $\vec 0$.`),
    mc("Which of these is a subspace of ℝ⁴?", S`$\{(a+2b,\ b,\ a-b,\ 0): a,b\in\mathbb R\}$`,
      [S`$\{(a,\ b,\ ab,\ 0): a,b\in\mathbb R\}$`, S`$\{(a,\ 1+b,\ b,\ a): a,b\in\mathbb R\}$`, S`$\{(a,b,c,d): a\le b\le c\}$`],
      S`The first is $a(1,0,1,0)+b(2,1,-1,0)$, a span. $ab$ is not linear ($(1,1,1,0)$ doubled is $(2,2,2,0)\ne(2,2,4,0)$); $1+b$ misses $\vec 0$; the inequalities fail for $-1$ times a vector.`),
    num(S`$S$ is a subspace of $\mathbb R^3$ containing $(1,1,2)$ and $(2,1,3)$. Find $x$ so that $(4,1,x)$ must be in $S$.`, 5,
      S`$a(1,1,2)+b(2,1,3)=(4,1,x)$: $a+2b=4$, $a+b=1$ give $b=3$, $a=-2$; $x=-4+9=5$. Closure puts $(4,1,5)$ in $S$.`),
    tf(S`$\{\vec x\in\mathbb R^3: x_1x_2\ge0\}$ is closed under scalar multiplication but is not a subspace.`, true,
      S`$(cx_1)(cx_2)=c^2x_1x_2\ge0$, so scaling is fine. But $(1,0,0)$ and $(0,-1,0)$ are in it and their sum $(1,-1,0)$ has $x_1x_2=-1$: not closed under addition.`),
  ],
  "5_2": [
    num(S`For which $h$ is $(3,h,2,4)$ in $\operatorname{Span}\{(1,0,1,1),(0,1,1,2),(1,1,0,1)\}$? (Decimal if needed.)`, 2,
      S`Entries 1, 3, 4: $c_1+c_3=3$, $c_1+c_2=2$, $c_1+2c_2+c_3=4$. Entry 4 minus entry 1: $2c_2=1$, $c_2=0.5$, $c_1=1.5$, $c_3=1.5$. Entry 2: $h=c_2+c_3=2$.`),
    num(S`$A$ has columns $(1,1,2)$, $(2,3,5)$, $(1,2,3)$. $A\vec x=(1,2,b_3)$ is consistent. Find $b_3$.`, 3,
      `${stepsLine([[1, 2, 1, 1], [1, 3, 2, 2], [2, 5, 3, 3]])} With $b_3=3$ the last row is zero (with $b_3$ general it reads $0=b_3-3$) (in general the condition is $b_3=b_1+b_2$: Col A is the plane $x_3=x_1+x_2$).`),
    nullVecQ(N52, 0),
    ms(S`Which vectors lie in $\operatorname{Span}\{(1,0,2,1),(0,1,-1,1)\}$?`, [S`$(2,3,1,5)$`, S`$(1,1,1,2)$`, S`$(1,1,2,2)$`, S`$(0,0,0,0)$`], [0, 1, 3],
      S`$a(1,0,2,1)+b(0,1,-1,1)=(a,\ b,\ 2a-b,\ a+b)$: entries 1, 2 fix $a,b$. $(2,3,1,5)$: $4-3=1$ ✓, $5$ ✓. $(1,1,1,2)$ ✓. $(1,1,2,2)$: $2-1=1\ne2$ ✗. $\vec 0$ is in every span.`),
  ],
  "5_3": [
    dimSpanQ(F53, matSvg(T(F53), [], false), S`How many vectors are in a basis of $\{(a+b+2c,\ \ a-c,\ \ 2a+b+c,\ \ b+3c): a,b,c\in\mathbb R\}$?`),
    num(S`Keep the pivot columns of $[\vec v_1\ \vec v_2\ \vec v_3\ \vec v_4]$ for $\vec v_1=(1,-1,2,0)$, $\vec v_2=(0,1,1,1)$, $\vec v_3=(2,-1,5,1)$, $\vec v_4=(1,0,3,1)$. The basis is $\{\vec v_1,\vec v_2\}$; write $\vec v_3=c_1\vec v_1+c_2\vec v_2$ and give $c_1$.`, 2,
      `${stepsLine(T(P53), { aug: false })} Pivots in columns 1, 2. RREF column 3 is (2, 1, 0, 0): $\\vec v_3=2\\vec v_1+\\vec v_2$; column 4 is (1, 1, 0, 0): $\\vec v_4=\\vec v_1+\\vec v_2$.`, matSvg(info(T(P53)).R, [[0, 0], [1, 1]], false)),
    indepQ(D53),
    num(S`$\{(a+b+2c,\ a-c,\ 2a+b+c,\ b+3c)\}$ is spanned by $\vec u_1=(1,1,2,0)$, $\vec u_2=(1,0,1,1)$, $\vec u_3=(2,-1,1,3)$. Write $\vec u_3=c_1\vec u_1+c_2\vec u_2$ and give $c_2$.`, 3,
      `${stepsLine(T(F53), { aug: false })} RREF column 3 is (−1, 3, 0, 0): $\\vec u_3=-\\vec u_1+3\\vec u_2$. Check: $-(1,1,2,0)+3(1,0,1,1)=(2,-1,1,3)$ ✓.`),
  ],
  "5_4": [
    dimSpanQ(V54, undefined, S`Find $\dim\operatorname{Span}\{${V54.map(vt).join(",")}\}$.`),
    num(S`For which $k$ is the solution space of $x_1+x_2+x_3+x_4=0$, $x_1+2x_2+3x_3+4x_4=0$, $2x_1+3x_2+4x_3+kx_4=0$ of dimension 2?`, 5,
      S`Dimension 2 means rank 2. $R_3-R_1-R_2=(0,0,0,k-5)$: the third equation is redundant exactly when $k=5$; otherwise rank 3 and dimension 1.`),
    num(S`$U$ and $W$ are 4-dimensional subspaces of $\mathbb R^6$. What is the smallest possible $\dim(U\cap W)$?`, 2,
      S`$\dim(U+W)\le6$ and $\dim(U\cap W)=\dim U+\dim W-\dim(U+W)\ge4+4-6=2$. It is reached, e.g. $U=\operatorname{Span}\{\vec e_1,\dots,\vec e_4\}$, $W=\operatorname{Span}\{\vec e_3,\dots,\vec e_6\}$.`),
    num(S`Find $\dim\{\vec x\in\mathbb R^6:\ x_1=x_2=x_3,\ \ x_4+x_5+x_6=0\}$.`, 3,
      S`Three independent equations: $x_1-x_2=0$, $x_2-x_3=0$, $x_4+x_5+x_6=0$ (pivots in different columns). Dimension $6-3=3$; e.g. basis $(1,1,1,0,0,0)$, $(0,0,0,-1,1,0)$, $(0,0,0,-1,0,1)$.`),
  ],
  "5_5": [
    orthoCoordQ(O55, [4, 0, 4, 4], 1),
    num(S`Find $a$ so that $(a,b,1,1)$ is orthogonal to both $(1,1,1,1)$ and $(1,-1,1,-1)$.`, -1,
      S`$a+b+2=0$ and $a-b+1-1=0$. The second gives $a=b$, then $2a=-2$: $a=-1$ (vector $(-1,-1,1,1)$).`),
    num(S`$\vec v_1=(1,2,2)$ and $\vec v_2=(2,1,-2)$ are orthogonal and $\vec x=2\vec v_1-\vec v_2$. Find $\|\vec x\|^2$ without computing $\vec x$.`, 45,
      S`Orthogonal: $\|\vec x\|^2=2^2\|\vec v_1\|^2+(-1)^2\|\vec v_2\|^2=4\cdot9+1\cdot9=45$. Check: $\vec x=(0,3,6)$, $0+9+36=45$ ✓.`),
    mc("An orthonormal basis of the plane x₁ + x₂ + x₃ = 0 is:", S`$\{\tfrac1{\sqrt2}(1,-1,0),\ \tfrac1{\sqrt6}(1,1,-2)\}$`,
      [S`$\{\tfrac1{\sqrt2}(1,-1,0),\ \tfrac1{\sqrt2}(1,0,-1)\}$`, S`$\{(1,-1,0),\ (1,1,-2)\}$`, S`$\{\tfrac1{\sqrt3}(1,1,1),\ \tfrac1{\sqrt2}(1,-1,0)\}$`],
      S`Both vectors of the first set lie in the plane, are orthogonal ($1-1+0=0$) and have length 1. The second pair is not orthogonal (dot $\tfrac12$), the third is not unit, the fourth has $(1,1,1)$ outside the plane.`),
  ],
  "5_6": [
    colMemberQ(A56, [1, 1, 1, 1], matSvg(A56, [], false)),
    rowMemberQ(A56, [2, 4, -1, 1]),
    num(S`For which $h$ is $(1,h,2,1)$ in $\operatorname{Col}A$ for $A=${am(A56, false)}$?`, 3,
      `${stepsLine(A56, { aug: false })} Pivot columns 1, 3: Col A = Span{(1,2,1,0), (0,1,1,1)}. $c_1(1,2,1,0)+c_2(0,1,1,1)$: entries 1, 4 give $c_1=c_2=1$; entry 3: $2$ ✓; $h=2+1=3$.`, matSvg(I56.R, [[0, 0], [1, 2]], false)),
    num(S`The vector $(a,1,-1,1)$ is in $\operatorname{Null}A$ for $A=${am(A56, false)}$. Find $a$.`, -3,
      `${stepsLine(A56, { aug: false })} $x_1=-2x_2-x_4$, $x_3=-x_4$. With $x_2=1$, $x_4=1$: $x_3=-1$ ✓ and $a=-2-1=-3$.`),
  ],
  "5_7": [
    num(S`$f:\mathbb R^6\to\mathbb R^9$, $f(\vec x)=A\vec x$, has $\dim\operatorname{Null}A=1$. Find $\dim\operatorname{Null}A^T$.`, 4,
      S`$A$ is $9\times6$; $\operatorname{rank}A=6-1=5$; $A^T$ is $6\times9$, so $\dim\operatorname{Null}A^T=9-5=4$.`),
    num(S`$A$ is $7\times4$ and $\dim\operatorname{Null}A^T=4$. Find $\dim\operatorname{Null}A$.`, 1,
      S`$\operatorname{rank}A=7-4=3$, so $\dim\operatorname{Null}A=4-3=1$.`),
    num(S`$A=${am(A57, false)}$. The vector $(a,b,1,0)$ is in $\operatorname{Null}A^T$. Find $a$.`, -1,
      `Row reduce Aᵀ: ${stepsLine(T(A57), { aug: false })} Free $y_3$, $y_4$: $y_1=-y_3-2y_4$, $y_2=-y_3-y_4$. With $y_3=1$, $y_4=0$: $(a,b)=(-1,-1)$ (indeed $R_3=R_1+R_2$).`),
    ms(S`$A$ is $5\times8$ with $\operatorname{rank}A=3$. Which statements are true?`, [S`$\dim\operatorname{Null}A=5$`, S`$\dim\operatorname{Null}A^T=2$`, S`$\operatorname{Col}A=\mathbb R^5$`, S`$\dim\operatorname{Row}A=3$`], [0, 1, 3],
      S`$\dim\operatorname{Null}A=8-3=5$; $\dim\operatorname{Null}A^T=5-3=2$; $\dim\operatorname{Row}A=3$; $\operatorname{Col}A$ has dimension $3\lt5$, so it is not $\mathbb R^5$.`),
    mc(S`$\vec y\in\operatorname{Null}A^T$ and $\vec b\in\operatorname{Col}A$. Then $\vec y\cdot\vec b$ equals:`, "0", [S`$\|\vec y\|\,\|\vec b\|$`, S`$\operatorname{rank}A$`, "it depends on y and b"],
      S`$\vec b=A\vec x$, so $\vec y\cdot\vec b=\vec y^{\,T}A\vec x=(A^T\vec y)^T\vec x=0$. The left null space is orthogonal to the column space.`),
  ],
};
