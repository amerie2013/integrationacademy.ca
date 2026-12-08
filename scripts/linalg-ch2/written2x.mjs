// LINALG1 chapter 2 — exam-length long-answer questions (2026-12 upgrade): 9–10 marks, linked parts. Appended to
// WRITTEN in written.mjs (inserted by prompt, so the older questions stay). Reductions and vector forms come from
// xk2.mjs (computed and checked from the matrix shown); the data here appear nowhere else in the course.
import { matSvg } from "./ws/fig2.mjs";
import { am, sys, stepsLine } from "./bank/la.mjs";
import { vecForm } from "./xk2.mjs";

const S = String.raw;
const T = {
  4: "2.4 Gaussian and Gauss–Jordan Elimination", 5: "2.5 Rank and the Number of Solutions",
  6: "2.6 Homogeneous Systems and the Structure of Solutions", 7: "2.7 Applications of Linear Systems",
};
const W = (t, points, prompt, feedback, fig) => ({ topic: T[t], difficulty: "hard", points, prompt, feedback, kind: "long_answer", answer: null, choices: null, fig });
const dl = (s) => s.split("\\[").join("$").split("\\]").join("$").split("\\(").join("$").split("\\)").join("$");
const sysT = (rows, names) => S`\left\{${sys(rows, names)}\right.`;
const tail = (V) => dl(V.steps.slice(-4).join(" "));

const A24 = [[1, -1, 0, 2, 0, 3], [1, -1, 1, 1, 0, 5], [2, -2, 1, 3, 1, 7]], V24 = vecForm(A24);
const A25 = [[1, 1, -1, 2], [2, 3, 1, 7], [1, 2, 2, 5]], V25 = vecForm(A25);
const A26 = [[1, 1, 1, 0, 2, -1, 1], [1, 0, -1, 1, 1, 3, 3], [0, 1, 2, 1, -1, 2, 2], [1, 1, 1, 1, 1, 2, 3]], V26 = vecForm(A26, { names: ["r", "s", "t"] });
const A27 = [[1, 0, 0, -1, 1, 500], [1, -1, 0, 0, 0, 200], [0, 1, -1, 0, 1, 150], [0, 0, 1, -1, 0, 150]], V27 = vecForm(A27);
const X6 = ["x_1", "x_2", "x_3", "x_4", "x_5", "x_6"];

export const WX = [
  W(4, 9, S`Consider the system $${sysT(A24)}$. (a) Use Gauss–Jordan elimination to reduce the augmented matrix to RREF. [3] (b) Write the solution in vector form $\vec x=\vec p+s\vec u+t\vec w$. [2] (c) Without further elimination, write the general solution of the homogeneous system with the same coefficient matrix, and give the dimension of its solution set. [2] (d) Find the solution with $x_1=x_2=0$. [2]`,
    S`(a) ${stepsLine(A24)} (b)–(c) ${tail(V24)} (d) $x_2=s=0$ and $x_1=3-2t=0$ give $t=1.5$: $\vec x=(3,0,2,0,-1)+1.5(-2,0,1,1,0)=(0,0,3.5,1.5,-1)$.`,
    matSvg(A24, [], true)),
  W(5, 9, S`Let $${sysT([[1, 1, -1, 2], [2, 3, 1, 7], [1, 2, "a", "b"]])}$. (a) Reduce the augmented matrix to echelon form. [2] (b) Find all $a$, $b$ for which the system has exactly one solution, no solution, and infinitely many solutions; give $\operatorname{rank}A$ and $\operatorname{rank}[A\mid\vec b]$ in each case. [3] (c) Solve it when $a=3$, $b=6$. [2] (d) Write the solution in vector form when $a=2$, $b=5$. [2]`,
    S`(a) $R_2-2R_1=(0,1,3\mid3)$, $R_3-R_1=(0,1,a+1\mid b-2)$, $R_3-R_2=(0,0,a-2\mid b-5)$: $${am([[1, 1, -1, 2], [0, 1, 3, 3], [0, 0, "a-2", "b-5"]])}$. (b) $a\ne2$: ranks $3=3$, exactly one solution. $a=2$, $b\ne5$: $\operatorname{rank}A=2$, $\operatorname{rank}[A\mid\vec b]=3$, no solution. $a=2$, $b=5$: both ranks 2 $<3$, infinitely many. (c) $x_3=\tfrac{6-5}{3-2}=1$, $x_2=3-3=0$, $x_1=2-0+1=3$; check row 3: $3+0+3=6$ ✓. (d) ${tail(V25)}`,
    matSvg([[1, 1, -1, 2], [2, 3, 1, 7], [1, 2, "a", "b"]], [], true)),
  W(6, 10, S`Consider $A\vec x=\vec b$ given by $${sysT(A26, X6)}$. (a) Solve the system and write the solution as $\vec x=\vec p+\vec x_h$. [4] (b) Without further elimination, give the general solution of $A\vec x=\vec 0$ and its dimension. [2] (c) Verify with products that $A\vec p=\vec b$ and that each direction vector solves $A\vec x=\vec 0$. [2] (d) Is $(2,-2,1,3,0,0)$ a solution of $A\vec x=\vec b$? [2]`,
    S`(a) ${stepsLine(A26)} ${tail(V26)} (d) $(2,-2,1,3,0,0)-\vec p=(1,-2,1,1,0,0)$; entries 3, 5, 6 force $r=1$, $s=0$, $t=0$, giving $(1,-2,1,0,0,0)\ne(1,-2,1,1,0,0)$. Not a solution.`,
    matSvg(A26, [], true)),
  W(7, 10, S`Traffic (cars per hour) moves one way around four intersections. 500 cars enter at $A$; 200 leave at $B$, 150 at $C$ and 150 at $D$. Flows: $x_1$ on $A\to B$, $x_2$ on $B\to C$, $x_3$ on $C\to D$, $x_4$ on $D\to A$ and $x_5$ on the diagonal $A\to C$. (a) Write one equation per intersection (in = out). [2] (b) Solve the system in vector form and say how many flows can be chosen freely. [4] (c) Find all flows when $x_4=100$ and $x_5=50$. [2] (d) If every street carries at most 600 cars per hour and $x_5=100$, what is the largest possible $x_4$? [2]`,
    S`(a) $A$: $500+x_4=x_1+x_5$; $B$: $x_1=x_2+200$; $C$: $x_2+x_5=x_3+150$; $D$: $x_3=x_4+150$. Augmented matrix $${am(A27)}$. (b) ${stepsLine(A27)} ${tail(V27)} Two free flows ($x_4$, $x_5$); the four equations have rank 3 (they add up to $0=0$: cars are conserved). (c) $\vec x=(500,300,150,0,0)+100(1,1,1,1,0)+50(-1,-1,0,0,1)=(550,350,250,100,50)$. (d) $x_5=100$: $x_1=400+x_4\le600\Rightarrow x_4\le200$; $x_2=200+x_4\le600$ and $x_3=150+x_4\le600$ allow more. Largest $x_4=200$.`,
    matSvg(A27, [], true)),
];
