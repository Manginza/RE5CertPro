import type { ReadinessReport } from "@/lib/exam/readiness";

const TONE: Record<ReadinessReport["label"], string> = {
  Ready: "border-emerald-400/40 bg-emerald-400/10 text-emerald-200",
  "Almost Ready": "border-amber-300/40 bg-amber-300/10 text-amber-100",
  "Needs Work": "border-rose-400/40 bg-rose-400/10 text-rose-100",
};

export function ExamReadinessCard({ report }: { report: ReadinessReport }) {
  return (
    <div className={`rounded-2xl border p-4 sm:p-5 ${TONE[report.label]}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.16em]">Exam readiness</p>
      <p className="mt-1 text-2xl font-bold">{report.label}</p>
      <p className="mt-2 text-sm">
        {report.passed ? "Passed" : "Not yet passed"} against the official threshold of {report.passCount}/{report.total}.
        Score {report.scorePercent}%. Task coverage {report.coveragePercent}%.
      </p>
      {report.warnings.length > 0 && (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
          {report.warnings.map((warning) => (
            <li key={warning}>{warning}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
