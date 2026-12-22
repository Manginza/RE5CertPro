import React from 'react';
import { Link } from 'react-router-dom';
const RE1StudyGuidePage = () => {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:space-y-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link to="/re1" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
            ← Back to RE1 Dashboard
          </Link>
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl font-extrabold text-foreground md:text-4xl">
            RE1 Study Guide & <span className="text-primary">Protocols</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Master the syllabus, understand the strategies, and prepare for exam day.
          </p>
        </div>

        {/* Exam Format Warning */}
        <div className="rounded-r-lg border-l-4 border-primary bg-primary/10 p-5 sm:p-6">
          <h3 className="mb-2 flex items-center gap-2 text-lg font-bold text-primary">
            Real Exam Format Reminder
          </h3>
          <p className="text-foreground">
            The actual RE1 exam is <strong>paper-based and closed-book</strong>, conducted at a supervised venue. No phones, notes, or reference materials are permitted. Practice here to build knowledge — the real exam requires you to recall legislation from memory.
          </p>
        </div>

        {/* Protocols */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-foreground">
              Bubble Sheet Protocol
            </h3>
            <ul className="list-disc space-y-3 pl-5 text-muted-foreground">
              <li>Use <strong>pencil only</strong> (no ink or pens).</li>
              <li>Place a <strong>ruler under each row</strong> to prevent alignment errors.</li>
              <li>Fully shade the circle corresponding to your answer.</li>
              <li><strong>Never double-mark a row</strong> — the scanner reads it as incorrect. If you change your mind, erase the previous mark completely.</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-foreground">
              Middle-Out Strategy
            </h3>
            <p className="mb-4 text-muted-foreground">
              Questions 19–62 in the real exam contain the hardest Level 3 (Application) and Level 4 (Analysis) questions. 
            </p>
            <p className="text-muted-foreground">
              <strong>Strategy:</strong> Consider answering the first 18 and last 18 questions first to secure easier marks and build confidence before tackling the complex middle block.
            </p>
          </div>
        </div>

        {/* Task Areas */}
        <div className="space-y-6">
          <h2 className="border-b border-border pb-4 text-2xl font-bold text-foreground">
            Core Task Areas
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "Demonstrate understanding of the FAIS Act",
              "Contribute towards obtaining an FSP licence",
              "Maintain FSP licence requirements",
              "Manage and oversee Representatives",
              "Ensure FSP operational ability",
              "Manage FSP financial soundness",
              "Implement FICA and AML processes",
              "Manage conflicts of interest",
              "Understand the role of the Compliance Officer",
              "Manage complaints and FAIS Ombud processes",
              "Understand suspension, withdrawal and lapsing of licences",
              "Understand statutory debarment (Section 14)",
              "Understand General Code of Conduct requirements",
              "Manage regulatory levies and reporting",
              "Oversee client advice and needs analysis processes",
              "Understand FSP business rescue and liquidation"
            ].map((task, i) => (
              <div key={i} className="flex items-start gap-3 rounded-lg border border-border bg-card p-4">
                <span className="rounded bg-muted px-2 py-1 text-xs font-bold text-primary">
                  Task {i + 1}
                </span>
                <span className="text-sm font-medium text-foreground">
                  {task}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Exam Day Checklist */}
        <div className="bg-slate-900 rounded-2xl p-8 text-white">
          <h3 className="text-xl font-bold text-[#D4A017] mb-6">Exam Day Checklist</h3>
          <ul className="space-y-3 font-medium">
            <li className="flex items-center gap-3">
              <div className="w-5 h-5 rounded border border-white/30 flex items-center justify-center text-[#16A34A]">✓</div>
              Original ID Document (No copies)
            </li>
            <li className="flex items-center gap-3">
              <div className="w-5 h-5 rounded border border-white/30 flex items-center justify-center text-[#16A34A]">✓</div>
              Exam Booking Confirmation Printout
            </li>
            <li className="flex items-center gap-3">
              <div className="w-5 h-5 rounded border border-white/30 flex items-center justify-center text-[#16A34A]">✓</div>
              At least 2 HB Pencils and an Eraser
            </li>
            <li className="flex items-center gap-3">
              <div className="w-5 h-5 rounded border border-white/30 flex items-center justify-center text-[#16A34A]">✓</div>
              A clear plastic ruler (for bubble sheet alignment)
            </li>
            <li className="flex items-center gap-3">
              <div className="w-5 h-5 rounded border border-white/30 flex items-center justify-center text-[#16A34A]">✓</div>
              Bottle of water (transparent, labels removed)
            </li>
          </ul>

          <div className="mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-sm text-slate-400">
              Administered by Moonstone<br/>
              <a href="mailto:faisexam@moonstoneinfo.co.za" className="hover:text-white">faisexam@moonstoneinfo.co.za</a> | (021) 883 8000
            </div>
            <a 
              href="https://www.faisexam.co.za" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-2 bg-[#D4A017] text-slate-900 font-bold rounded hover:bg-[#D4A017]/90 transition-colors"
            >
              Book Real Exam
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RE1StudyGuidePage;
