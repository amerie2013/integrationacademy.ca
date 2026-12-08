import { X2 } from "./x2.mjs";
// 2.7 Applications of Linear Systems — 20 hard questions
import { tf } from "./kit.mjs";
import { S, num, mc, modelQ, chemQ, plateRows, plateSvg, networkSvg, curveSvg, circleSvg, stepsLine } from "./app27.mjs";

export const TOPIC = "2.7 Applications of Linear Systems";

const A4 = ["a_0", "a_1", "a_2", "a_3"], T = ["T_1", "T_2", "T_3", "T_4"];
/** a loop network with a diagonal: two free variables */
const NETH = networkSvg({ A: [0, 3], B: [4, 3], C: [4, 0], D: [0, 0] }, [["A", "B", "x₁"], ["B", "C", "x₂"], ["C", "D", "x₃"], ["D", "A", "x₄"], ["A", "C", "x₅"]], [["A", -1.4, 0, "100", true], ["C", 1.4, 0, "100", false]], { xmin: -2, xmax: 6, ymin: -0.9, ymax: 3.9 });
const NETH_ROWS = [[1, 0, 0, -1, 1, 100], [1, -1, 0, 0, 0, 0], [0, 1, -1, 0, 1, 100], [0, 0, 1, -1, 0, 0]];
const NETH_SETUP = "Node equations (in = out): A: $100+x_4=x_1+x_5$; B: $x_1=x_2$; C: $x_2+x_5=x_3+100$; D: $x_3=x_4$.";

export const Q = [
  modelQ(S`Fit $p(x)=a_0+a_1x+a_2x^2+a_3x^3$ through $(-1,-4)$, $(0,1)$, $(1,2)$, $(2,5)$ (figure) and give $p(3)$.`, [[1, -1, 1, -1, -4], [1, 0, 0, 0, 1], [1, 1, 1, 1, 2], [1, 2, 4, 8, 5]], A4, (x) => x[0] + 3 * x[1] + 9 * x[2] + 27 * x[3],
    curveSvg((x) => 1 + 2 * x - 2 * x * x + x ** 3, [[-1, -4], [0, 1], [1, 2], [2, 5]], { xmin: -2, xmax: 3, ymin: -6, ymax: 8 }), S`Rows $(1,x,x^2,x^3\mid y)$; then $p(3)=a_0+3a_1+9a_2+27a_3$.`),
  num(S`How many flows in the network shown can be chosen freely (number of free variables)?`, 2, `${NETH_SETUP} ${stepsLine(NETH_ROWS)} Pivots in columns 1, 2, 3; $x_4$ and $x_5$ are free: 2 free variables.`, NETH),
  modelQ(S`In the network shown, $x_4=50$ and $x_5=30$. Find $x_1$.`, [...NETH_ROWS, [0, 0, 0, 1, 0, 50], [0, 0, 0, 0, 1, 30]], ["x_1", "x_2", "x_3", "x_4", "x_5"], (x) => x[0], NETH, NETH_SETUP + " Add the conditions $x_4=50$, $x_5=30$ as two more rows."),
  num(S`In the network shown every street carries between 0 and 80 cars per hour. What is the largest possible value of $x_4$?`, 60, `${NETH_SETUP} With $x_4=s$, $x_5=t$ free: $x_1=x_2=s+100-t$, $x_3=s$. Capacity: $s+100-t\le80$ gives $t\ge s+20$, and $t\le80$, so $s\le60$. At $s=60$, $t=80$ all flows lie in $[0,80]$.`, NETH),
  chemQ(S`Balance $x_1\,\mathrm{KMnO_4}+x_2\,\mathrm{HCl}\to x_3\,\mathrm{KCl}+x_4\,\mathrm{MnCl_2}+x_5\,\mathrm{H_2O}+x_6\,\mathrm{Cl_2}$ with the smallest whole numbers. Give $x_2$.`, [[1, 0, -1, 0, 0, 0], [1, 0, 0, -1, 0, 0], [4, 0, 0, 0, -1, 0], [0, 1, 0, 0, -2, 0], [0, 1, -1, -2, 0, -2]], 1, "K, Mn, O, H, Cl"),
  chemQ(S`Balance $x_1\,\mathrm{Cu}+x_2\,\mathrm{HNO_3}\to x_3\,\mathrm{Cu(NO_3)_2}+x_4\,\mathrm{NO}+x_5\,\mathrm{H_2O}$ with the smallest whole numbers. Give $x_2$.`, [[1, 0, -1, 0, 0], [0, 1, 0, 0, -2], [0, 1, -2, -1, 0], [0, 3, -6, -1, -1]], 1, "Cu, H, N, O"),
  modelQ(S`A circuit with two sources satisfies $I_1-I_2+I_3=0$, $2I_1+4I_2=14$ and $4I_2+3I_3=18$. Find $I_2$ (amperes).`, [[1, -1, 1, 0], [2, 4, 0, 14], [0, 4, 3, 18]], ["I_1", "I_2", "I_3"], (x) => x[1]),
  modelQ(S`A square plate has edges at $30^\circ$ (top), $50^\circ$ (right), $10^\circ$ (bottom), $10^\circ$ (left), as shown. Find $T_4$ (degrees).`, plateRows(30, 50, 10, 10), T, (x) => x[3], plateSvg(30, 50, 10, 10), "Averaging rule at each point, times 4: e.g. $4T_4-T_2-T_3=10+50$."),
  num(S`At steady state $T_1=30^\circ$. Its neighbours are the top edge at $50^\circ$, the left edge at $x^\circ$, $T_2=30^\circ$ and $T_3=20^\circ$. Find $x$.`, 20, "Averaging rule: 4(30) = 50 + x + 30 + 20, so x = 20."),
  modelQ(S`The circle $x^2+y^2+Dx+Ey+F=0$ passes through $(2,1)$, $(0,5)$ and $(-2,1)$ (figure). Find its radius.`, [[2, 1, 1, -5], [0, 5, 1, -25], [-2, 1, 1, -5]], ["D", "E", "F"], (x) => Math.sqrt(x[0] ** 2 / 4 + x[1] ** 2 / 4 - x[2]),
    circleSvg([0, 2.5], 2.5, [[2, 1], [0, 5], [-2, 1]], { xmin: -3, xmax: 3, ymin: -0.5, ymax: 5.5 }), S`Each point gives $Dx+Ey+F=-(x^2+y^2)$; the radius is $\sqrt{D^2/4+E^2/4-F}$.`),
  mc(S`What happens when you look for a circle $x^2+y^2+Dx+Ey+F=0$ through $(0,0)$, $(1,1)$, $(2,2)$?`, "the system is inconsistent: no circle passes through three collinear points", ["exactly one circle", "infinitely many circles", "the circle has radius 0"], `Rows $Dx+Ey+F=-(x^2+y^2)$: ${stepsLine([[0, 0, 1, 0], [1, 1, 1, -2], [2, 2, 1, -8]])} A row $0=$ nonzero appears.`),
  modelQ(S`The plane $z=a+bx+cy$ passes through $(0,0,1)$, $(1,0,3)$ and $(0,2,5)$. Find $c$.`, [[1, 0, 0, 1], [1, 1, 0, 3], [1, 0, 2, 5]], ["a", "b", "c"], (x) => x[2], undefined, S`Each point gives $a+bx+cy=z$.`),
  modelQ(S`Foods A, B, C contain (protein, carbohydrate, fat) of (10, 20, 5), (20, 10, 5) and (10, 10, 10) grams per serving. How many servings of C give exactly 80 g protein, 70 g carbohydrate and 45 g fat?`, [[1, 2, 1, 8], [2, 1, 1, 7], [1, 1, 2, 9]], ["a", "b", "c"], (x) => x[2], undefined, S`$10a+20b+10c=80$, $20a+10b+10c=70$, $5a+5b+10c=45$; divide by 10, 10 and 5.`),
  num(S`Three one-way streets form a triangle $A\to B\to C\to A$ (flows $x_1,x_2,x_3$). 50 cars per hour enter at $A$, $h$ leave at $B$ and 30 leave at $C$. For which $h$ is the system consistent?`, 20, S`Node equations: A: $50+x_3=x_1$; B: $x_1=h+x_2$; C: $x_2=30+x_3$. Adding all three: $50=h+30$ (the flows cancel), so the system is consistent only when $h=20$ --- total in must equal total out.`),
  modelQ(S`Find the cubic $p$ with $p(0)=1$, $p'(0)=0$, $p(1)=2$, $p'(1)=1$. Give the coefficient $a_3$ of $x^3$.`, [[1, 0, 0, 0, 1], [0, 1, 0, 0, 0], [1, 1, 1, 1, 2], [0, 1, 2, 3, 1]], A4, (x) => x[3], undefined, S`$p'(x)=a_1+2a_2x+3a_3x^2$; each condition is a linear equation in $a_0,\dots,a_3$.`),
  tf("For any n + 1 points with distinct x-coordinates, the system for a polynomial of degree at most n through them has rank n + 1.", true, "It has exactly one solution for every choice of y-values, so the square coefficient matrix has full rank."),
  modelQ(S`In a two-sector economy, each unit of output of sector 1 uses 0.2 units of its own output and 0.4 units of sector 2's; each unit of sector 2 uses 0.3 units of sector 1's and 0.1 of its own. The outside demand is 50 units from each sector. Find the total output $x_1$ of sector 1 so that supply equals use plus demand.`, [[8, -3, 500], [-4, 9, 500]], ["x_1", "x_2"], (x) => x[0], undefined, S`$x_1=0.2x_1+0.3x_2+50$, $x_2=0.4x_1+0.1x_2+50$; rearranged and multiplied by 10: $8x_1-3x_2=500$, $-4x_1+9x_2=500$.`),
  modelQ(S`A rod has its ends at $0^\circ$ and $100^\circ$. At steady state each of the three equally spaced interior points $T_1,T_2,T_3$ is the average of its two neighbours. Find $T_2$.`, [[2, -1, 0, 0], [-1, 2, -1, 0], [0, -1, 2, 100]], ["T_1", "T_2", "T_3"], (x) => x[1], undefined, S`$T_1=\tfrac12(0+T_2)$, $T_2=\tfrac12(T_1+T_3)$, $T_3=\tfrac12(T_2+100)$; times 2 and rearranged.`),
  ...X2["2_7"],
];
