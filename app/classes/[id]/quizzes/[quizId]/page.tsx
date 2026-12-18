"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { SiteHeader } from "@/components/SiteHeader";
import { PromptText, QuestionDetail } from "@/components/QuestionDetail";
import { QKind, QKIND_LABELS } from "@/lib/quiz";

type QuizRow = {
  id: string; title: string; class_id: string | null; test_group_id: string | null;
  attempts_allowed: number | null; time_limit_minutes: number | null; passing_score: number | null;
  shuffle_questions: boolean; shuffle_choices: boolean; show_answers: string | null; due_date: string | null;
};
type QRow = { id: string; kind: QKind; prompt: string; image_url: string | null; choices: any; answer: any; tolerance: number | null; points: number | null; feedback: string | null; position: number };

const SHOW_ANSWERS: Record<string, string> = { after_submit: "After submit", after_close: "After close", never: "Never" };

// Read-only view of a class quiz (or one form of a chapter test): settings plus
// every question with its correct answer, for the class's teacher or an admin.
export default function ClassQuizViewPage() {
  const params = useParams();
  const router = useRouter();
  const classId = params.id as string;
  const quizId = params.quizId as string;

  const [loading, setLoading] = useState(true);
  const [denied, setDenied] = useState(false);
  const [className, setClassName] = useState("");
  const [quiz, setQuiz] = useState<QuizRow | null>(null);
  const [forms, setForms] = useState<{ id: string; title: string }[]>([]);
  const [questions, setQuestions] = useState<QRow[]>([]);
  const [showAnswers, setShowAnswers] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return router.push("/login");
      const { data: cls } = await supabase.from("classes").select("name, teacher_id").eq("id", classId).single();
      const { data: me } = await supabase.from("profiles").select("role").eq("id", session.user.id).single();
      if (!cls || (cls.teacher_id !== session.user.id && me?.role !== "admin")) { setDenied(true); setLoading(false); return; }
      setClassName(cls.name);

      const { data: q } = await supabase
        .from("quizzes")
        .select("id, title, class_id, test_group_id, attempts_allowed, time_limit_minutes, passing_score, shuffle_questions, shuffle_choices, show_answers, due_date")
        .eq("id", quizId)
        .single();
      if (!q || q.class_id !== classId) { setDenied(true); setLoading(false); return; }
      setQuiz(q as QuizRow);

      // Sibling forms of a multi-form chapter test, for the form switcher.
      if (q.test_group_id) {
        const { data: sib } = await supabase.from("quizzes").select("id, title").eq("test_group_id", q.test_group_id).order("title");
        setForms((sib ?? []) as { id: string; title: string }[]);
      } else setForms([]);

      const { data: qs } = await supabase
        .from("quiz_questions")
        .select("id, kind, prompt, image_url, choices, answer, tolerance, points, feedback, position")
        .eq("quiz_id", quizId)
        .order("position");
      setQuestions((qs ?? []) as QRow[]);
      setLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [classId, quizId]);

  if (loading) return (<main><SiteHeader /><div style={{ padding: 48, color: "#64748b" }}>Loading…</div></main>);
  if (denied || !quiz) return (
    <main><SiteHeader />
      <div style={{ maxWidth: 980, margin: "0 auto", padding: "32px 28px", color: "#64748b" }}>
        This quiz isn&apos;t available. <Link href={`/classes/${classId}/build`} style={{ color: "#1b7a44", fontWeight: 700 }}>← Back to class quizzes</Link>
      </div>
    </main>
  );

  const totalPoints = questions.reduce((s, q) => s + (q.points ?? 1), 0);
  const facts = [
    `${questions.length} question${questions.length !== 1 ? "s" : ""}`,
    `${totalPoints} point${totalPoints !== 1 ? "s" : ""}`,
    quiz.time_limit_minutes ? `${quiz.time_limit_minutes} min` : "No time limit",
    quiz.attempts_allowed ? `${quiz.attempts_allowed} attempt${quiz.attempts_allowed !== 1 ? "s" : ""}` : "Unlimited attempts",
    quiz.passing_score != null ? `Pass ${quiz.passing_score}%` : null,
    `Answers shown: ${SHOW_ANSWERS[quiz.show_answers ?? ""] ?? quiz.show_answers ?? "—"}`,
    quiz.due_date ? `Due ${new Date(quiz.due_date).toLocaleDateString()}` : null,
    quiz.shuffle_questions ? "Shuffled questions" : null,
    quiz.shuffle_choices ? "Shuffled choices" : null,
  ].filter(Boolean) as string[];

  return (
    <main style={{ minHeight: "100vh" }}>
      <SiteHeader />
      <div style={{ maxWidth: 980, margin: "0 auto", padding: "32px 28px 60px" }}>
        <Link href={`/classes/${classId}/build`} style={{ color: "#64748b", fontWeight: 600, fontSize: 14, textDecoration: "none" }}>← Quizzes — {className}</Link>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 12, flexWrap: "wrap", margin: "10px 0 8px" }}>
          <h1 style={{ fontFamily: "Fraunces, serif", fontSize: 28, fontWeight: 700, margin: 0 }}>{quiz.title}</h1>
          <Link href={`/classes/${classId}/quizzes/${quizId}/results`} style={{ background: "#fff", color: "#1b7a44", border: "1px solid #1b7a44", borderRadius: 9, padding: "8px 16px", fontWeight: 700, fontSize: 14, textDecoration: "none" }}>Student results →</Link>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 18 }}>
          {facts.map((f) => <span key={f} style={{ fontSize: 13, color: "#475569", background: "#f1f5f9", borderRadius: 999, padding: "3px 10px" }}>{f}</span>)}
        </div>

        {forms.length > 1 && (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
            {forms.map((f) => {
              const label = f.title.match(/Form\s+[A-Z]$/i)?.[0] ?? f.title;
              const active = f.id === quizId;
              return (
                <Link key={f.id} href={`/classes/${classId}/quizzes/${f.id}`} style={{ padding: "7px 14px", borderRadius: 8, fontWeight: 700, fontSize: 13, textDecoration: "none", background: active ? "#1b7a44" : "#fff", color: active ? "#fff" : "#1b7a44", border: "1px solid #1b7a44" }}>{label}</Link>
              );
            })}
          </div>
        )}

        <label style={{ display: "flex", gap: 7, alignItems: "center", fontSize: 14, fontWeight: 600, color: "#334155", cursor: "pointer", marginBottom: 12 }}>
          <input type="checkbox" checked={showAnswers} onChange={(e) => setShowAnswers(e.target.checked)} /> Show answers
        </label>

        {questions.length === 0 ? (
          <div style={{ color: "#64748b", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 18 }}>This quiz has no questions.</div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {questions.map((q, i) => (
              <div key={q.id} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "12px 16px", display: "flex", gap: 12 }}>
                <div style={{ fontWeight: 700, color: "#1b7a44", minWidth: 24 }}>{i + 1}.</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 8, marginBottom: 4, alignItems: "center", flexWrap: "wrap" }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#0d9488", background: "#ecfdf5", padding: "2px 8px", borderRadius: 999 }}>{QKIND_LABELS[q.kind] ?? q.kind}</span>
                    <span style={{ fontSize: 12, color: "#94a3b8" }}>{q.points ?? 1} pt{(q.points ?? 1) !== 1 ? "s" : ""}</span>
                  </div>
                  <div style={{ fontSize: 15, lineHeight: 1.55 }}><PromptText prompt={q.prompt} /></div>
                  {q.image_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={q.image_url} alt="Figure for this question" loading="lazy" style={{ display: "block", maxWidth: "100%", width: 360, marginTop: 8, borderRadius: 8, border: "1px solid #e2e8f0", background: "#fff" }} />
                  )}
                  {(showAnswers || q.kind === "multiple_choice" || q.kind === "multiple_select") && <QuestionDetail r={q} hideAnswers={!showAnswers} />}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
