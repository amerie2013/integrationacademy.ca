// MTH1W chapter 2 — Hard level for every lesson (as in MHF4U/MPM2D): 2 worked challenges + 3 checked hard questions.
// Each lesson adds `...hardFor("2.x")` just before its wrap-up.
import { hard } from "../mhf4u-ch1/lib.mjs";
import { q, num, frac, expr } from "./lib.mjs";
import { fig } from "../mth1w-ch5/figs5.mjs";
import { cylinder } from "../mth1w-ch5/figs5.mjs";
import { plane } from "../mth1w-ch4/figs4.mjs";

const S = String.raw;
const sq = (x, y, fill) => ({ poly: [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], fill, color: fill === "amber" ? "amber" : "blue" });
/** an n-by-n pool of blue squares with one ring of amber border tiles */
const pool = (n) => {
  const items = [];
  for (let i = -1; i <= n; i++) for (let j = -1; j <= n; j++) {
    const border = i === -1 || j === -1 || i === n || j === n;
    items.push(sq(i, j, border ? "amber" : "blue"));
  }
  return fig({ w: 220, items: [...items, { text: `n = ${n}`, at: [n / 2, -1.9], bold: true }] }, `n = ${n}: ${4 * n + 4} border tiles`);
};

const H = {
  "2.1": [[
    ["Border tiles around a pool", S`A square pool is \(n\) tiles by \(n\) tiles. One ring of border tiles goes around it. (a) Write an expression for the number of border tiles in two different ways and show they are equivalent. (b) Which pool uses exactly \(100\) border tiles?`,
      [S`Way 1: four sides of \(n\) tiles plus the \(4\) corner tiles: \(4n+4\).`,
        S`Way 2: the big square with the border is \((n+2)\) by \((n+2)\); remove the pool: \((n+2)^2-n^2\).`,
        S`Check they agree for \(n=4\): \(4(4)+4=20\) and \(6^2-4^2=36-16=20\) ✓ (and for \(n=10\): \(44\) and \(144-100=44\) ✓).`,
        S`(b) \(4n+4=100\Rightarrow4n=96\Rightarrow n=24\).`],
      S`\(4n+4\); a \(24\)-by-\(24\) pool`,
      pool(4)],
    ["Five consecutive integers", S`Show that the sum of any five consecutive integers is always \(5\) times the middle one. Then find the five consecutive integers whose sum is \(235\).`,
      [S`Let the middle integer be \(n\). The five integers are \(n-2,\ n-1,\ n,\ n+1,\ n+2\).`,
        S`Sum: \((n-2)+(n-1)+n+(n+1)+(n+2)\). The constants \(-2-1+1+2\) cancel, leaving \(5n\).`,
        S`So the sum is always \(5\times\) the middle integer.`,
        S`\(5n=235\Rightarrow n=47\): the integers are \(45, 46, 47, 48, 49\). Check: \(45+46+47+48+49=235\) ✓.`],
      S`sum \(=5n\); \(45, 46, 47, 48, 49\)`],
  ], [
    q("evaluate", S`Evaluate \(\dfrac{3a^2-2ab}{b-a}\) when \(a=-2\) and \(b=\tfrac32\). Give a fraction.`, frac(36, 7),
      "Substitute with brackets around every value.", [S`Numerator: \(3(-2)^2-2(-2)(\tfrac32)=12+6=18\).`, S`Denominator: \(\tfrac32-(-2)=\tfrac72\).`, S`\(18\div\tfrac72=18\times\tfrac27=\tfrac{36}{7}\).`], S`\(\tfrac{36}{7}\)`),
    q("words", S`Write an expression for “the square of the sum of \(x\) and \(5\), decreased by twice \(x\)”, then evaluate it when \(x=-3\).`, num(10),
      "The sum is squared first; then subtract 2x.", [S`Expression: \((x+5)^2-2x\).`, S`\(x=-3\): \((2)^2-2(-3)=4+6=10\).`], S`\(10\)`),
    q("pattern", S`Figures \(1\), \(2\) and \(3\) of a pattern have \(9\), \(14\) and \(19\) dots. Which figure has \(254\) dots?`, num(50),
      "Find the rule first: it goes up by 5 each time.", [S`Rule: \(5n+4\).`, S`\(5n+4=254\Rightarrow5n=250\Rightarrow n=50\).`], S`\(50\)`),
  ]],

  "2.2": [[
    ["The perimeter of an L-shape", S`An L-shaped deck is drawn below: the full width is \(3x+2\) and the full height is \(2x+5\) (in metres); a rectangle is missing from one corner. (a) Show that its perimeter equals the perimeter of the full rectangle. (b) Find \(x\) if the perimeter is \(74\) m.`,
      [S`The two short edges of the notch, moved outward, fill in exactly the missing top and right parts of the full rectangle.`,
        S`So the perimeter is \(2(3x+2)+2(2x+5)=6x+4+4x+10=10x+14\).`,
        S`(b) \(10x+14=74\Rightarrow10x=60\Rightarrow x=6\). The deck is \(20\) m by \(17\) m overall.`],
      S`\(P=10x+14\); \(x=6\)`,
      fig({ w: 280, items: [{ poly: [[0, 0], [10, 0], [10, 4], [6, 4], [6, 7], [0, 7]], fill: "blue" }, { dim: [[0, 0], [10, 0]], label: "3x + 2", off: -0.9 }, { dim: [[0, 0], [0, 7]], label: "2x + 5", off: 1.2 }, { poly: [[6, 4], [10, 4], [10, 7], [6, 7]], fill: "none", color: "gray", dash: true }, { text: "missing", at: [8, 5.6], color: "gray" }] })],
    ["The missing polynomial", S`What polynomial must be added to \(2x^2-6x+5\) to get \(-x^2+4x-7\)?`,
      [S`If \(A+P=B\), then \(P=B-A\).`,
        S`\(P=(-x^2+4x-7)-(2x^2-6x+5)=-x^2+4x-7-2x^2+6x-5\).`,
        S`Collect like terms: \(x^2\): \(-1-2=-3\); \(x\): \(4+6=10\); constants: \(-7-5=-12\).`,
        S`Check: \((2x^2-6x+5)+(-3x^2+10x-12)=-x^2+4x-7\) ✓.`],
      S`\(-3x^2+10x-12\)`],
  ], [
    q("three polynomials", S`Simplify \((5a^2-2ab+b^2)-(2a^2+3ab-4b^2)+(-a^2+ab)\).`, expr("2a^2-4ab+5b^2"),
      "Change every sign in the subtracted bracket, then collect.", [S`\(a^2\): \(5-2-1=2\).`, S`\(ab\): \(-2-3+1=-4\).`, S`\(b^2\): \(1+4=5\).`], S`\(2a^2-4ab+5b^2\)`),
    q("subtract to get", S`What must be subtracted from \(4m^2-m+6\) to get \(m^2+3m-2\)?`, expr("3m^2-4m+8"),
      "A − P = B means P = A − B.", [S`\((4m^2-m+6)-(m^2+3m-2)=3m^2-4m+8\).`], S`\(3m^2-4m+8\)`),
    q("third side", S`A triangle has perimeter \(9x+14\). Two of its sides are \(2x+5\) and \(4x-3\). Write the third side.`, expr("3x+12"),
      "Subtract both known sides from the perimeter.", [S`\((9x+14)-(2x+5)-(4x-3)=9x+14-2x-5-4x+3\).`, S`\(=3x+12\).`], S`\(3x+12\)`),
  ]],

  "2.3": [[
    ["A frame three times its opening", S`A picture frame is \(4x\) cm by \(2x+6\) cm on the outside. The opening is \(2x\) cm by \(x+3\) cm. (a) Write a simplified expression for the area of the frame itself. (b) Factor it, and show the frame's area is \(3\) times the opening's area.`,
      [S`Outside area: \(4x(2x+6)=8x^2+24x\).`,
        S`Opening area: \(2x(x+3)=2x^2+6x\).`,
        S`Frame: \((8x^2+24x)-(2x^2+6x)=6x^2+18x\).`,
        S`Factor: \(6x^2+18x=6x(x+3)=3\cdot2x(x+3)\), which is \(3\) times the opening's area.`],
      S`\(6x^2+18x=3\times\) opening`,
      fig({ w: 280, items: [{ poly: [[0, 0], [8, 0], [8, 6], [0, 6]], fill: "amber", color: "amber" }, { poly: [[2, 1.5], [6, 1.5], [6, 4.5], [2, 4.5]], fill: "blue" }, { dim: [[0, 0], [8, 0]], label: "4x", off: -0.8 }, { dim: [[8, 0], [8, 6]], label: "2x + 6", off: -1.3 }, { text: "2x by x + 3", at: [4, 3], bold: true }] })],
    ["Factor first, then evaluate", S`Factor \(12x^3y^2-18x^2y^3+30x^2y^2\) completely, then use the factored form to evaluate it at \(x=2\), \(y=1\).`,
      [S`GCF of the coefficients \(12, 18, 30\) is \(6\); lowest powers: \(x^2\) and \(y^2\). GCF \(=6x^2y^2\).`,
        S`Divide each term: \(12x^3y^2\div6x^2y^2=2x\), \(-18x^2y^3\div6x^2y^2=-3y\), \(30x^2y^2\div6x^2y^2=5\).`,
        S`So \(6x^2y^2(2x-3y+5)\).`,
        S`At \(x=2,\ y=1\): \(6(4)(1)(4-3+5)=24\times6=144\).`,
        S`Check with the original: \(12(8)(1)-18(4)(1)+30(4)(1)=96-72+120=144\) ✓.`],
      S`\(6x^2y^2(2x-3y+5)\); value \(144\)`],
  ], [
    q("expand and simplify", S`Simplify \(3x(2x^2-x+4)-2x^2(3x-5)\).`, expr("7x^2+12x"),
      "Expand each part; watch the sign in front of 2x².", [S`\(6x^3-3x^2+12x-6x^3+10x^2\).`, S`\(=7x^2+12x\).`], S`\(7x^2+12x\)`),
    q("factor", S`Factor \(18p^3q-12p^2q^2+6p^2q\) completely.`, { kind: "expr", value: "6p^2q(3p-2q+1)", factored: true },
      "Take out 6, p² and q.", [S`GCF \(=6p^2q\).`, S`\(6p^2q(3p-2q+1)\).`], S`\(6p^2q(3p-2q+1)\)`),
    q("expand and simplify", S`Simplify \(-4a(a^2-2a+3)+2a(2a^2+a)\).`, expr("10a^2-12a"),
      "The a³ terms cancel.", [S`\(-4a^3+8a^2-12a+4a^3+2a^2\).`, S`\(=10a^2-12a\).`], S`\(10a^2-12a\)`),
  ]],

  "2.4": [[
    ["A parking bill", S`A parking garage charges \(4.50\) dollars for the first hour and \(2.75\) dollars for each extra hour. A driver paid \(26.50\) dollars. Write and solve an equation for the number of hours, \(h\).`,
      [S`Extra hours: \(h-1\). Equation: \(4.50+2.75(h-1)=26.50\).`,
        S`Subtract \(4.50\): \(2.75(h-1)=22\).`,
        S`Divide by \(2.75\): \(h-1=8\), so \(h=9\).`,
        S`Check: \(4.50+2.75(8)=4.50+22=26.50\) ✓. The graph confirms the point \((9,\ 26.5)\).`],
      S`\(9\) hours`,
      plane({ view: { xmin: 0, xmax: 12, ymin: 0, ymax: 34 }, lines: [{ m: 2.75, b: 1.75, color: "blue", label: "C = 4.50 + 2.75(h − 1)", lx: 2.2 }], points: [{ x: 9, y: 26.5, label: "(9, 26.5)", color: "red" }], step: { x: 1, y: 4 }, xlabel: "h (hours)", ylabel: "C ($)" })],
    ["Undo a fraction", S`A number is decreased by \(6\), and the result is multiplied by \(\tfrac23\). The answer is \(-10\). Find the number.`,
      [S`Equation: \(\tfrac23(n-6)=-10\).`,
        S`Multiply both sides by \(\tfrac32\): \(n-6=-15\).`,
        S`Add \(6\): \(n=-9\).`,
        S`Check: \(-9-6=-15\) and \(\tfrac23(-15)=-10\) ✓.`],
      S`\(n=-9\)`],
  ], [
    q("fraction coefficient", S`Solve \(\dfrac{5x}{4}-7=13\).`, num(16),
      "Add 7, then multiply by 4/5.", [S`\(\dfrac{5x}{4}=20\).`, S`\(5x=80\Rightarrow x=16\).`], S`\(16\)`),
    q("decimals", S`Solve \(-0.6y+4.2=-1.8\).`, num(10),
      "Subtract 4.2, then divide by −0.6.", [S`\(-0.6y=-6\).`, S`\(y=10\).`], S`\(10\)`),
    q("rental", S`A van rental costs \(35\) dollars plus \(0.18\) dollars per km. The bill was \(71.90\) dollars. How many km were driven?`, num(205),
      "35 + 0.18d = 71.90.", [S`\(0.18d=36.90\).`, S`\(d=205\).`], S`\(205\)`),
  ]],

  "2.5": [[
    ["Three fractions", S`Solve \(\dfrac{3x+1}{4}-\dfrac{x-2}{3}=\dfrac{x+5}{6}\).`,
      [S`The LCD of \(4, 3, 6\) is \(12\). Multiply every term by \(12\): \(3(3x+1)-4(x-2)=2(x+5)\).`,
        S`Expand: \(9x+3-4x+8=2x+10\).`,
        S`Simplify: \(5x+11=2x+10\).`,
        S`Solve: \(3x=-1\), so \(x=-\tfrac13\).`,
        S`Check: left side \(\tfrac{0}{4}-\tfrac{-7/3}{3}=\tfrac79\); right side \(\tfrac{14/3}{6}=\tfrac79\) ✓.`],
      S`\(x=-\tfrac13\)`],
    ["Coins in a jar", S`A jar holds nickels, dimes and quarters worth \(6.25\) dollars. There are twice as many dimes as nickels, and \(5\) fewer quarters than dimes. How many of each coin are there?`,
      [S`Let \(n\) be the number of nickels. Dimes: \(2n\). Quarters: \(2n-5\).`,
        S`Value in cents: \(5n+10(2n)+25(2n-5)=625\).`,
        S`Expand: \(5n+20n+50n-125=625\), so \(75n=750\) and \(n=10\).`,
        S`\(10\) nickels, \(20\) dimes, \(15\) quarters. Check: \(50+200+375=625\) cents ✓.`],
      S`\(10\) nickels, \(20\) dimes, \(15\) quarters`,
      fig({ w: 320, items: [{ poly: [[0, 4], [2, 4], [2, 5], [0, 5]], fill: "gray", color: "gray" }, { text: "nickels: n", at: [4.5, 4.5], anchor: "start" }, { poly: [[0, 2], [4, 2], [4, 3], [0, 3]], fill: "blue" }, { text: "dimes: 2n", at: [6.5, 2.5], anchor: "start" }, { poly: [[0, 0], [3.2, 0], [3.2, 1], [0, 1]], fill: "amber", color: "amber" }, { text: "quarters: 2n − 5", at: [6.5, 0.5], anchor: "start" }] }, "Bar model of the three coin counts")],
  ], [
    q("brackets on both sides", S`Solve \(3(2k-5)-2(k+4)=5(k-3)\).`, num(-8),
      "Expand everything first.", [S`\(6k-15-2k-8=5k-15\).`, S`\(4k-23=5k-15\Rightarrow k=-8\).`], S`\(-8\)`),
    q("fractions", S`Solve \(\dfrac{x-4}{5}+\dfrac{x+2}{3}=6\). Give a decimal.`, num(11.5),
      "Multiply every term by 15.", [S`\(3(x-4)+5(x+2)=90\).`, S`\(8x-2=90\Rightarrow x=11.5\).`], S`\(11.5\)`),
    q("rectangle", S`A rectangle's length is \(3\) cm less than twice its width. If the width grows by \(4\) cm and the length shrinks by \(2\) cm, the perimeter is \(64\) cm. Find the original width.`, num(11),
      "New width w + 4, new length 2w − 5.", [S`\(2[(w+4)+(2w-5)]=64\).`, S`\(3w-1=32\Rightarrow w=11\).`], S`\(11\)`),
  ]],

  "2.6": [[
    ["The unknown appears twice", S`An investment grows by simple interest: \(A=P+Prt\). Solve for \(P\). Then find the amount invested if it grew to \(1488\) dollars in \(4\) years at \(6\%\).`,
      [S`\(P\) appears in two terms: factor it out. \(A=P(1+rt)\).`,
        S`Divide by \((1+rt)\): \(P=\dfrac{A}{1+rt}\).`,
        S`Substitute: \(P=\dfrac{1488}{1+0.06(4)}=\dfrac{1488}{1.24}=1200\).`,
        S`Check: \(1200+1200(0.06)(4)=1200+288=1488\) ✓.`],
      S`\(P=\dfrac{A}{1+rt}\); \(1200\) dollars`],
    ["The height of a can", S`The surface area of a closed cylinder is \(SA=2\pi r^2+2\pi rh\). Solve for \(h\). A can with radius \(5\) cm has surface area \(400\ \text{cm}^2\). How tall is it?`,
      [S`Subtract \(2\pi r^2\): \(SA-2\pi r^2=2\pi rh\).`,
        S`Divide by \(2\pi r\): \(h=\dfrac{SA-2\pi r^2}{2\pi r}\).`,
        S`Substitute: \(h=\dfrac{400-2\pi(25)}{2\pi(5)}=\dfrac{400-157.08}{31.42}\approx7.73\).`],
      S`\(h=\dfrac{SA-2\pi r^2}{2\pi r}\approx7.73\) cm`,
      fig({ w: 200, items: cylinder(5, 7.73, { lr: "r = 5", lh: "h = ?" }) })],
  ], [
    q("standard form", S`Solve \(3x-4y+12=0\) for \(y\).`, expr("(3x+12)/4", false),
      "Move 4y to the other side, then divide by 4.", [S`\(4y=3x+12\).`, S`\(y=\dfrac{3x+12}{4}=\tfrac34x+3\).`], S`\(y=\tfrac34x+3\)`, { placeholder: "y = …" }),
    q("a leg", S`Solve \(c^2=a^2+b^2\) for \(b\) (with \(b>0\)), then find \(b\) when \(c=13.6\) and \(a=6.4\).`, num(12),
      "Subtract a², then take the square root.", [S`\(b^2=c^2-a^2\), so \(b=\sqrt{c^2-a^2}\).`, S`\(b=\sqrt{184.96-40.96}=\sqrt{144}=12\).`], S`\(12\)`),
    q("energy", S`The energy of a moving object is \(E=\tfrac12mv^2\). Solve for \(m\), then find \(m\) when \(E=360\) and \(v=6\).`, num(20),
      "Multiply by 2, then divide by v².", [S`\(m=\dfrac{2E}{v^2}\).`, S`\(m=\dfrac{720}{36}=20\).`], S`\(20\)`),
  ]],

  "2.7": [[
    ["Two patterns meet", S`Figure \(n\) of pattern A has \(4n+7\) tiles; figure \(n\) of pattern B has \(7n-11\) tiles. Which figure number has the same number of tiles in both patterns, and how many tiles is that?`,
      [S`Set the expressions equal: \(4n+7=7n-11\).`,
        S`Subtract \(4n\) and add \(11\): \(18=3n\), so \(n=6\).`,
        S`Tiles: \(4(6)+7=31\) and \(7(6)-11=31\) ✓.`,
        S`After figure \(6\), pattern B grows faster (\(7\) per figure instead of \(4\)).`],
      S`figure \(6\), \(31\) tiles`,
      plane({ view: { xmin: 0, xmax: 10, ymin: -12, ymax: 60 }, lines: [{ m: 4, b: 7, color: "blue", label: "A: 4n + 7", lx: 8.5 }, { m: 7, b: -11, color: "red", label: "B: 7n − 11", lx: 8.2 }], points: [{ x: 6, y: 31, label: "(6, 31)", color: "green" }], step: { x: 1, y: 6 }, xlabel: "n", ylabel: "tiles" })],
    ["Simplify, then solve", S`Solve \(3x(x-2)-x(3x+4)=2(x-9)\).`,
      [S`Expand: \(3x^2-6x-3x^2-4x=2x-18\).`,
        S`The \(x^2\) terms cancel: \(-10x=2x-18\).`,
        S`\(-12x=-18\), so \(x=1.5\).`,
        S`Check: left \(4.5(-0.5)-1.5(8.5)=-2.25-12.75=-15\); right \(2(-7.5)=-15\) ✓.`],
      S`\(x=1.5\)`],
  ], [
    q("solve", S`Solve \(2(3a-1)-(a+4)=3(a+2)-4\).`, num(4),
      "Expand; the minus sign changes both terms in (a + 4).", [S`\(5a-6=3a+2\).`, S`\(a=4\).`], S`\(4\)`),
    q("simplify, evaluate", S`Simplify \(4m(2m-3)-3(m^2-4m)\), then evaluate it at \(m=-5\).`, num(125),
      "The m-terms cancel.", [S`\(8m^2-12m-3m^2+12m=5m^2\).`, S`\(5(25)=125\).`], S`\(125\)`),
    q("rearrange", S`Solve \(A=\tfrac12(a+b)h\) for \(h\), then find \(h\) when \(A=84\), \(a=9\) and \(b=15\).`, num(7),
      "h = 2A ÷ (a + b).", [S`\(h=\dfrac{2A}{a+b}\).`, S`\(h=\dfrac{168}{24}=7\).`], S`\(7\)`),
  ]],
};

export const hardFor = (code) => hard(...H[code]);
