// LINALG1 chapter 8 assignments — exam-length Hard Level question 12 (2026-12 upgrade). Matrices used nowhere else.
import { am } from "../bank/la.mjs";

const S = String.raw;
const M = (m) => am(m, false);

export const X8A = {
  "8.1": S`12. \(A=${M([[-6, 5, -9], [1, -2, 1], [5, -5, 8]])}\) has eigenvalues \(3\), \(-1\), \(-2\). (a) Find a basis of each eigenspace by row reducing \(A-\lambda I\). (b) Check each basis vector with a product. (c) Write \((3,0,-2)\) as a combination of the eigenvectors and compute \(A^4(3,0,-2)\) without forming \(A^4\).`,
  "8.2": S`12. Let \(A=${M([[8, -6, -2], [5, -3, -2], [4, -4, 1]])}\). (a) Find \(\det(A-\lambda I)\) by cofactor expansion and factor it completely. (b) Check the eigenvalues against \(\operatorname{tr}A\) and \(\det A\). (c) Find an eigenvector for each eigenvalue and check one of them.`,
  "8.3": S`12. Let \(A=${M([[1, 0, -2], [-2, 3, -2], [0, 0, 3]])}\). (a) Find the eigenvalues and their algebraic multiplicities. (b) Find a basis of each eigenspace and the geometric multiplicities. (c) Is there an eigenbasis of \(\mathbb R^3\)? If so, write \((2,1,-1)\) in it.`,
  "8.4": S`12. \(A=${M([[5, -6, -6], [3, -4, -6], [-3, 3, 5]])}\) has eigenvalues \(-1\), \(2\), \(5\). (a) Find all eigenvectors of \(A\). (b) Diagonalise \(A\): give \(P\), \(D\), and \(P^{-1}\) (row reduce \([P\mid I]\)), and check \(AP=PD\). (c) Use the factorisation to compute \(A^3\).`,
  "8.5": S`12. Each year 75% of a library's e-book readers stay with e-books and 25% switch to print; 15% of print readers switch to e-books and 85% stay with print. Today 2000 people read each format. (a) Write the transition matrix \(M\). (b) Diagonalise \(M\). (c) How many readers of each format are there after 3 years? (d) Find \(\lim_{k\to\infty}M^k\) and the long-run numbers.`,
  "8.7": S`12. Let \(A=${M([[3, -1, 2], [-1, 3, -2], [2, -2, 6]])}\). (a) Show that \((1,-1,2)\) is an eigenvector and give its eigenvalue. (b) Find a basis of \(E_2\) and make it orthogonal with Gram–Schmidt. (c) Orthogonally diagonalise \(A=QDQ^T\). (d) State \([A]_{\mathcal B}\) for your orthonormal eigenbasis \(\mathcal B\), and the maximum of \(\vec x^TA\vec x\) on the unit sphere.`,
};
