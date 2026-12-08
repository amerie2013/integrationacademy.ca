// LINALG1 chapter 6 hard bank — exam-level replacements (2026-12 upgrade): matrix equations, 3 × 3 and 4 × 4 inverse
// entries, elementary-matrix chains, determinant chains run backwards through swap / scale / replacement, 4 × 4
// determinants, and inverse entries from the adjugate. Each set replaces three weak items in h6_N.mjs; answers are
// computed (det / inverseQ from la.mjs) and checked.
import { S, M, F, mc, num, tf, invEntryQ, invSolveQ, cramerQ, det, inverseQ } from "./gen6.mjs";
import { v } from "./la.mjs";

const must = (ok, msg) => { if (!ok) throw new Error(`x6: ${msg}`); };
const ent = (A, i, j) => v(inverseQ(A)[i][j]);

const A61 = [[1, 0, 1], [0, 2, 0], [1, 0, 2]];
must(JSON.stringify(inverseQ(A61).map((r) => r.map(v))) === "[[2,0,-1],[0,0.5,0],[-1,0,1]]", "6.1");
const A62 = [[1, 0, 2, 0], [1, 1, 2, 0], [0, 1, 1, 1], [2, 0, 3, 1]];
must(det(A62) === 2 && ent(A62, 2, 0) === 1.5, "6.2");
must(det([[1, 2, 1], [2, 5, 1], [1, 1, 2]]) === 0 && det([[1, 2, 2], [2, 5, 1], [1, 2, 2]]) === 0, "6.2b");
const T64 = (k) => [[1, 1, 0, 0], [1, k, 1, 0], [0, 1, k, 1], [0, 0, 1, 1]];
must(det(T64(2)) === 0 && det(T64(0)) === 0 && det(T64(1)) !== 0, "6.4");
const A65 = (k) => [[1, 0, 2, 1], [0, k, 1, 0], [2, 0, 1, 0], [1, 0, 0, 1]];
must(det(A65(1)) === -4 && det(A65(-5)) === 20, "6.5a");
const B65 = [[3, 0, 0, 1], [2, 1, 0, 0], [0, 4, 2, 1], [1, 0, 0, 2]];
must(det(B65) === 10 && det([[3, 0, 1], [2, 1, 0], [1, 0, 2]]) === 5, "6.5c");
const A67 = [[1, 2, 1], [0, 1, 1], [1, 0, 2]];
must(det(A67) === 3 && Math.abs(ent(A67, 1, 2) + 1 / 3) < 1e-12, "6.7");

export const X6 = {
  "6_1": [
    num(S`Solve $AX=B+X$ for $A=${M([[3, 1], [1, 2]])}$, $B=${M([[1, 0], [0, 2]])}$. Give $x_{22}$.`, 4,
      S`$(A-I)X=B$ with $A-I=${M([[2, 1], [1, 1]])}$ ($\det=1$), $(A-I)^{-1}=${M([[1, -1], [-1, 2]])}$, $X=${M([[1, -2], [-1, 4]])}$. Check: $${M([[2, 1], [1, 1]])}${M([[1, -2], [-1, 4]])}=${M([[1, 0], [0, 2]])}$ ✓.`),
    num(S`$A^{-1}=${M(A61)}$. Find the $(1,3)$ entry of $A$.`, -1,
      S`$A=(A^{-1})^{-1}$: reduce $[A^{-1}\mid I]$ (det 2): $A=${M([[2, 0, -1], [0, "\\tfrac12", 0], [-1, 0, 1]])}$. Check row 1 of $A$ times column 3 of $A^{-1}$: $2\cdot1+0-1\cdot2=0$ ✓. Entry $-1$.`),
    mc(S`$A$, $B$ and $A+B$ are invertible. Then $(A^{-1}+B^{-1})^{-1}=$`, S`$B(A+B)^{-1}A$`, [S`$A+B$`, S`$(A+B)^{-1}$`, S`$AB(A+B)$`],
      S`$A^{-1}+B^{-1}=A^{-1}(B+A)B^{-1}$ (expand: $A^{-1}BB^{-1}+A^{-1}AB^{-1}$). Inverting reverses the order: $B(A+B)^{-1}A$.`),
  ],
  "6_2": [
    invEntryQ(A62, 2, 0),
    num(S`$${M([[1, 2, "k"], [2, 5, 1], [1, "k", 2]])}$ is singular for two values of $k$. Find their sum.`, 3,
      S`Along row 1: $1(10-k)-2(4-1)+k(2k-5)=2k^2-6k+4=2(k-1)(k-2)$. Roots 1 and 2; sum 3.`),
    invSolveQ([[2, 1, 1], [1, 3, 2], [1, 0, 0]], [4, 5, 6], 1),
  ],
  "6_3": [
    num(S`Apply $R_1\leftrightarrow R_3$, then $R_2\to R_2+4R_3$, then $R_1\to3R_1$ to $I_3$. Find the $(2,1)$ entry of the result $E_3E_2E_1$.`, 4,
      S`Swap: rows $(0,0,1),(0,1,0),(1,0,0)$. $R_2+4R_3=(4,1,0)$. $3R_1=(0,0,3)$. Result $${M([[0, 0, 3], [4, 1, 0], [1, 0, 0]])}$.`),
    num(S`Find $\det(E_3E_2E_1)$ for $E_1$: $R_1\leftrightarrow R_3$, $E_2$: $R_2\to R_2+4R_3$, $E_3$: $R_1\to3R_1$ (all $3\times3$).`, -3,
      S`$\det E_1=-1$, $\det E_2=1$, $\det E_3=3$: product $-3$. Directly: $\det${M([[0, 0, 3], [4, 1, 0], [1, 0, 0]])}=3(0-1)=-3$ ✓.`),
    num(S`$A$ ($2\times2$) is reduced to $I$ by $R_2\to R_2+3R_1$, then $R_1\leftrightarrow R_2$, then $R_2\to-R_2$. Find $a_{22}$.`, 3,
      S`Undo on $I$ in reverse: $-R_2$: $${M([[1, 0], [0, -1]])}$; swap: $${M([[0, -1], [1, 0]])}$; $R_2-3R_1$: $${M([[0, -1], [1, 3]])}=A$. Forward check: $R_2+3R_1=(1,0)$, swap, negate: $I$ ✓.`),
  ],
  "6_4": [
    num(S`For which positive $k$ is $${M(T64("k"))}$ singular?`, 2,
      S`$R_2-R_1=(0,k-1,1,0)$; expand along column 1: $\det=\det${M([["k-1", 1, 0], [1, "k", 1], [0, 1, 1]])}=(k-1)(k-1)-1(1-0)=(k-1)^2-1=k(k-2)$. Zero at $k=0$ and $k=2$; the positive value is 2.`),
    num(S`$A$ is $6\times6$ with $\operatorname{rank}A=4$. Find the dimension of the solution space of $A^T\vec x=\vec 0$.`, 2,
      S`$\operatorname{rank}A^T=4$, so $6-4=2$ free variables. ($A$ is not invertible.)`),
    mc(S`$A^2-4A+3I=0$. Which is true?`, S`$A$ is invertible with $A^{-1}=\tfrac13(4I-A)$`, [S`$A$ must be singular`, S`$A^{-1}=A-4I$`, S`$A^{-1}=4I-A$`],
      S`$A(4I-A)=4A-A^2=3I$, so $A\cdot\tfrac13(4I-A)=I$.`),
  ],
  "6_5": [
    num(S`$\det${M(A65("k"))}=20$. Find $k$.`, -5,
      S`Column 2 has one nonzero entry, $a_{22}=k$ (sign $+$): $\det=k\,\det${M([[1, 2, 1], [2, 1, 0], [1, 0, 1]])}=k(1-4-1)=-4k$. $-4k=20\Rightarrow k=-5$.`),
    num(S`Find the cofactor $C_{32}$ of $${M([[2, 1, 3], [0, 4, 1], [5, 2, 6]])}$.`, -2,
      S`$C_{32}=(-1)^{3+2}\det${M([[2, 3], [0, 1]])}=-(2-0)=-2$.`),
    num(S`Compute $\det${M(B65)}$.`, 10,
      S`Column 3 has only $a_{33}=2$ (sign $+$): $2\det${M([[3, 0, 1], [2, 1, 0], [1, 0, 2]])}$; that $3\times3$, along column 2 (only the 1, sign $+$): $1\cdot(6-1)=5$. Total $2\cdot5=10$.`),
  ],
  "6_6": [
    num(S`$B$ comes from the $4\times4$ matrix $A$ by $R_1\to-R_1$, $R_2\leftrightarrow R_4$, $R_3\to R_3-2R_4$, $R_4\to3R_4$. If $\det B=18$, find $\det A$.`, 6,
      S`Factors $(-1)(-1)(1)(3)=3$: $\det B=3\det A$, so $\det A=6$.`),
    num(S`$A$ ($3\times3$) is reduced to a triangular $U$ with diagonal $2,-1,5$ by $R_1\leftrightarrow R_2$, $R_2\to R_2-3R_1$, $R_3\to\tfrac13R_3$. Find $\det A$.`, 30,
      S`$\det U=2(-1)5=-10$, and $\det U=(-1)(1)(\tfrac13)\det A=-\tfrac13\det A$. So $\det A=30$.`),
    num(S`$\det A=4$ for $A$ with rows $\vec r_1,\vec r_2,\vec r_3$. Find the determinant of the matrix with rows $2\vec r_1+\vec r_2$, $\vec r_2$, $\vec r_3-\vec r_1$.`, 8,
      S`Use linearity in row 1: $\det(2\vec r_1+\vec r_2,\ \vec r_2,\ \vec r_3-\vec r_1)=2\det(\vec r_1,\vec r_2,\vec r_3-\vec r_1)+\det(\vec r_2,\vec r_2,\dots)$. The second has two equal rows: 0. In the first, $\vec r_3-\vec r_1$ is a replacement (factor 1). Total $2\cdot4=8$.`),
  ],
  "6_7": [
    num(S`Use the adjugate to find the $(2,3)$ entry of $A^{-1}$ for $A=${M(A67)}$. (Decimal.)`, -0.3333,
      S`$\det A=1(2-0)-2(0-1)+1(0-1)=3$. $(A^{-1})_{23}=\dfrac{C_{32}}{\det A}$ and $C_{32}=-\det${M([[1, 1], [0, 1]])}=-1$: entry $-\tfrac13$. (Gauss–Jordan agrees.)`, undefined, 0.001),
    num(S`For the same $A=${M(A67)}$, find $\det(\operatorname{adj}A)$.`, 9,
      S`$\det(\operatorname{adj}A)=(\det A)^{n-1}=3^2=9$.`),
    cramerQ([[3, -1, 2], [1, 4, -1], [2, 1, 5]], [7, 9, 14], 2),
  ],
};
