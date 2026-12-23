import { Link } from 'react-router-dom';
import { re1Lessons } from '@/data/re1Course';
import { re1CriteriaForTask } from '@/data/re1Course/qualifyingCriteria';
import { ComplianceDisclaimer } from '@/components/exam/ComplianceDisclaimer';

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
    <div className="min-h-screen bg-background font-sans text-foreground">
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:space-y-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link to="/re1" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
            ← Back to RE1 Dashboard
          </Link>
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl font-extrabold text-foreground md:text-4xl">
            RE1 Study Guide & <span className="text-primary">144 Qualifying Criteria</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            The RE1 paper has 80 questions, lasts 150 minutes, and requires 52 correct answers (65%).
            The syllabus is the 16 FSCA tasks and 144 qualifying criteria below.
          </p>
        </div>

        <div className="rounded-r-lg border-l-4 border-primary bg-primary/10 p-5 sm:p-6">
          <h3 className="mb-2 text-lg font-bold text-primary">Key Individual statutory anchors</h3>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground">
            <li>RE1 must be passed before FSCA approval as a Key Individual (BN 194 s26(6)). There is no 2-year supervision window for KI approval.</li>
            <li>A KI needs at least 1 year of management or oversight experience; that experience lapses after 5 consecutive years of inactivity.</li>
            <li>A Compliance Officer is mandatory if the FSP has more than one KI or at least one representative (FAIS s17 and BN 127 of 2010). Phase I lapses after 12 months without Phase II.</li>
            <li>Section 14 debarment requires adequate written notice, a written debarment policy, and a reasonable opportunity to respond. Notify the FSCA within 5 days (form) and 15 days (grounds). A Tribunal application does not suspend debarment unless a stay is granted under FSR Act s231.</li>
            <li>FAIS Ombud cap: R3,500,000 for complaints received on or after 1 July 2024. R800,000 is historical only.</li>
          </ul>
          <ComplianceDisclaimer className="mt-4" />
        </div>

        <div className="space-y-6">
          <h2 className="border-b border-border pb-4 text-2xl font-bold text-foreground">
            Official 16 RE1 tasks
          </h2>
          <div className="space-y-4">
            {RE1_TASKS.map((task, i) => {
              const lesson = re1Lessons.find((l) => l.taskNumber === i + 1);
              const criteria = re1CriteriaForTask(i + 1);
              return (
                <section key={task} className="rounded-xl border border-border bg-card p-4 sm:p-5">
                  <h3 className="font-semibold text-foreground">
                    Task {i + 1} — {task}
                  </h3>
                  {lesson && (
                    <p className="mt-2 text-sm text-muted-foreground">{lesson.qcDescription}</p>
                  )}
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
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
