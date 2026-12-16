// MFM2P unit 6 (polynomials & factoring) — Hard level: 2 worked challenges + 3 checked questions per lesson.
import { S, q, expr, factored, num, fig } from "./lib.mjs";

/** area-model rectangle split into labelled parts: cols [[w,label]], rows [[h,label]], cells[i][j] text */
const areaModel = (cols, rows, cells, fills = ["blue", "green", "amber", "violet"]) => {
  const items = [];
  let y = 0;
  rows.forEach(([h, lr], i) => {
    let x = 0;
    cols.forEach(([w, lc], j) => {
      items.push({ poly: [[x, -y], [x + w, -y], [x + w, -y - h], [x, -y - h]], fill: fills[(i + j) % fills.length], color: "gray" });
      items.push({ text: cells[i][j], at: [x + w / 2, -y - h / 2], bold: true });
      if (i === 0) items.push({ text: lc, at: [x + w / 2, 0.7] });
      x += w;
    });
    items.push({ text: lr, at: [-0.9, -y - h / 2], anchor: "end" });
    y += h;
  });
  return fig({ w: 260, items });
};

export const H = {
  "6.1": [[
    ["A rectangle with a hole", S`A rectangular sheet is \(2x+3\) by \(x+5\). A square \(x\) by \(x\) is cut out of it. Write a simplified expression for the remaining area, and evaluate it when \(x=4\).`,
      [S`Sheet: \((2x+3)(x+5)=2x^2+10x+3x+15=2x^2+13x+15\).`,
        S`Remove the square: \(2x^2+13x+15-x^2=x^2+13x+15\).`,
        S`At \(x=4\): \(16+52+15=83\).`,
        S`Check: the sheet is \(11\) by \(9\) \((99)\), minus \(16\), leaves \(83\) ✓.`],
      S`\(x^2+13x+15\); \(83\) square units`,
      fig({ w: 260, items: [{ poly: [[0, 0], [11, 0], [11, 9], [0, 9]], fill: "blue", color: "blue" }, { poly: [[1, 1], [5, 1], [5, 5], [1, 5]], fill: "white", color: "red", dash: true }, { text: "x by x", at: [3, 3], color: "red", bold: true }, { dim: [[0, 0], [11, 0]], label: "2x + 3", off: -0.8 }, { dim: [[11, 0], [11, 9]], label: "x + 5", off: -1.4 }] })],
    ["Square, then subtract a product", S`Simplify \((3x-2)^2-(x+3)(x-3)\).`,
      [S`Square the binomial: \((3x-2)^2=9x^2-12x+4\) (first squared, twice the product, last squared).`,
        S`Difference of squares: \((x+3)(x-3)=x^2-9\).`,
        S`Subtract the whole product: \(9x^2-12x+4-x^2+9\).`,
        S`\(8x^2-12x+13\). Check with \(x=1\): \(1-(-8)=9\) and \(8-12+13=9\) ✓.`],
      S`\(8x^2-12x+13\)`],
  ], [
    q("expand", S`Expand and simplify \((x-7)(x+2)\).`, expr("x^2-5x-14"),
      "Multiply each term by each term.", [S`\(x^2+2x-7x-14\).`, S`\(x^2-5x-14\).`], S`\(x^2-5x-14\)`),
    q("coefficients", S`Expand and simplify \((2a+5)(3a-1)\).`, expr("6a^2+13a-5"),
      "Four products, then collect.", [S`\(6a^2-2a+15a-5\).`, S`\(6a^2+13a-5\).`], S`\(6a^2+13a-5\)`),
    q("combine", S`Simplify \(2(x+3)^2-(x+1)(x+5)\).`, expr("x^2+6x+13"),
      "Expand each part fully before subtracting.", [S`\(2(x^2+6x+9)=2x^2+12x+18\).`, S`\((x+1)(x+5)=x^2+6x+5\).`, S`\(2x^2+12x+18-x^2-6x-5=x^2+6x+13\).`], S`\(x^2+6x+13\)`),
  ]],

  "6.2": [[
    ["Find the length from the area", S`A rectangle has area \(15x^2+20x\) and width \(5x\). Find its length and its perimeter.`,
      [S`Common factor: \(15x^2+20x=5x(3x+4)\).`,
        S`Area \(=\) width \(\times\) length, so the length is \(3x+4\).`,
        S`Perimeter: \(2(5x)+2(3x+4)=10x+6x+8=16x+8\).`,
        S`Check with \(x=2\): area \(60+40=100\) and \(10\times10=100\) ✓.`],
      S`length \(3x+4\); perimeter \(16x+8\)`,
      areaModel([[6, "3x"], [3, "+ 4"]], [[4, "5x"]], [["15x²", "20x"]])],
    ["Factor by grouping", S`Factor \(x^3-5x^2+4x-20\) completely.`,
      [S`Group in pairs: \((x^3-5x^2)+(4x-20)\).`,
        S`Common factor in each pair: \(x^2(x-5)+4(x-5)\).`,
        S`Factor out the common binomial \((x-5)\): \((x-5)(x^2+4)\).`,
        S`Check: \((x-5)(x^2+4)=x^3+4x-5x^2-20\) ✓. (\(x^2+4\) doesn't factor further.)`],
      S`\((x-5)(x^2+4)\)`],
  ], [
    q("GCF", S`Factor \(9a^2b-15ab^2\) completely.`, factored("3ab(3a-5b)"),
      "The GCF has a number and both variables.", [S`GCF \(=3ab\).`, S`\(3ab(3a-5b)\).`], S`\(3ab(3a-5b)\)`),
    q("grouping", S`Factor \(2x^3+6x^2-x-3\).`, factored("(x+3)(2x^2-1)"),
      "Take −1 out of the second pair.", [S`\(2x^2(x+3)-1(x+3)\).`, S`\((x+3)(2x^2-1)\).`], S`\((x+3)(2x^2-1)\)`),
    q("binomial factor", S`Factor \(4x(x-3)+7(x-3)\).`, factored("(x-3)(4x+7)"),
      "(x − 3) is a common factor.", [S`\((x-3)(4x+7)\).`], S`\((x-3)(4x+7)\)`),
  ]],

  "6.3": [[
    ["Dimensions from an area", S`A rectangle has area \(x^2+11x+28\). Find expressions for its length and width, then its dimensions and perimeter when \(x=3\).`,
      [S`Find two numbers that multiply to \(28\) and add to \(11\): \(4\) and \(7\).`,
        S`\(x^2+11x+28=(x+4)(x+7)\).`,
        S`At \(x=3\): \(7\) by \(10\). Check: \(9+33+28=70=7\times10\) ✓.`,
        S`Perimeter: \(2(7+10)=34\).`],
      S`\((x+4)(x+7)\); \(7\) by \(10\); perimeter \(34\)`,
      areaModel([[5, "x"], [4, "+ 7"]], [[5, "x"], [3, "+ 4"]], [["x²", "7x"], ["4x", "28"]])],
    ["Common factor first", S`Factor \(3x^2-6x-72\) completely.`,
      [S`Every term is a multiple of \(3\): \(3(x^2-2x-24)\).`,
        S`Two numbers that multiply to \(-24\) and add to \(-2\): \(-6\) and \(4\).`,
        S`\(3(x-6)(x+4)\).`,
        S`Check: \(3(x^2+4x-6x-24)=3x^2-6x-72\) ✓.`],
      S`\(3(x-6)(x+4)\)`],
  ], [
    q("both negative", S`Factor \(x^2-15x+56\).`, factored("(x-7)(x-8)"),
      "Product +56, sum −15.", [S`\(-7\) and \(-8\).`], S`\((x-7)(x-8)\)`),
    q("opposite signs", S`Factor \(x^2+3x-54\).`, factored("(x+9)(x-6)"),
      "Product −54, sum +3.", [S`\(9\) and \(-6\).`], S`\((x+9)(x-6)\)`),
    q("GCF first", S`Factor \(2x^2+8x-42\) completely.`, factored("2(x+7)(x-3)"),
      "Take out 2 first.", [S`\(2(x^2+4x-21)\).`, S`\(2(x+7)(x-3)\).`], S`\(2(x+7)(x-3)\)`),
  ]],

  "6.4": [[
    ["Difference of squares, two ways", S`Factor \(49x^2-36\). Then use the same pattern to work out \(47\times53\) without a calculator.`,
      [S`\(49x^2=(7x)^2\) and \(36=6^2\): \(49x^2-36=(7x-6)(7x+6)\).`,
        S`\(47\times53=(50-3)(50+3)\) has the form \((a-b)(a+b)=a^2-b^2\).`,
        S`\(50^2-3^2=2500-9=2491\).`],
      S`\((7x-6)(7x+6)\); \(2491\)`,
      fig({ w: 240, items: [{ poly: [[0, 0], [7, 0], [7, 7], [0, 7]], fill: "blue", color: "blue" }, { poly: [[4, 4], [7, 4], [7, 7], [4, 7]], fill: "white", color: "red", dash: true }, { text: "(7x)² − 6²", at: [2.5, 2.5], bold: true }, { text: "6²", at: [5.5, 5.5], color: "red" }, { dim: [[0, 0], [7, 0]], label: "7x", off: -0.7 }] }, "A big square minus a small square")],
    ["A square from its area", S`A square has area \(16x^2+24x+9\). Find its side length and its perimeter.`,
      [S`Is it a perfect square? \(16x^2=(4x)^2\), \(9=3^2\), and \(2(4x)(3)=24x\) ✓.`,
        S`So \(16x^2+24x+9=(4x+3)^2\): the side is \(4x+3\).`,
        S`Perimeter: \(4(4x+3)=16x+12\).`],
      S`side \(4x+3\); perimeter \(16x+12\)`],
  ], [
    q("difference of squares", S`Factor \(25a^2-64\).`, factored("(5a-8)(5a+8)"),
      "(5a)² − 8².", [S`\((5a-8)(5a+8)\).`], S`\((5a-8)(5a+8)\)`),
    q("perfect square", S`Factor \(x^2+18x+81\).`, factored("(x+9)^2"),
      "81 = 9² and 18 = 2(9).", [S`\((x+9)^2\).`], S`\((x+9)^2\)`),
    q("GCF first", S`Factor \(3x^2-75\) completely.`, factored("3(x-5)(x+5)"),
      "Take out 3 first.", [S`\(3(x^2-25)\).`, S`\(3(x-5)(x+5)\).`], S`\(3(x-5)(x+5)\)`),
  ]],
};
