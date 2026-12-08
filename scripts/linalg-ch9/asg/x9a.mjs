// LINALG1 chapter 9 assignments — exam-length Hard Level question 12 (2026-12 upgrade). Data used nowhere else.
import { am } from "../bank/la.mjs";

const S = String.raw;
const M = (m) => am(m, false);

export const X9A = {
  "9.1": S`12. Let \(A=${M([[1, 3, 1, 2], [2, 6, 3, 5], [1, 3, 2, 3]])}\). (a) Row reduce \(A\) and state its rank. (b) Find a basis of \(\operatorname{Row}A\) and of \(\operatorname{Nul}A\), and check with one matrix product that every row-space vector is orthogonal to every null-space vector. (c) Find a basis of \(\operatorname{Col}A\) and of \(\operatorname{Nul}A^T\). (d) Check \(\dim\operatorname{Row}A+\dim\operatorname{Nul}A=4\) and \(\dim\operatorname{Col}A+\dim\operatorname{Nul}A^T=3\).`,
  "9.3": S`12. Let \(W=\operatorname{span}\{(1,1,1,0),(1,-1,0,1)\}\) and \(\vec y=(3,0,2,5)\). (a) Show the spanning vectors are orthogonal. (b) Find \(\hat y=\operatorname{proj}_W\vec y\). (c) Write \(\vec y=\hat y+\vec z\) with \(\vec z\in W^\perp\) and find the distance from \(\vec y\) to \(W\). (d) Find a basis of \(W^\perp\) and show that \(\vec z\) lies in its span.`,
  "9.4": S`12. Let \(A=${M([[1, 1, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1], [2, 1, 0]])}\) and \(\vec b=(2,3,1,4,3)\). (a) Show that \(A\vec x=\vec b\) is inconsistent. (b) Compute \(A^TA\) and \(A^T\vec b\), and solve the normal equations by row reduction. (c) Find the error vector \(\vec e=\vec b-A\hat x\), check \(A^T\vec e=\vec 0\), and give the least-squares error. (d) Give the projection of \(\vec b\) onto \(\operatorname{Col}A\).`,
  "9.5": S`12. Let \(\vec v_1=(2,1,-1,0)\), \(\vec v_2=(-1,1,2,2)\), \(\vec v_3=(1,3,2,2)\). (a) Apply Gram–Schmidt to find an orthogonal basis of \(W=\operatorname{span}\{\vec v_1,\vec v_2,\vec v_3\}\) (rescale to whole numbers). (b) Check all three dot products and normalise. (c) Form \(Q\) from your orthonormal vectors and find \(R=Q^TA\), where \(A=[\vec v_1\ \vec v_2\ \vec v_3]\).`,
  "9.7": S`12. A cyclist records the temperature \(x\) (°C, relative to 10 °C) and the average speed \(y\) (tens of km/h): \((-2,\ 1.2)\), \((-1,\ 2.1)\), \((0,\ 2.8)\), \((1,\ 4.1)\), \((3,\ 5.6)\). (a) Write the design matrix \(X\) and \(\vec y\) for \(y=\beta_0+\beta_1x\). (b) Form and solve the normal equations (4 decimals). (c) Interpret \(\beta_1\), and predict \(y\) at \(x=2\). (d) Write MATLAB (or Octave) code that computes \(\beta_0\) and \(\beta_1\).`,
};
