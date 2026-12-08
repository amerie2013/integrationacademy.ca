// LINALG1 chapter 2 assignments — exam-length Hard Level question 12 (2026-12 upgrade). Systems used nowhere else.
import { sys } from "../bank/la.mjs";

const S = String.raw;
const sysT = (rows, names) => S`\left\{${sys(rows, names)}\right.`;

export const X2A = {
  "2.3": S`12. Consider \(${sysT([[1, 2, 0, -1, 0, 2], [1, 2, 1, 2, 0, 1], [0, 0, 1, 3, 1, 3]])}\). (a) Reduce the augmented matrix to RREF, showing each row operation. (b) Name the pivot and free variables and write the solution in vector form \(\vec x=\vec p+s\vec u+t\vec w\). (c) Without further elimination, give all solutions of the homogeneous system with the same coefficients and the dimension of that solution set. (d) Check \(\vec p\), \(\vec u\) and \(\vec w\) by multiplying by the coefficient matrix.`,
  "2.6": S`12. Consider \(${sysT([[1, 0, 1, 0, -2, 1], [2, 1, 1, 0, -3, 4], [1, 1, 0, 1, 2, 2], [1, 0, 1, 1, 1, 0]])}\). (a) Solve the system and write the solution as \(\vec x=\vec p+\vec x_h\). (b) Give \(\operatorname{rank}A\), the number of free variables, and the dimension of the solution set of \(A\vec x=\vec 0\). (c) Verify \(A\vec p=\vec b\) and that each vector of \(\vec x_h\) solves \(A\vec x=\vec 0\). (d) Find the solution whose free variables are all equal to 1.`,
};
