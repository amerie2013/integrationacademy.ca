// LINALG1 chapter 2 hard bank — exam-level replacements (2026-12 upgrade): wide systems (3 × 5, 4 × 5, 4 × 6) in
// vector form, homogeneous solutions read off, parameters that decide the case, rank conditions, and 3-unknown
// models. Each set replaces weaker items in h2_N.mjs; answers are computed (xk2.mjs, gen2.mjs).
import { S, sysT, withSol, solveQ, countQ, rrefEntryQ, freeQ, paramQ, num, tf, am, matSvg, rank } from "./gen2.mjs";
import { stepsLine } from "./la.mjs";
import { vecQ } from "../xk2.mjs";

const B23 = [[1, 3, 0, -2, 1, 4], [2, 6, 1, 0, 1, 3], [-1, -3, 1, 6, 0, -3]];
const B24 = [[1, 1, 1, 0, 1, 4], [1, 2, 3, 1, 1, 3], [2, 1, 0, 1, 4, 5]];
const B24b = [[1, 0, 1, 4, 0, 6], [1, 1, 0, 1, 1, 2], [0, 1, 1, -1, 0, 3], [1, 1, 1, 2, 1, 6]];
const B26 = [[1, 2, 1, 0, 1, 2, 1], [0, 0, 1, 1, 3, 0, 2], [1, 2, 0, 1, 0, 4, 3], [2, 4, 1, 1, 1, 6, 4]];
const A25 = [[1, 1, 2, 1], [2, 3, 5, 1], [1, 2, 3, 0], [3, 4, 7, 2]], b25 = [2, 5, 3];
const h25 = [...Array(41).keys()].map((k) => k - 20).find((h) => rank(A25.map((r, i) => [...r, [...b25, h][i]]), 5) === rank(A25, 4));
const R22 = [[1, 2, -1, 0], [0, 1, 3, 2], [0, 0, 1, -1]];

export const X2 = {
  "2_1": [
    num(S`A concert sold 150 tickets at 10, 15 and 25 dollars, taking 2300 dollars, with twice as many 15-dollar tickets as 25-dollar tickets. How many 10-dollar tickets were sold?`, 54,
      `Unknowns $a,s,v$: ${stepsLine([[1, 1, 1, 150], [10, 15, 25, 2300], [0, 1, -2, 0]])} $(a,s,v)=(54,64,32)$; check $540+960+800=2300$.`),
    num(S`$(2,-1,3,0)$ and $(0,1,1,2)$ solve a linear system, so every $\vec p+t(\vec q-\vec p)$ does. Find $x_3$ of the one with $x_1=6$.`, 7,
      S`$\vec q-\vec p=(-2,2,-2,2)$; $x_1=2-2t=6\Rightarrow t=-2$; $x_3=3-2(-2)=7$. The solution is $(6,-5,7,-4)$.`),
    num(S`For which $k$ do the planes $x_1+2x_2-x_3=4$, $2x_1+x_2+x_3=5$, $x_1-x_2+kx_3=1$ share a whole line?`, 2,
      S`$R_2-2R_1=(0,-3,3\mid-3)$, $R_3-R_1=(0,-3,k+1\mid-3)$, $R_3-R_2=(0,0,k-2\mid0)$. A zero row (a free variable) exactly when $k=2$; otherwise one point.`),
    num(S`With $k=2$, the planes $x_1+2x_2-x_3=4$, $2x_1+x_2+x_3=5$, $x_1-x_2+kx_3=1$ share a line. Find $x_1$ of its point with $x_3=0$.`, 2,
      S`$x_3=0$: $x_1+2x_2=4$, $2x_1+x_2=5$ give $x_1=2$, $x_2=1$. Check plane 3: $2-1+0=1$ ✓.`),
  ],
  "2_2": [
    num(S`Apply $R_2\to R_2+R_1$, then $R_1\leftrightarrow R_3$, then $R_3\to 2R_3$ to $${am(R22)}$. Find the $(3,3)$ entry.`, -2,
      S`$R_2+R_1=(1,3,2,2)$. Swap: row 1 is $(0,0,1,-1)$, row 3 is $(1,2,-1,0)$. Doubling row 3: $(2,4,-2,0)$; entry $-2$.`, matSvg(R22, [], true)),
    num(S`$B=${am([[1, 1, 2], [0, 2, 1], [0, 0, 3]], false)}$ came from $A$ by $R_3\to R_3-2R_1$ and then $R_2\leftrightarrow R_3$. Find $a_{33}$.`, 5,
      S`Undo the swap: row 2 of the middle matrix is $(0,0,3)$, row 3 is $(0,2,1)$. Undo $R_3-2R_1$: $A$'s row 3 is $(0,2,1)+2(1,1,2)=(2,4,5)$. So $a_{33}=5$.`),
    solveQ(withSol([[1, 2, 0, 1], [2, 3, 1, 1], [0, 1, 2, 3], [1, 0, 1, 2]], [2, -1, 1, 0]), 2, false, "Use row operations to solve"),
    num(S`$${am([[1, 2, "b_1"], [3, 5, "b_2"], [2, 1, "b_3"]])}$ with $b_1=1$, $b_2=4$ is consistent. Find $b_3$.`, 5,
      S`$R_2-3R_1=(0,-1\mid b_2-3b_1)=(0,-1\mid1)$, $R_3-2R_1=(0,-3\mid b_3-2)$, $R_3-3R_2=(0,0\mid b_3-5)$. Consistent iff $b_3=5$.`),
  ],
  "2_3": [
    vecQ(B23, { i: 2 }, S`Solve $${sysT(B23)}$ in vector form $\vec x=\vec p+s\vec u+t\vec w$ (with $\vec p$ the solution whose free variables are 0). Give $p_3$.`, matSvg(B23, [], true)),
    vecQ(B23, { dir: 1, i: 2 }, S`For the same system $${sysT(B23)}$, give the third entry of the direction vector belonging to the free variable $x_4$.`),
    rrefEntryQ([[2, 4, 1, 3, 1], [1, 2, 1, 2, 2], [3, 6, 1, 4, 0]], 0, 3, false, true),
    freeQ([[1, 1, 2, 0, 1, 3], [2, 2, 5, 1, 0, 7], [1, 1, 3, 1, -1, 4], [3, 3, 7, 1, 1, 10]], true),
  ],
  "2_4": [
    vecQ(B24, { i: 0 }, S`Solve $${sysT(B24)}$ by Gauss–Jordan and write $\vec x=\vec p+s\vec u+t\vec w$ ($\vec p$: free variables 0). Give $p_1$.`, matSvg(B24, [], true)),
    vecQ(B24, { dir: 1, i: 3 }, S`Same system $${sysT(B24)}$: give the fourth entry of the direction vector belonging to the free variable $x_5$.`),
    vecQ(B24b, { dir: 0, i: 0 }, S`The $4\times5$ system $${sysT(B24b)}$ has a line of solutions $\vec p+t\vec u$ with $u_4=1$. Find $u_1$.`, matSvg(B24b, [], true)),
    paramQ(B24, [2, -1], 2),
  ],
  "2_5": [
    num(S`Find $h$ so that $A\vec x=(2,5,3,h)$ is consistent, where $A=${am(A25, false)}$.`, h25,
      `${stepsLine(A25.map((r, i) => [...r, [...b25, h25][i]]))} With $h=${h25}$ the last row is zero; for any other $h$ it reads 0 = nonzero.`, matSvg(A25, [], false)),
    countQ([[1, 1, 2, 1], [2, 3, 5, 4], [1, 2, 3, 3]], true),
    num(S`$${sysT([[1, 1, 2, 1], [2, 3, "a", 4], [1, 2, 3, "b"]])}$ has infinitely many solutions for exactly one pair $(a,b)$. Find $b$.`, 3,
      S`$R_2-2R_1=(0,1,a-4\mid2)$, $R_3-R_1=(0,1,1\mid b-1)$, $R_3-R_2=(0,0,5-a\mid b-3)$. Infinitely many: $a=5$ and $b=3$.`),
    num(S`$A$ is $5\times8$ and $A\vec x=\vec b$ is consistent with a solution set of dimension 4. Find $\operatorname{rank}A$, then the number of rows of the RREF of $[A\mid\vec b]$ that are zero.`, 1,
      S`Free variables $=8-\operatorname{rank}A=4$, so $\operatorname{rank}A=4$; consistent means $\operatorname{rank}[A\mid\vec b]=4$ too, leaving $5-4=1$ zero row.`),
  ],
  "2_6": [
    freeQ(B26, true),
    vecQ(B26, { dir: 1, i: 2 }, S`Solve $${sysT(B26, ["x_1", "x_2", "x_3", "x_4", "x_5", "x_6"])}$ and write the homogeneous part as $r\vec u+s\vec v+t\vec w$ (free $x_2,x_5,x_6$). Give $v_3$.`),
    tf(S`$A\vec x=\vec b$ has general solution $(1,0,2,1)+s(1,1,0,0)+t(0,1,1,-1)$. Then $(3,3,3,0)$ is a solution.`, true,
      S`$(3,3,3,0)-(1,0,2,1)=(2,3,1,-1)=2(1,1,0,0)+1(0,1,1,-1)$ ✓ (entries 1 and 3 give $s=2$, $t=1$; entries 2 and 4 agree).`),
    num(S`For which $k$ does $x_1+x_2+2x_3=0$, $2x_1+3x_2+kx_3=0$, $x_1+2x_2+(2k-7)x_3=0$ have nontrivial solutions?`, 5,
      S`$R_2-2R_1=(0,1,k-4)$, $R_3-R_1=(0,1,2k-9)$, $R_3-R_2=(0,0,k-5)$. Columns 1 and 2 always have pivots; column 3 has none exactly when $k=5$, and then $x_3$ is free: nontrivial solutions.`),
  ],
  "2_7": [
    num(S`Balance $x_1\,\mathrm{C_2H_6}+x_2\,\mathrm{O_2}\to x_3\,\mathrm{CO_2}+x_4\,\mathrm{H_2O}$ with the smallest whole numbers. Find $x_2$.`, 7,
      S`C: $2x_1=x_3$; H: $6x_1=2x_4$; O: $2x_2=2x_3+x_4$. $x_1=t$: $x_3=2t$, $x_4=3t$, $x_2=\tfrac{4t+3t}2=3.5t$. Smallest whole numbers: $t=2$: $(2,7,4,6)$.`),
    num(S`The parabola $y=a+bx+cx^2$ passes through $(-2,3)$, $(1,0)$ and $(2,7)$. Find $y(3)$.`, 18,
      `${stepsLine([[1, -2, 4, 3], [1, 1, 1, 0], [1, 2, 4, 7]])} $y=-3+x+2x^2$, so $y(3)=-3+3+18=18$.`),
  ],
};
