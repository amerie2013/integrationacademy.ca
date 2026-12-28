"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { supabase } from "../../../lib/supabase";
import { SiteHeader } from "../../../components/SiteHeader";
import { useLevelLabel } from "../../../lib/useLevelLabel";
import { getSubscriptionInfo, PLAN_PRICES, TRIAL_DAYS, type SubscriptionPlan } from "../../../lib/subscription";
import { accentFor } from "../../../lib/courseAccent";
import { courseNotice } from "../../../lib/courseNotice";
import { chapterOf } from "../../../lib/chapterTest";

type Course = { id: string; code: string | null; title: string; description: string | null; level: string | null; published?: boolean };
type Lesson = { id: string; title: string; position: number };
type Quiz = { id: string; title: string; due_date: string | null };
type Assignment = { id: string; title: string; due_date: string | null };
type Announcement = { id: string; body: string; created_at: string };
type WorksheetRow = { id: string; code: string; title: string };

export default function StudentCoursePage() {
  const t = useTranslations("courseDetail");
  const levelLabel = useLevelLabel();
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [course, setCourse] = useState<Course | null>(null);
  const [enrolled, setEnrolled] = useState(false);
  const [access, setAccess] = useState(false);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [bestScores, setBestScores] = useState<Record<string, number>>({});
  const [worksheets, setWorksheets] = useState<WorksheetRow[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [quizChapters, setQuizChapters] = useState<number[]>([]); // chapters with bank questions behind them
  const [busy, setBusy] = useState(false);
  const [buying, setBuying] = useState<string | null>(null);

  async function loadContent(uid: string | null) {
    // Students only see quizzes their teacher built for their class — not the admin's source quizzes.
    let classIds: string[] = [];
    if (uid) {
      const { data: mem } = await supabase.from("class_students").select("class_id").eq("student_id", uid);
      const ids = (mem ?? []).map((m: any) => m.class_id);
      if (ids.length) {
        const { data: cls } = await supabase.from("classes").select("id").eq("course_id", courseId).in("id", ids);
        classIds = (cls ?? []).map((c: any) => c.id);
      }
    }
    const { data: ls } = await supabase.from("lessons").select("id, title, position").eq("course_id", courseId).eq("published", true).order("position");
    // assignments — only published ones (resilient if the column doesn't exist yet)
    let as: any[] = [];
    const ra = await supabase.from("assignments").select("id, title, due_date, published").eq("course_id", courseId).order("created_at");
    if (!ra.error) as = (ra.data ?? []).filter((a: any) => a.published !== false);
    else as = (await supabase.from("assignments").select("id, title, due_date").eq("course_id", courseId).order("created_at")).data ?? [];
    // Class students see their class's own due date (blank until the teacher
    // sets one) — classes never inherit the course default. Individual students
    // (no class here) keep the course default. Matches the assignment page.
    if (classIds.length && as.length) {
      const { data: caRows } = await supabase.from("class_assignments").select("assignment_id, due_date").in("class_id", classIds);
      const dueByAsg: Record<string, string | null> = {};
      (caRows ?? []).forEach((r: any) => { if (r.due_date) dueByAsg[r.assignment_id] = r.due_date; });
      as = as.map((a: any) => ({ ...a, due_date: dueByAsg[a.id] ?? null }));
    }
    let qs: any[] = [];
    if (classIds.length) {
      const { data } = await supabase.from("quizzes").select("id, title, due_date").in("class_id", classIds).eq("published", true).order("created_at");
      qs = data ?? [];
      // class announcements (best-effort — needs the announcements migration)
      const { data: anns } = await supabase.from("announcements").select("id, body, created_at").in("class_id", classIds).order("created_at", { ascending: false });
      setAnnouncements((anns ?? []) as Announcement[]);
    }
    // Hide items the teacher locked for the student's class.
    const lockedLessons = new Set<string>(), lockedAssignments = new Set<string>(), lockedWorksheets = new Set<string>();
    if (classIds.length) {
      const { data: lk } = await supabase.from("class_locks").select("item_type, item_id").in("class_id", classIds);
      (lk ?? []).forEach((r: any) => {
        if (r.item_type === "lesson") lockedLessons.add(r.item_id);
        else if (r.item_type === "assignment") lockedAssignments.add(r.item_id);
        else if (r.item_type === "worksheet") lockedWorksheets.add(r.item_id);
      });
    }
    setLessons(((ls ?? []) as Lesson[]).filter((l) => !lockedLessons.has(l.id)));
    setQuizzes(qs as Quiz[]);
    setAssignments(((as ?? []) as Assignment[]).filter((a) => !lockedAssignments.has(a.id)));

    // worksheets (published; RLS hides drafts). Resilient if the table is missing.
    const rw = await supabase.from("worksheets").select("id, code, title").eq("course_id", courseId).eq("published", true).order("position");
    if (!rw.error) setWorksheets(((rw.data ?? []) as WorksheetRow[]).filter((w) => !lockedWorksheets.has(w.id)));

    if (uid && qs && qs.length) {
      const { data: att } = await supabase
        .from("quiz_attempts")
        .select("quiz_id, percent")
        .eq("student_id", uid)
        .in("quiz_id", qs.map((q: any) => q.id))
        .not("submitted_at", "is", null);
      const best: Record<string, number> = {};
      (att ?? []).forEach((a: any) => {
        if (a.percent != null) best[a.quiz_id] = Math.max(best[a.quiz_id] ?? 0, a.percent);
      });
      setBestScores(best);
    }
  }

  useEffect(() => {
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      const uid = session?.user.id ?? null;
      setUserId(uid);

      const { data: c } = await supabase
        .from("courses")
        .select("id, code, title, description, level, published")
        .eq("id", courseId)
        .single();
      if (!c) {
        setLoading(false);
        return;
      }
      setCourse(c as Course);

      let inClassNow = false;
      let isAdmin = false, hasGrant = false;
      if (uid) {
        const { data: en } = await supabase
          .from("enrollments")
          .select("id")
          .eq("student_id", uid)
          .eq("course_id", courseId)
          .maybeSingle();
        setEnrolled(!!en);

        // Access is PER-COURSE: admin, OR an active grant for THIS course (or an
        // all-access grant, course_id null, for a published course), OR a member
        // of a class for it (free via the teacher).
        const sub = await getSubscriptionInfo();
        isAdmin = sub?.role === "admin";
        const { data: grants } = await supabase
          .from("course_grants")
          .select("course_id")
          .eq("user_id", uid)
          .in("status", ["active", "trialing"])
          .or(`expires_at.is.null,expires_at.gt.${new Date().toISOString()}`);
        hasGrant = (grants ?? []).some((g: any) => g.course_id === courseId || (g.course_id === null && (c as Course).published));
        const { data: mem } = await supabase.from("class_students").select("class_id").eq("student_id", uid);
        const ids = (mem ?? []).map((m: any) => m.class_id);
        if (ids.length) {
          const { data: cls } = await supabase.from("classes").select("id").eq("course_id", courseId).in("id", ids);
          inClassNow = (cls ?? []).length > 0;
        }
      }
      setAccess(isAdmin || hasGrant || inClassNow);
      await loadContent(uid);
      setLoading(false);

      // Whole-chapter quizzes, one per chapter in the question bank. Loaded last
      // so the page never waits on it; on failure the rows just don't appear.
      if (session && (isAdmin || hasGrant || inClassNow)) {
        try {
          const res = await fetch("/api/practice", {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
            body: JSON.stringify({ action: "meta", courseId }),
          });
          if (res.ok) {
            const { topics } = (await res.json()) as { topics?: string[] };
            setQuizChapters([...new Set((topics ?? []).map((x) => chapterOf(x)).filter((n): n is number => n != null))]);
          }
        } catch { /* optional rows */ }
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId]);

  async function enroll() {
    if (!userId) return router.push("/login");
    setBusy(true);
    const { error } = await supabase.from("enrollments").insert({ student_id: userId, course_id: courseId });
    if (!error) {
      setEnrolled(true);
      await loadContent(userId);
    }
    setBusy(false);
  }

  // Start Stripe checkout for THIS course (per-course billing).
  async function buyCourse(plan: string) {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return router.push("/login");
    setBuying(plan);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
        body: JSON.stringify({ plan, courseId }),
      });
      const json = await res.json();
      if (json.url) { window.location.href = json.url; return; }
      alert(json.error || "Could not start checkout.");
    } catch (e: any) {
      alert(e.message || "Checkout failed.");
    }
    setBuying(null);
  }

  if (loading) {
    return (
      <main>
        <SiteHeader />
        <div style={{ padding: 48, color: "#64748b" }}>{t("loading")}</div>
      </main>
    );
  }
  if (!course) {
    return (
      <main>
        <SiteHeader />
        <div style={{ padding: 48, color: "#64748b" }}>{t("notAvailable")}</div>
      </main>
    );
  }

  // Interleave lessons / worksheets / assignments by topic code (1.1, 1.2, …),
  // showing them in the order lesson → worksheet → assignment within each topic.
  const codeOf = (s: string): [number, number] => { const m = String(s).match(/(\d+)\.(\d+)/); return m ? [+m[1], +m[2]] : [999, 999]; };
  const KIND = { lesson: 0, worksheet: 1, assignment: 2, quiz: 3, chapterQuiz: 4 } as const;
  const content = [
    ...lessons.map((l) => ({ id: l.id, kind: "lesson" as const, code: codeOf(l.title), title: l.title, href: `/lessons/${l.id}`, due: null as string | null })),
    ...worksheets.map((w) => ({ id: w.id, kind: "worksheet" as const, code: codeOf(w.code), title: `${w.code} ${w.title}`, href: `/worksheets/${w.id}`, due: null as string | null })),
    ...assignments.map((a) => ({ id: a.id, kind: "assignment" as const, code: codeOf(a.title), title: a.title, href: `/assignments/${a.id}`, due: (a.due_date ?? null) as string | null })),
    ...quizzes.map((q) => ({ id: q.id, kind: "quiz" as const, code: codeOf(q.title), title: q.title, href: `/quizzes/${q.id}`, due: (q.due_date ?? null) as string | null })),
    // sorts after everything else in its chapter
    ...quizChapters.map((n) => ({ id: String(n), kind: "chapterQuiz" as const, code: [n, 1000] as [number, number], title: t("chapterQuiz", { n }), href: `/practice?course=${courseId}&chapter=${n}`, due: null as string | null })),
  ].sort((x, y) => x.code[0] - y.code[0] || x.code[1] - y.code[1] || KIND[x.kind] - KIND[y.kind]);

  // Per-course accent — keyed by course code (e.g. ALG1 = Florida orange 🍊).
  const accent = accentFor(course.code);

  return (
    <main style={{ minHeight: "100vh" }}>
      <SiteHeader />
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "40px 28px" }}>
        <Link href="/courses" style={{ color: "#64748b", fontWeight: 600, fontSize: 14, textDecoration: "none" }}>{t("allCourses")}</Link>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", margin: "12px 0 28px", gap: 20 }}>
          <div>
            {course.code && <div style={{ fontFamily: "JetBrains Mono, monospace", color: accent.primary, fontWeight: 700, fontSize: 14 }}>{course.code}</div>}
            <h1 style={{ fontFamily: "Fraunces, serif", fontSize: 32, fontWeight: 700, margin: "4px 0 8px" }}>{course.title}</h1>
            <span style={{ fontSize: 13, fontWeight: 700, color: accent.badge, background: accent.badgeBg, padding: "3px 10px", borderRadius: 999 }}>{levelLabel(course.level)}</span>
            {course.description && <p style={{ color: "#475569", fontSize: 16, lineHeight: 1.6, marginTop: 16, maxWidth: 560 }}>{course.description}</p>}
            {courseNotice(course.code) && <p style={{ color: "#94a3b8", fontSize: 12.5, lineHeight: 1.55, marginTop: 10, maxWidth: 560 }}>{courseNotice(course.code)}</p>}
          </div>
          {access && !enrolled && (
            <button onClick={enroll} disabled={busy} style={{ background: accent.badge, color: "#fff", border: "none", borderRadius: 10, padding: "12px 24px", fontWeight: 700, fontSize: 15, cursor: "pointer", whiteSpace: "nowrap" }}>
              {busy ? t("adding") : t("addToCourses")}
            </button>
          )}
        </div>

        {!access ? (
          <div style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 14, padding: 24, color: "#9a3412" }}>
            <strong style={{ fontSize: 17 }}>{t("unlock", { title: course.title })}</strong>
            <p style={{ color: "#7c2d12", fontSize: 15, lineHeight: 1.6, margin: "8px 0 18px", maxWidth: 560 }}>
              {t.rich("unlockBody", { b: (chunks) => <strong>{chunks}</strong> })}
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 14 }}>
              <div style={buyCard}>
                <div style={buyLabel}>{t("forStudents")}</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <BuyBtn onClick={() => buyCourse("student_monthly")} busy={buying === "student_monthly"} label={`${t("monthly")} · ${priceOf("student_monthly")}`} startingLabel={t("starting")} />
                  <BuyBtn onClick={() => buyCourse("student_semester")} busy={buying === "student_semester"} label={`${t("semester")} · ${priceOf("student_semester")}`} startingLabel={t("starting")} />
                  <BuyBtn onClick={() => buyCourse("student_annual")} busy={buying === "student_annual"} primary label={`${t("annualBestValue")} · ${priceOf("student_annual")}`} startingLabel={t("starting")} />
                </div>
                <div style={buyNote}>{t("trialNote", { days: TRIAL_DAYS })} {t("taxNote")}</div>
              </div>
              <div style={buyCard}>
                <div style={buyLabel}>{t("allAccess")}</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <BuyBtn onClick={() => buyCourse("allaccess_monthly")} busy={buying === "allaccess_monthly"} label={`${t("monthly")} · ${priceOf("allaccess_monthly")}`} startingLabel={t("starting")} />
                  <BuyBtn onClick={() => buyCourse("allaccess_annual")} busy={buying === "allaccess_annual"} primary label={`${t("schoolYear")} · ${priceOf("allaccess_annual")}`} startingLabel={t("starting")} />
                </div>
                <div style={buyNote}>{t("allAccessNote")}</div>
              </div>
              <div style={buyCard}>
                <div style={buyLabel}>{t("forTeachers")}</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <BuyBtn onClick={() => buyCourse("tutor_monthly")} busy={buying === "tutor_monthly"} label={`${t("monthly")} · ${priceOf("tutor_monthly")}`} startingLabel={t("starting")} />
                  <BuyBtn onClick={() => buyCourse("tutor_annual")} busy={buying === "tutor_annual"} primary label={`${t("annual")} · ${priceOf("tutor_annual")}`} startingLabel={t("starting")} />
                </div>
              </div>
            </div>
            <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link href="/dashboard" style={{ background: "#fff", color: "#1b7a44", border: "1px solid #bfe3cd", padding: "10px 22px", borderRadius: 10, textDecoration: "none", fontWeight: 700 }}>{t("haveClassCode")}</Link>
              <Link href="/pricing" style={{ color: "#9a3412", padding: "10px 4px", textDecoration: "none", fontWeight: 700 }}>{t("comparePlans")}</Link>
            </div>
          </div>
        ) : null}

        {/* Free preview: topic 1.1 (lesson, worksheet, practice, assignment) for
            signed-in users. RLS only returns the free rows here, so `content`
            is exactly the preview. Visitors are asked to register first. */}
        {!access && !userId && (
          <div style={{ marginTop: 28 }}>
            <Section title={t("freePreview")}>
              <div style={{ padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                <div style={{ color: "#475569", fontSize: 14.5, lineHeight: 1.55, maxWidth: 520 }}>{t("freePreviewSignedOut")}</div>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <Link href="/login?mode=signup" style={{ background: accent.primary, color: "#fff", padding: "10px 18px", borderRadius: 10, textDecoration: "none", fontWeight: 700, fontSize: 14, whiteSpace: "nowrap" }}>{t("createFreeAccount")}</Link>
                  <Link href="/login" style={{ color: accent.primary, fontWeight: 700, fontSize: 14, textDecoration: "none", whiteSpace: "nowrap" }}>{t("signIn")}</Link>
                </div>
              </div>
            </Section>
          </div>
        )}
        {!access && userId && content.length > 0 && (
          <div style={{ marginTop: 28 }}>
            <Section title={t("freePreview")}>
              <div style={{ color: "#475569", fontSize: 14, padding: "12px 18px", borderBottom: "1px solid #f1f5f9" }}>{t("freePreviewBody")}</div>
              {content.map((it) => (
                <Link key={it.kind + it.id} href={it.href} style={rowLink}>
                  <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={it.kind === "lesson" ? badgeBase(accent.soft, accent.dark) : badgeStyle[it.kind]}>{t(it.kind === "chapterQuiz" ? "quizBadge" : (`${it.kind}Badge` as any))}</span>
                    <span>{it.title}</span>
                  </span>
                  <span style={{ color: accent.primary, fontWeight: 700, fontSize: 14 }}>
                    {it.kind === "worksheet" ? t("openWorksheet") : it.kind === "assignment" ? t("open") : t("read")}
                  </span>
                </Link>
              ))}
              <Link href={`/practice?course=${courseId}`} style={rowLink}>
                <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={badgeStyle.quiz}>{t("practiceBadge")}</span>
                  <span>{t("freePractice")}</span>
                </span>
                <span style={{ color: accent.primary, fontWeight: 700, fontSize: 14 }}>{t("start")}</span>
              </Link>
            </Section>
          </div>
        )}

        {!access ? null : (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap", background: accent.soft, border: `1px solid ${accent.softBorder}`, borderRadius: 14, padding: "14px 18px", marginBottom: 24 }}>
              <div style={{ color: accent.dark, fontWeight: 600, fontSize: 14 }}>
                {t("summary", { lessonsCount: lessons.length, quizzesCount: quizzes.length, assignmentsCount: assignments.length })}
                {Object.keys(bestScores).length > 0 && <> · {t("attempted", { attempted: Object.keys(bestScores).length, total: quizzes.length })}</>}
              </div>
              <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                {lessons.length > 0 && <Link href={`/lessons/${lessons[0].id}`} style={{ background: accent.primary, color: "#fff", padding: "8px 16px", borderRadius: 9, textDecoration: "none", fontWeight: 700, fontSize: 14 }}>{t("startLearning")}</Link>}
                <Link href="/progress" style={{ color: accent.primary, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>{t("myProgress")}</Link>
              </div>
            </div>

            {announcements.length > 0 && (
              <section style={{ marginBottom: 24 }}>
                {announcements.map((a) => (
                  <div key={a.id} style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 12, padding: "12px 16px", marginBottom: 8 }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: "#92400e", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 4 }}>{t("announcement")}</div>
                    <div style={{ fontSize: 14, color: "#0f172a", whiteSpace: "pre-wrap", lineHeight: 1.5 }}>{a.body}</div>
                    <div style={{ fontSize: 12, color: "#b45309", marginTop: 4 }}>{new Date(a.created_at).toLocaleString()}</div>
                  </div>
                ))}
              </section>
            )}

            <Section title={t("courseContent")}>
              {content.length === 0 ? <Empty>{t("noContent")}</Empty> : content.map((it) => (
                <Link key={it.kind + it.id} href={it.href} style={rowLink}>
                  <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={it.kind === "lesson" ? badgeBase(accent.soft, accent.dark) : badgeStyle[it.kind]}>{t(it.kind === "chapterQuiz" ? "quizBadge" : (`${it.kind}Badge` as any))}</span>
                    <span>{it.title}</span>
                  </span>
                  <span style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    {it.kind === "assignment" && <span style={{ color: "#64748b", fontSize: 14 }}>{it.due ? t("dueOn", { date: new Date(it.due).toLocaleDateString() }) : t("noDueDate")}</span>}
                    {it.kind === "quiz" && it.due && <span style={{ color: "#64748b", fontSize: 14 }}>{t("dueOn", { date: new Date(it.due).toLocaleDateString() })}</span>}
                    {it.kind === "quiz" && bestScores[it.id] != null && (
                      <span style={{ fontSize: 13, fontWeight: 700, color: "#059669", background: "#ecfdf5", padding: "3px 9px", borderRadius: 999 }}>{t("best", { pct: bestScores[it.id] })}</span>
                    )}
                    <span style={{ color: accent.primary, fontWeight: 700, fontSize: 14 }}>
                      {it.kind === "worksheet" ? t("openWorksheet") : it.kind === "assignment" ? t("open") : it.kind === "chapterQuiz" ? t("start") : it.kind === "quiz" ? (bestScores[it.id] != null ? t("review") : t("start")) : t("read")}
                    </span>
                  </span>
                </Link>
              ))}
            </Section>
          </>
        )}
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 30 }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 12px" }}>{title}</h2>
      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, overflow: "hidden" }}>{children}</div>
    </section>
  );
}
function Empty({ children }: { children: React.ReactNode }) {
  return <div style={{ color: "#94a3b8", padding: "16px 18px" }}>{children}</div>;
}
function BuyBtn({ label, startingLabel, onClick, busy, primary }: { label: string; startingLabel: string; onClick: () => void; busy?: boolean; primary?: boolean }) {
  return (
    <button onClick={onClick} disabled={busy} style={{
      background: primary ? "#1b7a44" : "#fff", color: primary ? "#fff" : "#1b7a44",
      border: primary ? "none" : "1px solid #bfe3cd", borderRadius: 9, padding: "9px 16px",
      fontWeight: 700, fontSize: 14, cursor: busy ? "default" : "pointer", opacity: busy ? 0.6 : 1, whiteSpace: "nowrap",
    }}>{busy ? startingLabel : label}</button>
  );
}
const buyCard: React.CSSProperties = { background: "#fff", border: "1px solid #fed7aa", borderRadius: 12, padding: "14px 16px" };
const priceOf = (plan: NonNullable<SubscriptionPlan>) => PLAN_PRICES[plan].price;
const buyNote: React.CSSProperties = { fontSize: 12.5, color: "#7c2d12", marginTop: 10, lineHeight: 1.45 };
const buyLabel: React.CSSProperties = { fontSize: 12, fontWeight: 800, color: "#9a3412", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 10 };
const badgeBase = (bg: string, fg: string): React.CSSProperties => ({ fontSize: 10.5, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.04em", color: fg, background: bg, padding: "3px 8px", borderRadius: 999, whiteSpace: "nowrap", minWidth: 78, textAlign: "center" });
const badgeStyle: Record<"lesson" | "worksheet" | "assignment" | "quiz" | "chapterQuiz", React.CSSProperties> = {
  lesson: badgeBase("#e7f6ec", "#0d5c30"),
  worksheet: badgeBase("#ecfdf5", "#0d9488"),
  assignment: badgeBase("#fff7ed", "#b45309"),
  quiz: badgeBase("#f5f3ff", "#6d28d9"),
  chapterQuiz: badgeBase("#f5f3ff", "#6d28d9"),
};
const rowLink: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "14px 18px",
  borderBottom: "1px solid #f1f5f9",
  textDecoration: "none",
  color: "#0f172a",
  fontWeight: 600,
};
