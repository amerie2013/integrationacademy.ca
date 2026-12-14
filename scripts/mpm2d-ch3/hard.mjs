// MPM2D chapter 3 — Hard level for every lesson (2 worked challenges + 3 checked hard questions).
// Each lesson adds `...hardFor("3.x")` just before its wrap-up.
import { hard, q, num, expr, fexpr } from "./lib.mjs";
import { fig, polygon } from "../mth1w-ch5/figs5.mjs";
import { plane } from "../mth1w-ch4/figs4.mjs";

const S = String.raw;
const box = (x0, y0, x1, y1, o = {}) => polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o);

const H = {
  "3.1": [[
    ["A cube of a binomial", S`Expand and simplify \((2x-1)^3\).`,
      [S`Write the cube as a square times one more factor: \((2x-1)^3=(2x-1)^2(2x-1)\).`,
        S`Square first: \((2x-1)^2=4x^2-4x+1\).`,
        S`Multiply every term of the trinomial by \(2x\), then by \(-1\): \((4x^2-4x+1)(2x-1)=8x^3-8x^2+2x-4x^2+4x-1\).`,
        S`Collect like terms: \(8x^3-12x^2+6x-1\).`,
        S`Check with \(x=2\): \((2(2)-1)^3=27\) and \(8(8)-12(4)+6(2)-1=64-48+12-1=27\) ✓.`],
      S`\(8x^3-12x^2+6x-1\)`],
    ["The area of a frame", S`A photo measures \(x+4\) cm by \(x+1\) cm. It sits in a frame that adds \(2\) cm on every side. Write the area of the frame alone as a simplified polynomial.`,
      [S`Outer dimensions: \((x+4)+2+2=x+8\) and \((x+1)+2+2=x+5\).`,
        S`Outer area: \((x+8)(x+5)=x^2+13x+40\). Photo area: \((x+4)(x+1)=x^2+5x+4\).`,
        S`Frame area \(=\) outer \(-\) photo \(=(x^2+13x+40)-(x^2+5x+4)\). The minus sign reaches every term in the second bracket.`,
        S`\(=x^2+13x+40-x^2-5x-4=8x+36\).`,
        S`Check with \(x=6\): outer \(14\times11=154\), photo \(10\times7=70\), frame \(84\); and \(8(6)+36=84\) ✓.`],
      S`\(8x+36\) cm²`,
      fig({ w: 300, items: [...box(0, 0, 14, 11, { sides: ["x + 8", "x + 5", "", ""], fill: "amber", color: "amber" }), ...box(2, 2, 12, 9, { sides: ["x + 4", "x + 1", "", ""], fill: "blue" }), { text: "photo", at: [7, 5.5], bold: true }, { dim: [[12, 9], [14, 9]], label: "2", off: 0.6 }] })],
  ], [
    q("difference of products", S`Expand and simplify \((x+3)(x-3)-(x-2)^2\).`, expr("4x-13"),
      "Expand each product, then subtract the whole second result.", [S`\(x^2-9-(x^2-4x+4)\).`, S`\(=x^2-9-x^2+4x-4=4x-13\).`], S`\(4x-13\)`),
    q("binomial times trinomial", S`Expand and simplify \((x-2)(x^2+2x+4)\).`, expr("x^3-8"),
      "Multiply x by each term, then −2 by each term.", [S`\(x^3+2x^2+4x-2x^2-4x-8\).`, S`\(=x^3-8\).`], S`\(x^3-8\)`),
    q("constants outside", S`Expand and simplify \(3(2x-1)^2-2(x+4)(x-4)\).`, expr("10x^2-12x+35"),
      "Expand the products first, then multiply by 3 and by −2.", [S`\(3(4x^2-4x+1)-2(x^2-16)\).`, S`\(=12x^2-12x+3-2x^2+32=10x^2-12x+35\).`], S`\(10x^2-12x+35\)`),
  ]],

  "3.2": [[
    ["Grouping after rearranging", S`Factor \(ab-12+4a-3b\).`,
      [S`Grouping the terms as written fails: \(ab-12\) has no common factor. Rearrange so each pair shares a factor: \(ab+4a-3b-12\).`,
        S`Factor each pair: \(a(b+4)-3(b+4)\). Take \(-3\) out of the second pair so the brackets match.`,
        S`Common binomial: \((b+4)(a-3)\).`,
        S`Check by expanding: \((b+4)(a-3)=ab-3b+4a-12\) ✓.`],
      S`\((b+4)(a-3)\)`],
    ["A hidden sign and a hidden factor", S`Factor fully: \(6x(x-4)+9(4-x)\).`,
      [S`The brackets are opposites: \(4-x=-(x-4)\). So \(9(4-x)=-9(x-4)\).`,
        S`Rewrite: \(6x(x-4)-9(x-4)\).`,
        S`Common binomial: \((x-4)(6x-9)\).`,
        S`Look again: \(6x-9\) has a common factor \(3\): \(6x-9=3(2x-3)\).`,
        S`Fully factored: \(3(x-4)(2x-3)\). Check \(x=0\): \(0+9(4)=36\) and \(3(-4)(-3)=36\) ✓.`],
      S`\(3(x-4)(2x-3)\)`],
  ], [
    q("opposite brackets", S`Factor \(4x(3-y)+7(y-3)\).`, fexpr("(3-y)(4x-7)"),
      "y − 3 = −(3 − y).", [S`\(4x(3-y)-7(3-y)\).`, S`\(=(3-y)(4x-7)\).`], S`\((3-y)(4x-7)\)`),
    q("grouping a cubic", S`Factor by grouping: \(x^3-5x^2+2x-10\).`, fexpr("(x-5)(x^2+2)"),
      "Group the first two and the last two terms.", [S`\(x^2(x-5)+2(x-5)\).`, S`\(=(x-5)(x^2+2)\).`], S`\((x-5)(x^2+2)\)`),
    q("GCF with two variables", S`Factor \(12a^2b^3-18a^3b^2+30a^2b^2\).`, fexpr("6a^2b^2(2b-3a+5)"),
      "The GCF is 6a²b².", [S`Divide each term by \(6a^2b^2\): \(2b\), \(-3a\), \(5\).`], S`\(6a^2b^2(2b-3a+5)\)`),
  ]],

  "3.3": [[
    ["A trinomial in disguise", S`Factor \((x+1)^2+5(x+1)-14\).`,
      [S`The same bracket appears twice. Let \(u=x+1\): the expression is \(u^2+5u-14\).`,
        S`Find two numbers with product \(-14\) and sum \(5\): \(7\) and \(-2\). So \(u^2+5u-14=(u+7)(u-2)\).`,
        S`Replace \(u\) by \(x+1\): \((x+1+7)(x+1-2)=(x+8)(x-1)\).`,
        S`Check \(x=0\): \(1+5-14=-8\) and \((8)(-1)=-8\) ✓.`],
      S`\((x+8)(x-1)\)`],
    ["Every value that works", S`Find every integer \(k\) for which \(x^2+kx-12\) can be factored over the integers.`,
      [S`\(x^2+kx-12=(x+m)(x+n)\) needs integers with \(mn=-12\) and \(m+n=k\).`,
        S`Factor pairs of \(-12\) and their sums: \(1,-12\to-11\); \(-1,12\to11\); \(2,-6\to-4\); \(-2,6\to4\); \(3,-4\to-1\); \(-3,4\to1\).`,
        S`These are all the pairs, so \(k\) can only be one of those six sums.`,
        S`Example: \(k=4\) gives \(x^2+4x-12=(x+6)(x-2)\), whose graph crosses the \(x\)-axis at \(-6\) and \(2\).`],
      S`\(k\in\{-11,-4,-1,1,4,11\}\)`,
      plane({ view: { xmin: -8, xmax: 4, ymin: -18, ymax: 8 }, curves: [{ f: (x) => x * x + 4 * x - 12, color: "violet", label: "y = x² + 4x − 12" }], points: [{ x: -6, y: 0, label: "−6" }, { x: 2, y: 0, label: "2" }], step: { x: 1, y: 2 } })],
  ], [
    q("two variables", S`Factor fully: \(-2x^2+4xy+30y^2\).`, fexpr("-2(x-5y)(x+3y)"),
      "Take out −2 first.", [S`\(-2(x^2-2xy-15y^2)\).`, S`Product \(-15\), sum \(-2\): \(-5\) and \(3\): \(-2(x-5y)(x+3y)\).`], S`\(-2(x-5y)(x+3y)\)`),
    q("substitution", S`Factor \((x-2)^2-3(x-2)-10\).`, fexpr("x(x-7)"),
      "Let u = x − 2.", [S`\(u^2-3u-10=(u-5)(u+2)\).`, S`\((x-2-5)(x-2+2)=(x-7)(x)\).`], S`\(x(x-7)\)`),
    q("count the k values", S`How many integers \(k\) make \(x^2+kx+18\) factorable over the integers?`, num(6),
      "List the factor pairs of 18, positive and negative.", [S`Pairs \(1,18\); \(2,9\); \(3,6\) give sums \(19,11,9\); the negative pairs give \(-19,-11,-9\).`], S`\(6\)`),
  ]],

  "3.4": [[
    ["Big a and c", S`Factor \(12x^2-7x-12\).`,
      [S`\(ac=12(-12)=-144\). We need two numbers with product \(-144\) and sum \(-7\).`,
        S`Search the factor pairs of \(144\) whose difference is \(7\): \(9\) and \(16\). So use \(9\) and \(-16\).`,
        S`Split the middle term: \(12x^2+9x-16x-12\).`,
        S`Group: \(3x(4x+3)-4(4x+3)=(4x+3)(3x-4)\).`,
        S`Check \(x=1\): \(12-7-12=-7\) and \((7)(-1)=-7\) ✓.`],
      S`\((4x+3)(3x-4)\)`],
    ["Common factor, two variables, decomposition", S`Factor fully: \(18x^3+3x^2y-6xy^2\).`,
      [S`Common factor \(3x\): \(3x(6x^2+xy-2y^2)\).`,
        S`For \(6x^2+xy-2y^2\): \(ac=-12\), sum \(1\): \(4\) and \(-3\).`,
        S`Split: \(6x^2+4xy-3xy-2y^2=2x(3x+2y)-y(3x+2y)=(3x+2y)(2x-y)\).`,
        S`Fully factored: \(3x(3x+2y)(2x-y)\). Check \(x=y=1\): \(18+3-6=15\) and \(3(5)(1)=15\) ✓.`],
      S`\(3x(3x+2y)(2x-y)\)`],
  ], [
    q("decomposition", S`Factor \(10x^2-11x-6\).`, fexpr("(2x-3)(5x+2)"),
      "ac = −60; find numbers with sum −11.", [S`\(-15\) and \(4\): \(10x^2-15x+4x-6\).`, S`\(5x(2x-3)+2(2x-3)=(2x-3)(5x+2)\).`], S`\((2x-3)(5x+2)\)`),
    q("negative leading coefficient", S`Factor fully: \(-6x^2+7x+20\).`, fexpr("-(2x-5)(3x+4)"),
      "Take out −1 first.", [S`\(-(6x^2-7x-20)\); \(ac=-120\), sum \(-7\): \(-15\) and \(8\).`, S`\(6x^2-15x+8x-20=(2x-5)(3x+4)\), so the answer is \(-(2x-5)(3x+4)\).`], S`\(-(2x-5)(3x+4)\)`),
    q("two variables", S`Factor \(8x^2+2xy-15y^2\).`, fexpr("(2x+3y)(4x-5y)"),
      "ac = −120; find numbers with sum 2.", [S`\(12\) and \(-10\): \(8x^2+12xy-10xy-15y^2\).`, S`\(4x(2x+3y)-5y(2x+3y)=(2x+3y)(4x-5y)\).`], S`\((2x+3y)(4x-5y)\)`),
  ]],

  "3.5": [[
    ["Factor in three layers", S`Factor fully: \(2x^4-32\).`,
      [S`Common factor first: \(2(x^4-16)\).`,
        S`\(x^4-16=(x^2)^2-4^2\) is a difference of squares: \((x^2-4)(x^2+4)\).`,
        S`\(x^2-4\) is again a difference of squares: \((x-2)(x+2)\). \(x^2+4\) is a sum of squares and does not factor.`,
        S`Fully factored: \(2(x-2)(x+2)(x^2+4)\). Check \(x=1\): \(2-32=-30\) and \(2(-1)(3)(5)=-30\) ✓.`],
      S`\(2(x-2)(x+2)(x^2+4)\)`],
    ["Squares of binomials", S`A square of side \(x-1\) is cut from a square of side \(2x+5\). Factor the remaining area, \((2x+5)^2-(x-1)^2\).`,
      [S`It has the form \(A^2-B^2=(A-B)(A+B)\) with \(A=2x+5\) and \(B=x-1\).`,
        S`\(A-B=(2x+5)-(x-1)=x+6\). Keep the brackets: the minus reaches the \(-1\).`,
        S`\(A+B=(2x+5)+(x-1)=3x+4\).`,
        S`Remaining area \(=(x+6)(3x+4)\). Check \(x=2\): \(9^2-1^2=80\) and \((8)(10)=80\) ✓.`],
      S`\((x+6)(3x+4)\)`,
      fig({ w: 260, items: [...box(0, 0, 9, 9, { sides: ["2x + 5", "2x + 5", "", ""], fill: "blue" }), ...box(6, 6, 9, 9, { fill: "red", color: "red" }), { dim: [[6, 6], [9, 6]], label: "x − 1", off: -0.8 }, { text: "cut out", at: [7.5, 7.6], color: "red", bold: true, size: 12 }] })],
  ], [
    q("common factor first", S`Factor fully: \(3x^3-75x\).`, fexpr("3x(x-5)(x+5)"),
      "Take out 3x, then a difference of squares.", [S`\(3x(x^2-25)=3x(x-5)(x+5)\).`], S`\(3x(x-5)(x+5)\)`),
    q("binomial squared", S`Factor \((x+3)^2-16\).`, fexpr("(x-1)(x+7)"),
      "A² − B² with A = x + 3 and B = 4.", [S`\((x+3-4)(x+3+4)\).`, S`\(=(x-1)(x+7)\).`], S`\((x-1)(x+7)\)`),
    q("mental math", S`Use a difference of squares to find \(1003\times997\).`, num(999991),
      "1003 = 1000 + 3 and 997 = 1000 − 3.", [S`\((1000+3)(1000-3)=1000^2-3^2\).`, S`\(=1000000-9=999991\).`], S`\(999991\)`),
  ]],

  "3.6": [[
    ["Two routes to one answer", S`Simplify \((x+3)(2x-1)-(x+3)(x-4)\) and write the result in factored form.`,
      [S`Route 1 (factor first): \((x+3)\) is common: \((x+3)\big[(2x-1)-(x-4)\big]\).`,
        S`Simplify the bracket: \(2x-1-x+4=x+3\). Result: \((x+3)(x+3)=(x+3)^2\).`,
        S`Route 2 (expand first): \((2x^2+5x-3)-(x^2-x-12)=x^2+6x+9\).`,
        S`\(x^2+6x+9\) is a perfect square: \((x+3)^2\) ✓ — both routes agree.`],
      S`\((x+3)^2\)`],
    ["Missing length from an area", S`A rectangle has area \(6x^2+7x-20\) and width \(2x+5\). Find its length and its perimeter.`,
      [S`Factor the area: \(ac=-120\), sum \(7\): \(15\) and \(-8\). \(6x^2+15x-8x-20=3x(2x+5)-4(2x+5)=(2x+5)(3x-4)\).`,
        S`Area \(=\) width \(\times\) length, so the length is \(3x-4\).`,
        S`Perimeter \(=2\big[(2x+5)+(3x-4)\big]=2(5x+1)=10x+2\).`,
        S`Check \(x=2\): area \(24+14-20=18\) and \((9)(2)=18\) ✓.`],
      S`length \(3x-4\); perimeter \(10x+2\)`,
      fig({ w: 300, items: [...box(0, 0, 10, 4, { sides: ["3x − 4", "2x + 5", "", ""], fill: "green", color: "green" }), { text: "A = 6x² + 7x − 20", at: [5, 2], bold: true }] })],
  ], [
    q("three steps", S`Factor fully: \(4x^3-4x^2-24x\).`, fexpr("4x(x-3)(x+2)"),
      "Common factor first.", [S`\(4x(x^2-x-6)\).`, S`\(=4x(x-3)(x+2)\).`], S`\(4x(x-3)(x+2)\)`),
    q("two variables", S`Factor fully: \(50x^2-18y^2\).`, fexpr("2(5x-3y)(5x+3y)"),
      "Common factor 2, then a difference of squares.", [S`\(2(25x^2-9y^2)\).`, S`\(=2(5x-3y)(5x+3y)\).`], S`\(2(5x-3y)(5x+3y)\)`),
    q("perfect square", S`For which positive \(k\) is \(9x^2+kx+49\) a perfect square?`, num(42),
      "It must equal (3x + 7)².", [S`\((3x+7)^2=9x^2+42x+49\).`], S`\(k=42\)`),
  ]],
};

export const hardFor = (code) => hard(...H[code]);
