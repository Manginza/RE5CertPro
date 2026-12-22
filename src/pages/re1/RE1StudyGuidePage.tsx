import React from "react";
import { Link } from "react-router-dom";
import { RE1TopNav } from "@/components/re1/RE1TopNav";
import { re1Lessons } from "@/data/re1Course";
import { re1CriteriaForTask } from "@/data/re1Course/qualifyingCriteria";

const RE1_TASKS = [
  "Demonstrate understanding of the FAIS Act as a regulatory framework.",
  "Define financial products and financial services.",
  "Maintain the licence of the FSP.",
  "Operate as a key individual in terms of the FAIS Act.",
  "Manage and oversee the operational ability of the FSP.",
  "Adhere to the specific Codes of Conduct.",
  "Manage and oversee the compliance functions as required by the FAIS Act.",
  "Comply with regulated record keeping requirements.",
  "Manage and oversee the accounting and auditing requirements.",
  "Manage and oversee the requirements of the FIC Act and Money Laundering and Terrorist Financing control regulations, as it applies to the FSP.",
  "Deal with complaints that have been submitted to the Ombud for FSPs.",
  "Define the role of the representative in terms of the FAIS Act.",
  "Manage and oversee the appointment of representatives.",
  "Manage the rendering of services under supervision.",
  "Manage and oversee the representatives appointed by a FSP.",
  "Debar representatives that have failed to comply with any provision of the FAIS Act in a material manner.",
];

const RE1StudyGuidePage = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
      <RE1TopNav />
      <div className="max-w-4xl mx-auto space-y-12 py-12 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link to="/re1" className="text-sm font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-300">
            ← Back to RE1 Dashboard
          </Link>
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#1B3A6B] dark:text-white">
            RE1 Study Guide
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            The RE1 paper has 80 questions, lasts 150 minutes, and requires 52 correct answers (65%).
            The syllabus is the 16 FSCA tasks and 144 qualifying criteria below.
          </p>
        </div>

        <div className="bg-blue-50 dark:bg-[#1B3A6B]/20 border-l-4 border-[#1B3A6B] p-6 rounded-r-lg">
          <h2 className="text-lg font-bold text-[#1B3A6B] dark:text-blue-400 mb-2">Exam format</h2>
          <p className="text-slate-700 dark:text-slate-300">
            The live RE1 examination is closed-book. Aim for 75–80% on an unseen readiness mock before booking.
          </p>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-4">
            Official 16 RE1 tasks
          </h2>
          <div className="space-y-4">
            {RE1_TASKS.map((task, i) => {
              const lesson = re1Lessons.find((l) => l.taskNumber === i + 1);
              const criteria = re1CriteriaForTask(i + 1);
              return (
                <section key={task} className="bg-white dark:bg-slate-900 p-5 rounded-lg border border-slate-200 dark:border-slate-800">
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    Task {i + 1} — {task}
                  </h3>
                  {lesson && (
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{lesson.qcDescription}</p>
                  )}
                  <ul className="mt-3 list-disc pl-5 text-sm text-slate-600 dark:text-slate-300 space-y-1">
                    {criteria.map((qc) => (
                      <li key={qc.qc}>QC{qc.qc}: {qc.criterion}</li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RE1StudyGuidePage;
