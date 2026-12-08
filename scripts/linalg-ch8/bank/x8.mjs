// LINALG1 chapter 8 hard bank — exam-level replacements (2026-12 upgrade): chained 3 × 3 computations and Markov
// models with real counts. Each set replaces the one-line facts in h8_N.mjs; answers are computed (xk.mjs, gen8.mjs).
import { S, M, col, num, eigVecQ, isEigValQ, dimEQ, eig3Q, powQ, steadyQ, cplxQ, F } from "./gen8.mjs";
import { powVecQ, popQ, buildQ, symQ, redLine, cols } from "../xk.mjs";

const M7 = [[-1, -2, 2], [5, 6, -2], [5, 5, -1]];
const M10 = [[0, -2, -2], [-3, -6, -3], [3, 8, 5]];
const B32 = [[1, 6, -6], [0, 4, -3], [0, 0, 1]];
const B41 = [[2, -1, 0], [0, 1, 0], [-3, 7, -1]];
const B71 = [[4, -1, 0], [-1, 5, 1], [0, 1, 4]];

export const X8 = {
  "8_1": [
    powVecQ(M7, [[0, 1, 1], [1, -1, 0], [-1, 1, 1]], [4, 1, -1], [1, 2, 1], 3, 1, F.mat(M7, { label: "A" })),
    powVecQ(M7, [[0, 1, 1], [1, -1, 0], [-1, 1, 1]], [4, 1, -1], [2, 1, -1], 2, 2),
    eigVecQ(M10, -3, 2, 1, F.mat(M10, { label: "A" })),
    isEigValQ(M10, 1),
    isEigValQ(M10, 2),
    num(S`For which $k$ is $(1,0,1)$ an eigenvector of $${M([[2, 1, "k"], [1, 3, -1], [4, 1, 0]])}$?`, 2,
      S`$A${col([1, 0, 1])}=${col(["2+k", "1-1", 4])}=${col(["2+k", 0, 4])}$. This is $\lambda(1,0,1)$ only if $\lambda=4$ (entry 3) and $2+k=4$: $k=2$.`),
  ],
  "8_2": [
    eig3Q([[3, -4, 0], [2, -3, 0], [2, -7, 4]], [4, 1, -1], "min", F.mat([[3, -4, 0], [2, -3, 0], [2, -7, 4]], { label: "A" })),
    eig3Q([[5, -6, -4], [3, -4, -6], [0, 0, 3]], [2, 3, -1], "max"),
    eig3Q([[1, 2, -4], [-1, 4, -7], [0, 0, 1]], [1, 2, 3], "mid"),
    num(S`For which $k$ is $1$ an eigenvalue of $${M([["k", 1, 0], [1, 2, 1], [0, 1, 3]])}$?`, 3,
      S`$\det(A-I)=\left|\begin{array}{ccc}k-1 & 1 & 0 \\ 1 & 1 & 1 \\ 0 & 1 & 2\end{array}\right|=(k-1)(2-1)-1(2-0)=k-3=0$.`),
    num(S`A $3\times3$ matrix has $\operatorname{tr}A=2$, $\det A=-6$ and eigenvalue $3$. Find its smallest eigenvalue.`, -2,
      S`The other two: sum $2-3=-1$, product $-6/3=-2$: $\lambda^2+\lambda-2=(\lambda+2)(\lambda-1)$. Eigenvalues $3,1,-2$.`),
    num(S`$\det(A-\lambda I)=-\lambda^3+5\lambda^2-2\lambda-8$. Find the largest eigenvalue of $A$.`, 4,
      S`$\lambda=-1$ is a root ($1+5+2-8=0$). Divide: $\lambda^3-5\lambda^2+2\lambda+8=(\lambda+1)(\lambda^2-6\lambda+8)=(\lambda+1)(\lambda-2)(\lambda-4)$.`),
  ],
  "8_3": [
    dimEQ([[3, 0, 0], [-2, 3, 2], [2, 0, 1]], 3, F.mat([[3, 0, 0], [-2, 3, 2], [2, 0, 1]], { label: "A" })),
    dimEQ([[3, -1, -1], [1, 1, -1], [0, 0, 2]], 2),
    eigVecQ(B32, 4, 1, 0, F.mat(B32, { label: "A" })),
    dimEQ(B32, 1),
    dimEQ([[4, -3, 0], [0, 1, 0], [-3, 3, 1]], 1),
    num(S`$A$ is $3\times3$ with eigenvalues $2,2,5$ and $\dim E_2=1$. How many linearly independent eigenvectors does $A$ have?`, 2,
      "dim E₂ + dim E₅ = 1 + 1 = 2 < 3: defective."),
  ],
  "8_4": [
    eigVecQ(B41, 1, 2, 0, F.mat(B41, { label: "A" })),
    eigVecQ(B41, 2, 2, 0),
    buildQ([[1, 1, 0], [1, 0, 1], [1, 1, 1]], [3, -1, 1], 0, 1),
    buildQ([[1, 1, 0], [1, 0, 1], [1, 1, 1]], [3, -1, 1], 2, 2, F.mat(cols([1, 1, 0], [1, 0, 1], [1, 1, 1]), { label: "P" })),
    num(S`$A$ is $3\times3$ with eigenvalues $1,1,4$ and $\operatorname{rank}(A-I)=1$. How many linearly independent eigenvectors does $A$ have?`, 3,
      "dim E₁ = 3 − 1 = 2 and dim E₄ = 1: three, so A is diagonalisable."),
    num(S`$A=PDP^{-1}$ with $D=\operatorname{diag}(2,-1,3)$. Find $\det(A+2I)$.`, 20,
      S`$A+2I=P(D+2I)P^{-1}$ with $D+2I=\operatorname{diag}(4,1,5)$: $\det=4\cdot1\cdot5=20$.`),
  ],
  "8_5": [
    popQ([[0.9, 0.4], [0.1, 0.6]], [500, 500], 3, 0, S`Each year 90% of company A's customers stay and 10% switch to B; 40% of B's customers switch to A and 60% stay. Both start with 500. How many customers does A have after 3 years? (Decimal.)`,
      F.orb([[0.9, 0.4], [0.1, 0.6]], [0.5, 0.5], 6, { lines: [[4, 1]] }), ["A", "B"]),
    popQ([[0.95, 0.1], [0.05, 0.9]], [2400, 600], 2, 1, S`Each year 5% of city residents move to the suburbs and 10% of suburban residents move to the city. Now 2400 live in the city and 600 in the suburbs. How many live in the suburbs after 2 years? (Decimal.)`, undefined, ["city", "suburbs"]),
    num(S`Find the $(1,1)$ entry of $\lim M^k$ for $M=${M([["0.65", "0.2"], ["0.35", "0.8"]])}$. (4 decimals)`, 0.3636,
      S`$M-I=${M([["-0.35", "0.2"], ["0.35", "-0.2"]])}$, times 20: $${M([[-7, 4], [7, -4]])}\to${M([[-7, 4], [0, 0]])}$: $(4,7)$, steady state $(\tfrac4{11},\tfrac7{11})$. Every column of $\lim M^k$ is the steady state: $\tfrac4{11}\approx0.3636$.`, undefined, 0.001),
    powQ([[2, 2, 0], [-1, -1, 0], [1, 4, 3]], cols([1, -1, 1], [2, -1, 1], [0, 0, 1]), [0, 1, 3], 4, 2, 0, F.mat([[2, 2, 0], [-1, -1, 0], [1, 4, 3]], { label: "A" })),
    num(S`Same two companies (90%/10% and 40%/60%, 500 customers each). After how many whole years does A first have at least 799 customers?`, 9,
      S`$\vec x_k=1000(0.8,0.2)-300(0.5)^k(1,-1)$, so A has $800-300(0.5)^k$. Need $300(0.5)^k\le1$: $0.5^8\approx0.0039>\tfrac1{300}$, $0.5^9\approx0.00195\le\tfrac1{300}$: $k=9$.`),
    steadyQ([[0.6, 0.2, 0.1], [0.3, 0.7, 0.3], [0.1, 0.1, 0.6]], 0),
  ],
  "8_6": [
    cplxQ([[5, -2], [4, 1]], "mod", F.mat([[5, -2], [4, 1]], { label: "A" })),
    cplxQ([[-1, -5], [2, 1]], "im"),
    num(S`Find the modulus of the non-real eigenvalues of $${M([[1, 0, 0], [0, 3, -2], [0, 1, 1]])}$. (4 decimals)`, 2.2361,
      S`Expand along row 1: $(1-\lambda)\big[(3-\lambda)(1-\lambda)+2\big]=(1-\lambda)(\lambda^2-4\lambda+5)$: $\lambda=1$, $2\pm i$, $|2\pm i|=\sqrt5$.`, undefined, 0.001),
    num(S`$C=${M([[0, -2], [2, 0]])}$. Find the $(1,1)$ entry of $C^4$.`, 16,
      S`$C=2R_{90^\circ}$, so $C^4=16R_{360^\circ}=16I$. Directly: $C^2=${M([[-4, 0], [0, -4]])}$, $C^4=(C^2)^2=${M([[16, 0], [0, 16]])}$.`),
  ],
  "8_7": [
    symQ([[1, 0, 1], [1, 1, -1], [-1, 2, 1]], [4, 3, 6], 1, 1, F.mat(B71, { label: "A" })),
    symQ([[1, 0, 1], [1, 1, -1], [-1, 2, 1]], [4, 3, 6], 0, 1),
    num(S`Find the maximum of $4x_1^2+5x_2^2+4x_3^2-2x_1x_2+2x_2x_3$ on the unit sphere.`, 6,
      S`$A=${M(B71)}$. Eigenvalues 4, 3, 6 with eigenvectors $(1,0,1)$, $(1,1,-1)$, $(-1,2,1)$: ${redLine(B71, 6)} The maximum is the largest eigenvalue, 6.`),
    num(S`A symmetric matrix has $E_7=\operatorname{span}\{(1,1,0),(0,1,1)\}$ and $E_1=\operatorname{span}\{(1,-1,1)\}$. Find $a_{13}$.`, -2,
      S`$E_7$ is the plane perpendicular to $\vec u=(1,-1,1)$, so $A=7I+(1-7)\tfrac{\vec u\vec u^T}{3}=7I-2${M([[1, -1, 1], [-1, 1, -1], [1, -1, 1]])}$: $a_{13}=-2$.`),
    num(S`Same matrix: find $a_{11}$.`, 5, S`$a_{11}=7-2(1)=5$.`),
    num(S`$A$ is symmetric with orthonormal eigenbasis $\mathcal B$ and eigenvalues $2,-3,5$. Find the trace of $[A^2]_{\mathcal B}$.`, 38,
      S`$[A^2]_{\mathcal B}=D^2=\operatorname{diag}(4,9,25)$: trace $38$.`),
  ],
};
