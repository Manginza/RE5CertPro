import React from 'react';
import { Link } from 'react-router-dom';
const RE1LandingPage = () => {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:space-y-12 sm:px-6 sm:py-12 lg:px-8">
        {/* Hero Section */}
        <div className="text-center space-y-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
            RE1 Key Individual <span className="text-primary">Exam Prep</span>
          </h1>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground md:text-xl">
            Comprehensive practice tests and mock exams designed to help FSP owners, directors, and Compliance Officers master the RE1 Regulatory Examination.
          </p>
        </div>

        {/* At a Glance */}
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
          <h2 className="mb-6 text-2xl font-bold text-foreground">Exam At a Glance</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-black text-primary">80</div>
              <div className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Questions</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-black text-primary">150m</div>
              <div className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Duration</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-black text-primary">65%</div>
              <div className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Pass Mark</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-black text-primary">R1,300</div>
              <div className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Exam Fee</div>
            </div>
          </div>
        </div>

        {/* Cognitive Levels Breakdown */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
            <h3 className="mb-6 text-xl font-bold text-foreground">Cognitive Complexity</h3>
            <ul className="space-y-4">
              <li className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#16A34A]"></span> Level 1 (Knowledge)
                </span>
                <span className="font-bold">27% (21 Qs)</span>
              </li>
              <li className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#2563EB]"></span> Level 2 (Comprehension)
                </span>
                <span className="font-bold">39% (32 Qs)</span>
              </li>
              <li className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#D97706]"></span> Level 3 (Application)
                </span>
                <span className="font-bold">22% (18 Qs)</span>
              </li>
              <li className="flex justify-between items-center pb-3">
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#DC2626]"></span> Level 4 (Analysis)
                </span>
                <span className="font-bold">12% (9 Qs)</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-900 rounded-2xl shadow-sm border border-slate-800 p-8 text-white flex flex-col justify-center">
            <h3 className="text-xl font-bold text-[#D4A017] mb-4">Middle-Out Strategy</h3>
            <p className="text-slate-300 leading-relaxed mb-6">
              In the actual RE1 paper, the hardest Level 3 & 4 questions are grouped in the middle of the booklet (approx Q19–62). Our mock exam replicates this exact structure to prepare you for the mental fatigue.
            </p>
            <Link to="/re1/study-guide" className="text-sm font-medium hover:text-[#D4A017] underline decoration-slate-600 underline-offset-4 transition-colors">
              Read the full strategy guide →
            </Link>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col justify-center gap-3 border-t border-border pt-8 sm:flex-row sm:gap-4">
          <Link
            to="/re1/course"
            className="flex min-h-12 items-center justify-center rounded-xl bg-primary px-6 py-4 text-center font-bold text-primary-foreground"
          >
            16-Task Course Lessons
          </Link>
          <Link
            to="/re1/practice"
            className="flex min-h-12 items-center justify-center rounded-xl border-2 border-primary px-6 py-4 text-center font-bold text-primary"
          >
            Start Topic Practice
          </Link>
          <Link
            to="/re1/mock-exam"
            className="flex min-h-12 items-center justify-center rounded-xl bg-secondary px-6 py-4 text-center font-bold text-secondary-foreground"
          >
            Take 150m Mock Exam
          </Link>
          <Link
            to="/re1/readiness"
            className="flex min-h-12 items-center justify-center rounded-xl border border-border px-6 py-4 text-center font-bold text-foreground"
          >
            Unseen readiness mock
          </Link>
        </div>

        {/* Footer Info */}
        <div className="text-center text-sm text-slate-500 dark:text-slate-400 pt-8">
          Need to review the syllabus first? Check out the <Link to="/re1/study-guide" className="underline hover:text-slate-700 dark:hover:text-slate-300">Study Guide & Syllabus Breakdown</Link>.
        </div>
      </div>
    </div>
  );
};

export default RE1LandingPage;
