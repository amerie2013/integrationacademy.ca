// LINALG1 chapter 9 hard bank — exam-level replacements (2026-12 upgrade): subspace dimensions for big maps,
// 3-vector Gram–Schmidt in ℝ⁴, projections and normal equations with several steps, 5-point decimal line fits, and
// MATLAB code reading. Each set replaces one-line facts in h9_N.mjs; answers are computed (xk9.mjs, gen9.mjs).
import { S, M, col, vt, num, mc, F, projOrthQ, distQ, normalQ, projNQ, qrQ } from "./gen9.mjs";
import { gsSteps, projSteps, lineSteps, lineDecQ, gsIntQ } from "../xk9.mjs";

const r4 = (x) => +x.toFixed(4);
const inl = (s) => s.split("\\[").join("$").split("\\]").join("$").split("\\(").join("$").split("\\)").join("$");
const U3 = [[1, 2, 0], [2, -1, 1], [1, 0, -2], [0, 1, 1]]; // orthogonal columns (1,2,1,0), (2,-1,0,1), (0,1,-2,1)
const A4 = [[2, 1], [1, 0], [0, 1], [1, 1]], b4 = [3, 1, 2, 0];
const Q1 = [[1, 3], [1, 1], [1, 3], [1, 1]], Q2 = [[1, 2, 2], [1, 0, 1], [0, 1, 1], [1, 1, 0]];
const g3 = gsSteps([[1, 1, 0, 1], [1, 0, 1, 1]], { normalise: false }), p3 = projSteps(g3.ws, [0, 2, 1, 1]);
const g5 = gsSteps([[1, 0, 1, 1], [0, 1, 1, -1], [1, 1, 2, 0], [2, 0, 0, 1]], { normalise: false });
const D7a = [[1, 2.3], [2, 2.9], [4, 4.2], [6, 5.0], [7, 5.6]], L7a = lineSteps(D7a);
const D7b = [[0, 6.5], [2, 5.9], [4, 4.6], [6, 3.7], [8, 2.8]], L7b = lineSteps(D7b);
const GSL = (vs) => S`Apply Gram–Schmidt to ${vs.map((v) => `$${vt(v)}$`).join(", ")}, rescaling each $\vec w$ by a positive factor to whole numbers with no common factor.`;

export const X9 = {
  "9_1": [
    num(S`A linear map $f:\mathbb R^{10}\to\mathbb R^7$ has matrix $A$ with $\dim\operatorname{Nul}A=4$. Find $\dim\operatorname{Nul}A^T$.`, 1,
      S`$A$ is $7\times10$; $\operatorname{rank}A=10-4=6$; $A^T$ is $10\times7$ of rank 6, so $\dim\operatorname{Nul}A^T=7-6=1$.`, F.row([[[["A: 7 × 10"]], {}], "→", [[["rank 6"]], {}]])),
    num(S`$A$ is $5\times8$ and $\dim\operatorname{Nul}A^T=2$. Find $\dim\operatorname{Nul}A$.`, 5,
      S`$\operatorname{rank}A^T=5-2=3=\operatorname{rank}A$, so $\dim\operatorname{Nul}A=8-3=5$.`),
    num(S`Find $k$ so that $(2,k,1,1)$ is in $W^\perp$ for $W=\operatorname{span}\{(1,1,0,-1),(0,1,2,-1)\}$.`, -1,
      S`$(2,k,1,1)\cdot(1,1,0,-1)=2+k+0-1=k+1$ and $(2,k,1,1)\cdot(0,1,2,-1)=0+k+2-1=k+1$. Both vanish when $k=-1$.`),
    num(S`$W=\operatorname{Col}${M([[1, 2, 0, 1, 3], [2, 4, 1, 1, 5], [3, 6, 1, 2, 8], [1, 2, 1, 0, 2]])}$. Find $\dim W^\perp$.`, 2,
      S`$R_2-2R_1$, $R_3-3R_1$, $R_4-R_1$ all give $(0,0,1,-1,-1)$; then two rows vanish: rank 2. $W\subseteq\mathbb R^4$, so $\dim W^\perp=4-2=2$.`,
      F.mat([[1, 2, 0, 1, 3], [2, 4, 1, 1, 5], [3, 6, 1, 2, 8], [1, 2, 1, 0, 2]], { label: "A (4 × 5)" })),
    num(S`$(\operatorname{Col}A)^\perp$ for $A=${M([[1, 0], [2, 1], [1, 3], [0, 1]])}$ contains a vector $(a,b,1,0)$. Find $a$.`, 5,
      S`$(\operatorname{Col}A)^\perp=\operatorname{Nul}A^T$: $A^T${col(["a", "b", 1, 0])}=${col(["a+2b+1", "b+3"])}=\vec 0$ gives $b=-3$, $a=-2b-1=5$. Check: $(5,-3,1,0)\cdot(1,2,1,0)=5-6+1=0$, $(5,-3,1,0)\cdot(0,1,3,1)=-3+3=0$.`),
  ],
  "9_2": [
    num(S`$Q=I-2\vec u\vec u^T$ with $\vec u=\tfrac15(2,1,2,4)$. Find $q_{22}$. (Decimal.)`, 0.92,
      S`$|\vec u|^2=\tfrac{4+1+4+16}{25}=1$. $q_{22}=1-2u_2^2=1-\tfrac2{25}=0.92$.`, null, 0.001),
    num(S`$U=\tfrac17${M([[2, 3], [3, -6], [6, 2]])}$ has orthonormal columns. Find the $(1,2)$ entry of $UU^T$. (Decimal.)`, r4(-12 / 49),
      S`Columns: $\tfrac{4+9+36}{49}=1$, $\tfrac{9+36+4}{49}=1$, $\tfrac{6-18+12}{49}=0$. $(UU^T)_{12}=\tfrac{2\cdot3+3(-6)}{49}=-\tfrac{12}{49}\approx${r4(-12 / 49)}$.`,
      F.mat([[2, 3], [3, -6], [6, 2]], { label: "7U" }), 0.001),
    num(S`$Q=\tfrac13${M([[1, 2, 2], [2, 1, -2], [2, -2, 1]])}$. Find $(Q\vec x)\cdot(Q\vec y)$ for $\vec x=(1,2,2)$, $\vec y=(3,0,4)$.`, 11,
      S`The columns are orthonormal ($\tfrac{1+4+4}9=1$; $\tfrac{2+2-4}9=0$, …), so $Q^TQ=I$ and $(Q\vec x)\cdot(Q\vec y)=\vec x^TQ^TQ\vec y=\vec x\cdot\vec y=3+0+8=11$.`),
    num(S`An orthogonal $Q$ with $\det Q=1$ has columns $\tfrac13(2,1,2)$, $\tfrac13(1,2,-2)$ and a third column. Find the first entry of the third column. (Decimal.)`, r4(-2 / 3),
      S`For $\det Q=1$, $\vec q_3=\vec q_1\times\vec q_2=\tfrac19(1(-2)-2(2),\ 2(1)-2(-2),\ 2(2)-1(1))=\tfrac19(-6,6,3)=\tfrac13(-2,2,1)$.`, null, 0.001),
    num(S`$Q=\tfrac17${M([[2, 3, 6], [3, -6, 2], [6, 2, -3]])}$ is orthogonal. Solve $Q\vec x=(7,7,7)$ and give $x_2$.`, -1,
      S`$Q^{-1}=Q^T$: $\vec x=Q^T${col([7, 7, 7])}=${col(["2+3+6", "3-6+2", "6+2-3"])}=${col([11, -1, 5])}$.`, F.mat([[2, 3, 6], [3, -6, 2], [6, 2, -3]], { label: "7Q" })),
  ],
  "9_3": [
    projOrthQ(U3, [3, 3, 1, 0], 1, F.mat(U3, { label: "U (orthogonal columns)" })),
    distQ(U3, [3, 3, 1, 0]),
    num(S`$W=\operatorname{span}\{(1,1,0,1),(1,0,1,1)\}$ (not orthogonal). Find the distance from $\vec y=(0,2,1,1)$ to $W$. (4 decimals)`, r4(p3.dist),
      inl(`${g3.steps.join(" ")} ${p3.steps.join(" ")}`), null, 0.001),
    num(S`$W$ is the hyperplane $x_1-x_2+x_3+x_4=0$ in $\mathbb R^4$. Find the second entry of $\operatorname{proj}_W(3,1,4,2)$.`, 3,
      S`$W^\perp=\operatorname{span}\{\vec n\}$, $\vec n=(1,-1,1,1)$: $\operatorname{proj}_{W^\perp}\vec y=\tfrac{3-1+4+2}{4}\vec n=(2,-2,2,2)$. $\hat y=\vec y-(2,-2,2,2)=(1,3,2,0)$; check $1-3+2+0=0$.`),
    num(S`$W=\operatorname{span}\{(1,0,0,1),(0,1,1,0)\}$ and $\vec y=(1,2,3,4)$. Find $|\vec y-\operatorname{proj}_W\vec y|^2$.`, 5,
      S`Orthogonal basis: $c_1=\tfrac{1+4}2=2.5$, $c_2=\tfrac{2+3}2=2.5$, $\hat y=(2.5,2.5,2.5,2.5)$, $\vec z=(-1.5,-0.5,0.5,1.5)$, $|\vec z|^2=2.25+0.25+0.25+2.25=5$.`),
  ],
  "9_4": [
    normalQ(A4, b4, 0, F.mat(A4, { label: "A" })),
    projNQ(A4, b4, 3),
    num(S`$P$ projects $\mathbb R^4$ onto the line through $(1,3,1,2)$. Find $p_{23}$. (Decimal.)`, 0.2,
      S`$P=\dfrac{\vec u\vec u^T}{\vec u^T\vec u}$, $\vec u^T\vec u=1+9+1+4=15$, $p_{23}=\tfrac{3\cdot1}{15}=0.2$.`, null, 0.001),
    num(S`$P$ projects $\mathbb R^3$ onto the plane $2x_1+2x_2-x_3=0$. Find $p_{13}$. (Decimal.)`, r4(2 / 9),
      S`$P=I-\dfrac{\vec n\vec n^T}{\vec n^T\vec n}$ with $\vec n=(2,2,-1)$, $\vec n^T\vec n=9$: $p_{13}=0-\tfrac{2(-1)}{9}=\tfrac29$.`, null, 0.001),
    num(S`Find the least-squares error $|\vec b-A\hat x|$ for $A=${M([[1, 1], [1, 0], [0, 1]])}$, $\vec b=(2,0,1)$. (4 decimals)`, r4(Math.sqrt(1 / 3)),
      S`$A^TA=${M([[2, 1], [1, 2]])}$, $A^T\vec b=${col([2, 3])}$: $\hat x=(\tfrac13,\tfrac43)$. $A\hat x=(\tfrac53,\tfrac13,\tfrac43)$, $\vec e=(\tfrac13,-\tfrac13,-\tfrac13)$, $A^T\vec e=\vec 0$ ✓, $|\vec e|=\sqrt{\tfrac13}\approx${r4(Math.sqrt(1 / 3))}$.`, null, 0.001),
  ],
  "9_5": [
    gsIntQ([[2, 1, 2, -1], [-1, -1, -1, 1], [-1, 3, 1, 0]], 2, 1, S`${GSL([[2, 1, 2, -1], [-1, -1, -1, 1], [-1, 3, 1, 0]])} Give entry 2 of $\vec w_3$.`, F.mat([[2, -1, -1], [1, -1, 3], [2, -1, 1], [-1, 1, 0]], { label: "v₁ v₂ v₃" })),
    gsIntQ([[1, 1, 1, 2], [2, 2, 2, 0], [2, 1, 2, 1]], 1, 3, S`${GSL([[1, 1, 1, 2], [2, 2, 2, 0], [2, 1, 2, 1]])} Give entry 4 of $\vec w_2$.`),
    gsIntQ([[2, 2, 3, 1], [2, 1, 2, 0], [2, 3, 2, 2]], 2, 2, S`${GSL([[2, 2, 3, 1], [2, 1, 2, 0], [2, 3, 2, 2]])} Give entry 3 of $\vec w_3$.`),
    num(S`Gram–Schmidt is applied to $(1,0,1,1)$, $(0,1,1,-1)$, $(1,1,2,0)$, $(2,0,0,1)$. How many nonzero vectors does it produce?`, g5.ws.length,
      inl(g5.steps.join(" ")), F.mat([[1, 0, 1, 2], [0, 1, 1, 0], [1, 1, 2, 0], [1, -1, 0, 1]], { label: "inputs as columns" })),
  ],
  "9_6": [
    qrQ(Q1, 0, 1, F.mat(Q1, { label: "A" })),
    qrQ(Q1, 1, 1),
    qrQ(Q2, 1, 2, F.mat(Q2, { label: "A" })),
    qrQ(Q2, 2, 2),
    num(S`$A=QR$ with $R=${M([[3, 1, -1], [0, 2, 4], [0, 0, 5]])}$ and $Q^T\vec b=(6,10,10)$. Find $\hat x_1$. (Decimal.)`, r4(7 / 3),
      S`Back-substitute $R\hat x=Q^T\vec b$: $5\hat x_3=10\Rightarrow\hat x_3=2$; $2\hat x_2+4(2)=10\Rightarrow\hat x_2=1$; $3\hat x_1+1-2=6\Rightarrow\hat x_1=\tfrac73$.`, null, 0.001),
  ],
  "9_7": [
    lineDecQ(D7a, "b1", S`Fit a least-squares line to $(1,2.3)$, $(2,2.9)$, $(4,4.2)$, $(6,5.0)$, $(7,5.6)$. Find the slope. (4 decimals)`, F.lsq(D7a, L7a.b0, L7a.b1)),
    lineDecQ(D7b, "xint", S`A tank's level (m) is read at times $0,2,4,6,8$ h: $6.5,\ 5.9,\ 4.6,\ 3.7,\ 2.8$. Fit a least-squares line and estimate when the level reaches 0. (Hours, 4 decimals.)`, F.lsq(D7b, L7b.b0, L7b.b1)),
    mc("In MATLAB, X = [ones(size(x)) x] and the data y are column vectors. Which command gives the same least-squares coefficients as inv(X'*X)*(X'*y)?", "X \\ y", ["y \\ X", "X' * y", "inv(X) * y"],
      "Backslash solves X β ≈ y in the least-squares sense. X' * y is only the right side of the normal equations, and inv(X) fails because X is not square."),
    mc("To fit y = β₀ + β₁x + β₂x² in MATLAB with x a column vector, the design matrix is:", "[ones(size(x)) x x.^2]", ["[x x.^2]", "[ones(size(x)) x x^2]", "[ones(size(x)) x.^2]"],
      "Columns 1, x, x² — the column of ones gives β₀, and x.^2 squares entry by entry (x^2 is a matrix power and fails for a column)."),
  ],
};
