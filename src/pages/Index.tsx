import { Navigate, Link } from "react-router-dom";
import RE5Exam from "@/components/RE5Exam";
import { AdSenseSlot } from "@/components/AdSenseSlot";
import { useClaudeAuth } from "@/ClaudeAuth";

/**
 * Home page — track-aware.
 *
 * - RE5-tracked users (or users with no track set): see the RE5 home (RE5Exam).
 * - RE1-tracked users: on their FIRST visit to "/" in a browser session, get
 *   redirected to /re1 so they land on RE1 content by default. After that
 *   redirect has fired once, subsequent visits to "/" render the RE5 home
 *   normally — so an RE1 user can still cross over to RE5 content
 *   intentionally without being bounced back.
 *
 * The "once per session" guard lives in sessionStorage; it resets when the
 * tab closes or when the user signs out (we clear it then too).
 */

const REDIRECT_FLAG = "re1-track-redirected";

const Index = () => {
  const { profile } = useClaudeAuth();

  if (profile?.exam_track === "RE1") {
    const alreadyRedirected =
      typeof window !== "undefined" &&
      sessionStorage.getItem(REDIRECT_FLAG) === "1";
    if (!alreadyRedirected) {
      sessionStorage.setItem(REDIRECT_FLAG, "1");
      return <Navigate to="/re1" replace />;
    }
  }

  return (
    <div className="min-h-screen bg-[#031427] text-[#d3e4fe]">
      <section className="home-hero mx-auto w-full max-w-6xl px-4 pb-4 pt-6 sm:px-6 sm:pt-8">
        <div className="rounded-2xl border border-amber-300/20 bg-white/[0.04] p-5 shadow-[0_18px_50px_rgba(0,0,0,0.25)] sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-200">
            RE5 & RE1 Exam Prep
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl">
            Study today. Sit a timed mock when you are ready.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Free FSCA RE5 and RE1 preparation with exam-style questions, explanations, and structured study notes for South African financial services professionals.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href="#practice"
              className="flex min-h-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-amber-500 px-4 text-sm font-bold text-[#412d00]"
            >
              Start RE5 practice
            </a>
            <Link
              to="/study-guide"
              className="flex min-h-12 items-center justify-center rounded-xl border border-amber-300/35 px-4 text-sm font-semibold text-amber-200"
            >
              Open study guide
            </Link>
            <Link
              to="/deeper-knowledge"
              className="flex min-h-12 items-center justify-center rounded-xl border border-white/10 px-4 text-sm font-semibold text-slate-100"
            >
              Deeper Knowledge
            </Link>
            <Link
              to="/re1"
              className="flex min-h-12 items-center justify-center rounded-xl border border-white/10 px-4 text-sm font-semibold text-slate-100"
            >
              RE1 Key Individual
            </Link>
          </div>
        </div>
      </section>

      <AdSenseSlot />
      <div id="practice">
        <RE5Exam />
      </div>
    </div>
  );
};

export default Index;
