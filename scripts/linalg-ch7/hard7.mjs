// LINALG1 chapter 7 — exam-level Hard level for the lessons (2026-12 upgrade): 3 chained hard practice questions per
// lesson (3×4 and 3×3 maps, parameters with a quadratic and a rejected root, maps rebuilt from non-standard images,
// projections onto a plane, composite reflections, inverses through two maps, "T: ℝⁿ → ℝᵐ" dimension counts, [T]_B
// from an eigenbasis). New second challenges for 7.6 (a 3×5 map: kernel, range and all four dimensions) and 7.7 (an
// eigenbasis makes [T]_B diagonal, then [T(x)]_B). Every value is computed from the matrix shown and checked here.
import { q, num, choice, vec, dir, cv } from "./lib.mjs";
import { matSvg } from "./ws/fig2.mjs";
import { steps, autoPlan, mmul, inverse } from "./bank/la.mjs";
import { M, vt, T, info, red, coords, mulv } from "./xk7.mjs";

const S = String.raw;
const must = (ok, msg) => { if (!ok) throw new Error(`hard7: ${msg}`); };
const same = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
const comb = (cs, vs) => vs[0].map((_, i) => vs.reduce((s, u, k) => s + cs[k] * u[i], 0));
const augS = (A, b, intro) => steps(A.map((r, i) => [...r, b[i]]), autoPlan(A.map((r, i) => [...r, b[i]])), { intro }).steps;
const prodS = (A, x) => S`${M(A)}${cv(...x)}=${cv(...mulv(A, x))}`;

// ---------- 7.1 ----------
const A11 = [[1, 2, 0, 1], [0, 1, 1, -1], [1, 3, 2, 0]], b11 = [4, 1, 6];
const I11 = info(A11.map((r, i) => [...r, b11[i]]));
must(info(A11).rank === 3 && same(info(A11).nul[0], [-3, 1, 0, 1]) && same(mulv(A11, [4, 0, 1, 0]), b11), "7.1a");
const A12 = [[1, 2, 1], [0, 1, 1], [1, 3, 2]];
must(info(A12).rank === 2 && [2, -1].every((h) => info(A12.map((r, i) => [...r, [h, 2, h * h][i]])).rank === 2) && info(A12.map((r, i) => [...r, [0, 2, 0][i]])).rank === 3, "7.1b");
const A13 = [[1, 0, 2], [0, 1, -1], [2, 1, 0]];
must(same(mulv(A13, [1, 1, 1]), [3, 0, 3]) && same(mulv(A13, [1, 0, 0]), [1, 0, 2]), "7.1c");
export const H71 = { qs: [
  q("hard", S`\(T:\mathbb R^4\to\mathbb R^3\), \(T(\vec x)=A\vec x\) with \(A=${M(A11)}\). Solve \(T(\vec x)=${vt(b11)}\) and give the solution with \(x_4=0\).`, vec(4, 0, 1, 0),
    "Reduce [A | b]; x₄ is free.", [...augS(A11, b11, S`Reduce \([\,A\mid\vec b\,]\)`),
      S`\(x_4=t\) free: \(\vec x=${vt(I11.R.map((r) => r[4]).concat(0))}+t(-3,1,0,1)\). Set \(x_4=t=0\).`,
      S`Check: \(${prodS(A11, [4, 0, 1, 0])}\) ✓.`], S`\((4,0,1,0)\)`),
  q("hard", S`\(A=${M(A12)}\). Find every \(h\) for which \(\vec b=(h,\ 2,\ h^2)\) is in the range of \(T(\vec x)=A\vec x\). Enter the sum of all such \(h\).`, num(1),
    "Reduce [A | b] with a symbolic b; the zero row gives the condition.", [S`\(R_3\to R_3-R_1\), then \(R_3\to R_3-R_2\): the last row becomes \([\,0\ 0\ 0\mid b_3-b_1-b_2\,]\). So \(\vec b\) is in the range exactly when \(b_3=b_1+b_2\).`,
      S`\(h^2=h+2\Rightarrow h^2-h-2=(h-2)(h+1)=0\): \(h=2\) or \(h=-1\).`, S`Check \(h=2\): \((2,2,4)\), \(4=2+2\) ✓; \(h=-1\): \((-1,2,1)\), \(1=-1+2\) ✓. Sum \(1\).`], S`\(1\)`),
  q("hard", S`\(A=${M(A13)}\). \(T(\vec x)=A\vec x\) maps the line \(\vec x=(1,0,0)+t(1,1,1)\) to a line. Find a direction vector of the image line.`, dir(1, 0, 1),
    "T(p + t d) = T(p) + t T(d).", [S`By linearity \(T(\vec p+t\vec d)=A\vec p+t\,A\vec d\).`,
      S`\(A\vec p=${prodS(A13, [1, 0, 0])}\) and \(A\vec d=${prodS(A13, [1, 1, 1])}\).`, S`The image is \((1,0,2)+t(3,0,3)\): direction \((3,0,3)\), or \((1,0,1)\).`], S`\((1,0,1)\)`),
] };

// ---------- 7.2 ----------
const V21 = [[1, 1, 0], [0, 1, 1], [1, 0, 1]], W21 = [[1, 2], [0, -1], [3, 1]];
must(same(comb([3, 1, 2], V21), [5, 4, 3]) && same(comb([3, 1, 2], W21), [9, 7]), "7.2a");
must(same(comb([6, -1], [[1, 2], [2, 5]]), [4, 7]) && same(comb([6, -1], [[3, -1, 4], [1, 1, 0]]), [17, -7, 24]), "7.2c");
export const H72 = { qs: [
  q("hard", S`\(T:\mathbb R^3\to\mathbb R^2\) is linear with \(T(1,1,0)=(1,2)\), \(T(0,1,1)=(0,-1)\), \(T(1,0,1)=(3,1)\). Find \(T(5,4,3)\).`, vec(9, 7),
    "Write (5,4,3) as a combination of the three inputs first.", [...augS(T(V21), [5, 4, 3], S`Solve \(a(1,1,0)+b(0,1,1)+c(1,0,1)=(5,4,3)\)`),
      S`\(a=3\), \(b=1\), \(c=2\). Check: \(3(1,1,0)+(0,1,1)+2(1,0,1)=(5,4,3)\) ✓.`, S`\(T(5,4,3)=3(1,2)+(0,-1)+2(3,1)=(3+0+6,\ 6-1+2)=(9,7)\).`], S`\((9,7)\)`),
  q("hard", S`\(T(x_1,x_2)=\big(x_1-x_2,\ (k^2-k-2)\,x_1^2,\ 3x_2+k-2\big)\). Find the value of \(k\) for which \(T\) is linear.`, num(2),
    "A linear map has no x₁² term and no constant term.", [S`The \(x_1^2\) term must vanish: \(k^2-k-2=(k-2)(k+1)=0\), so \(k=2\) or \(k=-1\).`,
      S`\(T(\vec 0)=(0,\ 0,\ k-2)\) must be \(\vec 0\): \(k=2\). This rejects \(k=-1\) (then \(T(\vec 0)=(0,0,-3)\)).`, S`For \(k=2\): \(T(x_1,x_2)=(x_1-x_2,\ 0,\ 3x_2)=${M([[1, -1], [0, 0], [0, 3]])}\vec x\), a matrix map, so linear.`], S`\(2\)`),
  q("hard", S`\(T\) is linear with \(T(1,2)=(3,-1,4)\) and \(T(2,5)=(1,1,0)\). Find \(T(4,7)\).`, vec(17, -7, 24),
    "Solve a(1,2) + b(2,5) = (4,7).", [...augS([[1, 2], [2, 5]], [4, 7], S`Solve \(a(1,2)+b(2,5)=(4,7)\)`),
      S`\(a=6\), \(b=-1\). Check: \(6(1,2)-(2,5)=(4,7)\) ✓.`, S`\(T(4,7)=6(3,-1,4)-(1,1,0)=(17,-7,24)\).`], S`\((17,-7,24)\)`),
] };

// ---------- 7.3 ----------
const X31 = T([[1, 0, 1], [1, 1, 0], [0, 1, 1]]), Y31 = T([[2, 1, 0], [1, 0, 1], [1, 1, 1]]), A31 = mmul(Y31, inverse(X31));
must(same(A31.flat(), [1, 0, 1, 0, 0, 1, 0, 1, 0]) && same(mulv(A31, [1, 2, 3]), [4, 3, 2]), "7.3a");
const C32 = [[0, 3, -2], [-3, 0, 1], [2, -1, 0]];
must(info(C32).rank === 2 && same(mulv(C32, [1, 2, 3]), [0, 0, 0]), "7.3b");
export const H73 = { qs: [
  q("hard", S`\(T:\mathbb R^3\to\mathbb R^3\) is linear with \(T(1,0,1)=(2,1,0)\), \(T(1,1,0)=(1,0,1)\), \(T(0,1,1)=(1,1,1)\). Find the standard matrix \(A\), then \(T(1,2,3)\).`, vec(4, 3, 2),
    "A X = Y, where X has the inputs as columns and Y the images; reduce [Xᵀ | Yᵀ].", [S`\(AX=Y\) with \(X=${M(X31)}\), \(Y=${M(Y31)}\). Transposing, \(X^{T}A^{T}=Y^{T}\): reduce \([\,X^{T}\mid Y^{T}\,]\).`,
      ...steps(T(X31).map((r, i) => [...r, ...T(Y31)[i]]), autoPlan(T(X31).map((r, i) => [...r, ...T(Y31)[i]]), { cols: 3 }), { intro: "Start" }).steps,
      S`The right block is \(A^{T}\), so \(A=${M(A31)}\). Check: \(A${cv(1, 0, 1)}=${cv(2, 1, 0)}\) ✓.`, S`\(T(1,2,3)=${prodS(A31, [1, 2, 3])}\).`], S`\((4,3,2)\)`),
  q("hard", S`\(T(\vec x)=\vec x\times(1,2,3)\) on \(\mathbb R^3\). Find its standard matrix and its rank.`, num(2),
    "Columns are T(e₁), T(e₂), T(e₃).", [S`\(T(\vec e_1)=(0,-3,2)\), \(T(\vec e_2)=(3,0,-1)\), \(T(\vec e_3)=(-2,1,0)\), so \(A=${M(C32)}\).`,
      ...red(C32, "Row reduce A"), S`Two pivots: rank 2. (The kernel is the line through \((1,2,3)\): \(${prodS(C32, [1, 2, 3])}\) ✓.)`], S`\(2\)`),
  q("hard", S`\(T\) is the orthogonal projection of \(\mathbb R^3\) onto the plane \(x_1+x_2+x_3=0\). Find the \((1,2)\) entry of its standard matrix.`, num(-1 / 3),
    "proj onto the plane = x − proj onto the normal n = (1,1,1).", [S`\(T(\vec x)=\vec x-\dfrac{\vec x\cdot\vec n}{\vec n\cdot\vec n}\vec n\) with \(\vec n=(1,1,1)\), \(\vec n\cdot\vec n=3\).`,
      S`\(T(\vec e_2)=(0,1,0)-\tfrac13(1,1,1)=\left(-\tfrac13,\ \tfrac23,\ -\tfrac13\right)\): column 2 of \(A=I-\tfrac13\vec n\vec n^{T}\).`, S`Entry \((1,2)\) is \(-\tfrac13\). Check: \(\vec n\cdot T(\vec e_2)=-\tfrac13+\tfrac23-\tfrac13=0\) ✓ (it lies in the plane).`], S`\(-\tfrac{1}{3}\)`),
] };

// ---------- 7.4 ----------
const Rf = [[-3 / 5, 4 / 5], [4 / 5, 3 / 5]], R90 = [[0, -1], [1, 0]], C41 = mmul(R90, Rf);
must(same(C41.flat(), [-4 / 5, -3 / 5, -3 / 5, 4 / 5]) && same(mulv(C41, [1, -3]), [1, -3]), "7.4a");
must(same([[9, 3], [3, 1]].map((r) => (r[0] * 2 + r[1] * 4) / 10), [3, 1]) && (2 - 3) * 3 + (4 - 1) * 1 === 0, "7.4b");
export const H74 = { qs: [
  q("hard", S`\(T\) reflects \(\mathbb R^2\) in the line \(x_2=2x_1\), then rotates by \(90^\circ\) counterclockwise. The composite is a reflection in a line \(x_2=mx_1\). Find \(m\).`, num(-3),
    "Multiply R₉₀ · Ref and read the reflection's line from the vector it fixes.", [S`Reflection in the line through \((1,2)\): \(\cos2\theta=\tfrac{1-4}{5}=-\tfrac35\), \(\sin2\theta=\tfrac45\): \(\operatorname{Ref}=\tfrac15${M([[-3, 4], [4, 3]])}\).`,
      S`\(R_{90}\operatorname{Ref}=${M([[0, -1], [1, 0]])}\tfrac15${M([[-3, 4], [4, 3]])}=\tfrac15${M([[-4, -3], [-3, 4]])}\), det \(=\tfrac{-16-9}{25}=-1\): a reflection.`,
      S`Its line is the fixed direction: \(\tfrac15${M([[-4, -3], [-3, 4]])}${cv(1, -3)}=\tfrac15${cv("-4+9", "-3-12")}=${cv(1, -3)}\) ✓. So the line is through \((1,-3)\): \(m=-3\).`], S`\(-3\)`),
  q("hard", S`Using the projection matrix onto the line \(x_1=3x_2\), find the point of that line closest to \((2,4)\).`, vec(3, 1),
    "P = u uᵀ/(uᵀu) with u = (3,1).", [S`\(\vec u=(3,1)\), \(\vec u^{T}\vec u=10\): \(P=\tfrac1{10}${M([[9, 3], [3, 1]])}\).`,
      S`\(P${cv(2, 4)}=\tfrac1{10}${cv("18+12", "6+4")}=\tfrac1{10}${cv(30, 10)}=${cv(3, 1)}\).`, S`Check: \((2,4)-(3,1)=(-1,3)\) and \((-1,3)\cdot(3,1)=-3+3=0\) ✓ (perpendicular to the line).`], S`\((3,1)\)`),
  q("hard", S`\(T\) rotates by \(60^\circ\), then stretches by a factor 2 in the \(x_1\)-direction. Find the area of the image of the triangle with vertices \((0,0)\), \((3,0)\), \((0,2)\).`, num(6),
    "Area scales by |det| of the composite.", [S`\(\det(\text{rotation})=1\), \(\det${M([[2, 0], [0, 1]])}=2\), so \(\det(\text{composite})=2\cdot1=2\).`,
      S`Original area \(\tfrac12(3)(2)=3\).`, S`Image area \(=|\det|\cdot3=2\cdot3=6\).`], S`\(6\)`),
] };

// ---------- 7.5 ----------
const S51 = [[1, 0, 2], [0, 1, -1]], T51 = [[1, 1], [2, 0], [1, 3]], ST = mmul(S51, T51);
must(same(ST.flat(), [3, 7, 1, -3]) && info(mmul(T51, S51)).rank === 2, "7.5a");
const A52 = [[1, 2, 0], [0, 1, 1], [1, 0, 2]];
must(same(mulv(A52, [1, 2, 1]), [5, 3, 3]), "7.5b");
must(same(mulv([[1, 2], [0, 1]], mulv([[2, 1], [1, 1]], [-1, 3])), [5, 2]), "7.5c");
export const H75 = { qs: [
  q("hard", S`\(S:\mathbb R^3\to\mathbb R^2\) has matrix \(${M(S51)}\) and \(T:\mathbb R^2\to\mathbb R^3\) has matrix \(${M(T51)}\). Find \(\det\) of the matrix of \(S\circ T\).`, num(-16),
    "S∘T has matrix (2×3)(3×2) = 2×2.", [S`\([S\circ T]=${M(S51)}${M(T51)}=${M([["1+0+2", "1+0+6"], ["0+2-1", "0+0-3"]])}=${M(ST)}\).`,
      S`\(\det=3(-3)-7(1)=-9-7=-16\).`, S`(\(T\circ S\) is \(3\times3\) but has rank at most 2, so it is never invertible.)`], S`\(-16\)`),
  q("hard", S`\(T(\vec x)=A\vec x\) with \(A=${M(A52)}\). Find \(T^{-1}(5,3,3)\).`, vec(1, 2, 1),
    "T⁻¹(b) is the solution of Ax = b.", [...augS(A52, [5, 3, 3], S`Reduce \([\,A\mid\vec b\,]\)`),
      S`Check: \(${prodS(A52, [1, 2, 1])}\) ✓.`], S`\((1,2,1)\)`),
  q("hard", S`\(T\) and \(S\) have matrices \(A=${M([[2, 1], [1, 1]])}\) and \(B=${M([[1, 2], [0, 1]])}\). Find \((S\circ T)^{-1}(5,2)\).`, vec(-1, 3),
    "(S∘T)⁻¹ = T⁻¹∘S⁻¹: undo S first.", [S`Undo \(S\): solve \(B\vec y=(5,2)\): \(y_2=2\), \(y_1+4=5\Rightarrow y_1=1\).`,
      S`Undo \(T\): solve \(A\vec x=(1,2)\): \(2x_1+x_2=1\), \(x_1+x_2=2\Rightarrow x_1=-1\), \(x_2=3\).`, S`Check: \(A${cv(-1, 3)}=${cv(1, 2)}\), \(B${cv(1, 2)}=${cv(5, 2)}\) ✓.`], S`\((-1,3)\)`),
] };

// ---------- 7.6 ----------
const A62 = (h) => [[1, 2, 0, 1], [2, 4, 1, 3], [3, 6, h, h * h + 3 * h]];
must([1, -3].every((h) => info(A62(h)).rank === 2) && [0, 2, -1].every((h) => info(A62(h)).rank === 3), "7.6b");
const A63 = [[1, -1, 0, 2], [0, 1, 1, -1], [1, 0, 1, 1]];
must(info(A63).rank === 2 && same(mulv(A63, [1, 2, 3, 4]), [7, 1, 8]) && same(mulv(A63, [8, 1, 0, 0]), [7, 1, 8]), "7.6c");
// the new second challenge: a 3×5 map
const A6 = [[1, 2, 0, 1, -1], [2, 4, 1, 4, 0], [1, 2, 1, 3, 1]], I6 = info(A6);
must(I6.rank === 2 && same(I6.piv, [0, 2]) && I6.nul.length === 3 && T(A6).every((c) => c[0] - c[1] + c[2] === 0), "7.6 item");
export const H76 = {
  item: ["Kernel, range and all four dimensions of a 3×5 map", S`\(T:\mathbb R^5\to\mathbb R^3\), \(T(\vec x)=A\vec x\) with \(A=${M(A6)}\). (a) Find a basis of \(\ker T\). (b) Find a basis of the range and an equation describing it. (c) Give \(\dim\ker T\), \(\operatorname{rank}A\), \(\dim\operatorname{Row}A\), \(\dim\operatorname{Null}A^{T}\), and decide whether \(T\) is one-to-one or onto.`,
    [...red(A6, "Row reduce A"),
      S`Pivots in columns 1 and 3; \(x_2=r\), \(x_4=s\), \(x_5=t\) free: \(x_1=-2r-s+t\), \(x_3=-2s-2t\). \(\ker T=\operatorname{span}\{${I6.nul.map(vt).join(",\\ ")}\}\).`,
      S`Check one: \(${prodS(A6, I6.nul[1])}\) ✓ (the others the same way).`,
      S`Range \(=\operatorname{Col}A=\operatorname{span}\{(1,2,1),(0,1,1)\}\) (pivot columns of \(A\)). Since \(R_3=R_2-R_1\) in \(A\), every \(\vec b=A\vec x\) has \(b_3=b_2-b_1\): the range is the plane \(b_1-b_2+b_3=0\). Check: \(1-2+1=0\), \(0-1+1=0\) ✓.`,
      S`\(\dim\ker T=3\), \(\operatorname{rank}A=\dim\operatorname{Row}A=2\), \(\dim\operatorname{Null}A^{T}=3-2=1\) (spanned by \((1,-1,1)\)). Rank–nullity: \(2+3=5\) ✓ and \(2+1=3\) ✓.`,
      S`Not one-to-one (\(\ker T\ne\{\vec 0\}\)); not onto (rank \(2<3\)).`],
    S`\(\ker T\) has dimension 3, the range is the plane \(b_1-b_2+b_3=0\); dims \(3,2,2,1\); neither one-to-one nor onto`,
    matSvg(I6.R, [[0, 0], [1, 2]], false)],
  qs: [
    q("hard", S`\(T:\mathbb R^9\to\mathbb R^6\), \(T(\vec x)=A\vec x\), and \(\dim\ker T=5\). Find \(\dim\operatorname{Null}(A^{T})\).`, num(2),
      "A is 6×9; use rank–nullity twice.", [S`\(A\) has 6 rows and 9 columns (\(m\times n\) for \(T:\mathbb R^n\to\mathbb R^m\)).`,
        S`\(\operatorname{rank}A=9-\dim\ker T=9-5=4\).`, S`\(A^{T}\) is \(9\times6\) with rank 4: \(\dim\operatorname{Null}A^{T}=6-4=2\). (\(T\) is not onto.)`], S`\(2\)`),
    q("hard", S`\(A=${M([[1, 2, 0, 1], [2, 4, 1, 3], [3, 6, "h", "h^2+3h"]])}\). For which \(h\) is \(T(\vec x)=A\vec x\) NOT onto \(\mathbb R^3\)? Enter the sum of all such \(h\).`, num(-2),
      "Reduce; the last row must not be all zero.", [S`\(R_2\to R_2-2R_1\): \((0,0,1,1)\). \(R_3\to R_3-3R_1\): \((0,0,h,h^2+3h-3)\). \(R_3\to R_3-hR_2\): \((0,0,0,h^2+2h-3)\).`,
        S`Not onto exactly when that row is zero: \(h^2+2h-3=(h-1)(h+3)=0\), \(h=1\) or \(h=-3\).`, S`Sum \(1+(-3)=-2\). (For every other \(h\), rank 3: onto, with \(\dim\ker T=1\).)`], S`\(-2\)`),
    q("hard", S`\(A=${M(A63)}\). Find the \(\vec x\) with \(x_3=x_4=0\) and \(T(\vec x)=T(1,2,3,4)\), where \(T(\vec x)=A\vec x\).`, vec(8, 1, 0, 0),
      "First compute b = T(1,2,3,4), then solve with x₃ = x₄ = 0.", [S`\(\vec b=${prodS(A63, [1, 2, 3, 4])}\).`,
        S`With \(x_3=x_4=0\): \(x_1-x_2=7\), \(x_2=1\), \(x_1=8\) (row 3 \(x_1=8\) ✓).`, S`Check: \(${prodS(A63, [8, 1, 0, 0])}\) ✓, and \((8,1,0,0)-(1,2,3,4)=(7,-1,-3,-4)\in\ker T\).`], S`\((8,1,0,0)\)`),
  ] };

// ---------- 7.7 ----------
const A71 = [[2, 1, 1], [1, 2, 1], [1, 1, 2]], B71 = [[1, -1, 0], [1, 1, 1], [0, 1, -1]];
must(same(mulv(A71, B71[0]), B71[0]) && same(mulv(A71, B71[1]), [4, 4, 4]) && same(mulv(A71, B71[2]), B71[2]), "7.7a");
const P72 = [[1, 1], [1, 2]], A72 = [[1, 2], [0, 3]], BT = mmul(mmul(inverse(P72), A72), P72);
must(same(BT.flat(), [3, 4, 0, 1]), "7.7b");
must(same(coords([[1, 0], [1, 1]], [3, 2]), [1, 2]) && same(comb([4, 6], [[1, 0], [1, 1]]), [10, 6]), "7.7c");
// the new second challenge: an eigenbasis
const P7 = [[1, 0, 1], [1, 1, 1], [0, 1, 1]], A7 = [[2, 1, -1], [-1, 2, 1], [-1, 1, 2]], x7 = [2, 3, 4];
must(P7.every((b, j) => same(mulv(A7, b), b.map((t) => t * (j + 1)))), "7.7 eigen");
const c7 = coords(P7, x7);
must(same(c7, [1, 1, 2]) && same(mulv(A7, x7), [3, 8, 9]) && same(comb([1, 2, 6], P7), [3, 8, 9]), "7.7 item");
export const H77 = {
  item: ["An eigenbasis makes the matrix diagonal", S`\(T(\vec x)=A\vec x\) with \(A=${M(A7)}\) and \(\mathcal B=\{\vec b_1,\vec b_2,\vec b_3\}=\{${P7.map(vt).join(",\\ ")}\}\). (a) Find \([T]_{\mathcal B}\). (b) For \(\vec x=${vt(x7)}\), find \([\vec x]_{\mathcal B}\) and \([T(\vec x)]_{\mathcal B}\). (c) Rebuild \(T(\vec x)\) from (b) and check it against \(A\vec x\).`,
    [S`Column \(j\) of \([T]_{\mathcal B}\) is \([T(\vec b_j)]_{\mathcal B}\). Compute each image: \(${prodS(A7, P7[0])}\), \(${prodS(A7, P7[1])}=2\vec b_2\), \(${prodS(A7, P7[2])}=3\vec b_3\).`,
      S`So \(T(\vec b_1)=1\vec b_1\), \(T(\vec b_2)=2\vec b_2\), \(T(\vec b_3)=3\vec b_3\): each \(\vec b_j\) is an eigenvector and \([T]_{\mathcal B}=${M([[1, 0, 0], [0, 2, 0], [0, 0, 3]])}=D\) (this is \(P^{-1}AP\) with \(P=[\,\vec b_1\ \vec b_2\ \vec b_3\,]\)).`,
      ...augS(T(P7), x7, S`(b) Solve \(P\vec c=\vec x\)`),
      S`\([\vec x]_{\mathcal B}=(1,1,2)\), so \([T(\vec x)]_{\mathcal B}=D${cv(1, 1, 2)}=${cv(1, 2, 6)}\).`,
      S`(c) \(T(\vec x)=1(1,0,1)+2(1,1,1)+6(0,1,1)=(3,8,9)\). Directly: \(${prodS(A7, x7)}\) ✓.`],
    S`\([T]_{\mathcal B}=\operatorname{diag}(1,2,3)\); \([\vec x]_{\mathcal B}=(1,1,2)\), \([T(\vec x)]_{\mathcal B}=(1,2,6)\), \(T(\vec x)=(3,8,9)\)`,
    matSvg([[1, 0, 0], [0, 2, 0], [0, 0, 3]], [[0, 0], [1, 1], [2, 2]], false)],
  qs: [
    q("hard", S`\(A=${M(A71)}\) and \(\mathcal B=\{${B71.map(vt).join(",\\ ")}\}\). Find the \((2,2)\) entry of \([T]_{\mathcal B}\) for \(T(\vec x)=A\vec x\).`, num(4),
      "Compute A b_j for each basis vector.", [S`\(${prodS(A71, B71[0])}=1\vec b_1\), \(${prodS(A71, B71[1])}=4\vec b_2\), \(${prodS(A71, B71[2])}=1\vec b_3\).`,
        S`Each \(\vec b_j\) is an eigenvector, so \([T]_{\mathcal B}=\operatorname{diag}(1,4,1)\).`, S`The \((2,2)\) entry is \(4\).`], S`\(4\)`),
    q("hard", S`\(T(\vec x)=${M(A72)}\vec x\) and \(\mathcal B=\{(1,1),(1,2)\}\). Find the \((1,2)\) entry of \([T]_{\mathcal B}=P^{-1}AP\).`, num(4),
      "P has the basis vectors as columns.", [S`\(P=${M(P72)}\), \(\det P=1\), \(P^{-1}=${M([[2, -1], [-1, 1]])}\).`,
        S`\(AP=${M(A72)}${M(P72)}=${M([[3, 5], [3, 6]])}\).`, S`\(P^{-1}AP=${M([[2, -1], [-1, 1]])}${M([[3, 5], [3, 6]])}=${M([["6-3", "10-6"], ["-3+3", "-5+6"]])}=${M(BT)}\).`], S`\(4\)`),
    q("hard", S`\([T]_{\mathcal B}=${M([[2, 1], [0, 3]])}\) with \(\mathcal B=\{(1,0),(1,1)\}\). Find \(T(3,2)\).`, vec(10, 6),
      "Coordinates in, multiply, rebuild.", [S`\(c_1(1,0)+c_2(1,1)=(3,2)\): \(c_2=2\), \(c_1=1\): \([\vec x]_{\mathcal B}=(1,2)\).`,
        S`\([T(\vec x)]_{\mathcal B}=${M([[2, 1], [0, 3]])}${cv(1, 2)}=${cv(4, 6)}\).`, S`\(T(\vec x)=4(1,0)+6(1,1)=(10,6)\).`], S`\((10,6)\)`),
  ] };
