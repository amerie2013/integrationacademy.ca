"use client";

import { Math as Tex } from "./Math";
import { QKind } from "../lib/quiz";
import { exprToTex } from "../lib/mathcheck";
import { mathToDollars } from "../lib/mathText";

// Minimal question shape shared by bank rows and quiz_questions rows.
export type QuestionLike = { kind: QKind; choices: any; answer: any; tolerance: number | null; feedback: string | null };

// Renders text with inline math ($…$ or the bank's math markup) as KaTeX.
export function PromptText({ prompt }: { prompt: string }) {
  if (!prompt) return null;
  const parts = mathToDollars(prompt).split(/(\$[^$]+\$)/g);
  return <span>{parts.map((p, i) => (p.startsWith("$") && p.endsWith("$") && p.length > 1 ? <Tex key={i} expr={p.slice(1, -1)} /> : <span key={i}>{p}</span>))}</span>;
}

function Ans({ children }: { children: React.ReactNode }) {
  return <div style={{ fontSize: 13, color: "#0d9488", fontWeight: 700, marginTop: 2 }}>{children}</div>;
}

// Shows the complete question — choices (correct ones marked), the answer for
// other types, and any feedback — so a teacher can read it fully.
export function QuestionDetail({ r, hideAnswers = false }: { r: QuestionLike; hideAnswers?: boolean }) {
  const isChoice = r.kind === "multiple_choice" || r.kind === "multiple_select";
  const ansArr: any[] = Array.isArray(r.answer) ? r.answer : [r.answer];
  return (
    <div style={{ marginTop: 8, borderTop: "1px dashed #e2e8f0", paddingTop: 8 }}>
      {isChoice && Array.isArray(r.choices) && (
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {r.choices.map((c: any) => {
            const correct = !hideAnswers && ansArr.includes(c.id);
            return (
              <div key={c.id} style={{ fontSize: 13, display: "flex", gap: 6, color: correct ? "#0d9488" : "#475569", fontWeight: correct ? 700 : 400 }}>
                <span style={{ flexShrink: 0 }}>{correct ? "✓" : "○"}</span>
                <span><PromptText prompt={c.text} /></span>
              </div>
            );
          })}
        </div>
      )}
      {!hideAnswers && <>
      {r.kind === "true_false" && <Ans>Answer: {String(r.answer) === "true" ? "True" : "False"}</Ans>}
      {r.kind === "numeric" && <Ans>Answer: {String(r.answer)}{r.tolerance ? ` (± ${r.tolerance})` : ""}</Ans>}
      {r.kind === "math_expr" && <Ans>Answer: <Tex expr={exprToTex(String(r.answer ?? ""))} /></Ans>}
      {(r.kind === "fill_blank" || r.kind === "short_answer") && <Ans>Accepted: {ansArr.map(String).join("   |   ")}</Ans>}
      {(r.kind === "matching" || r.kind === "ordering") && <Ans>Answer: {JSON.stringify(r.answer)}</Ans>}
      {r.kind === "long_answer" && <Ans>Graded by hand</Ans>}
      {r.feedback && <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 6 }}>💡 <PromptText prompt={r.feedback} /></div>}
      </>}
    </div>
  );
}
