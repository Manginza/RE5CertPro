import { Link } from "react-router-dom";
import { Shield } from "lucide-react";

const practiceLinks = [
  ["RE5 Practice Exam", "/"],
  ["RE1 Practice Exam", "/re1"],
  ["RE5 Study Guide", "/study-guide"],
  ["RE5 Task 4 Course", "/course"],
  ["CPD Calculator", "/cpd-calculator"],
] as const;

const resourceLinks = [
  ["Resource Library", "/resources"],
  ["Community Forum", "/community"],
  ["Blog & Articles", "/blog"],
] as const;

const companyLinks = [
  ["About", "/about"],
  ["Contact", "/contact"],
  ["Privacy Policy", "/privacy"],
  ["Terms of Service", "/terms"],
  ["Cookie Policy", "/cookie-policy"],
] as const;

export const Footer: React.FC = () => (
  <footer className="site-footer mt-10 border-t border-border bg-[#020d1c] px-4 py-10 sm:px-6">
    <div className="mx-auto max-w-6xl">
      <div className="mb-8 flex flex-col gap-8 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <div className="mb-3 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-300 to-amber-500 text-sm font-bold text-[#412d00]">
              R
            </div>
            <span className="text-base font-bold text-amber-200">RE5 Certify Pro</span>
          </div>
          <p className="mb-3 text-sm leading-relaxed text-slate-300">
            Free exam preparation for the FSCA RE5 Representatives Examination and RE1 Key Individuals Examination. Covering all 8 FAIS tasks.
          </p>
          <p className="text-xs text-slate-400">Not affiliated with the FSCA.</p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <FooterColumn title="Practice" links={practiceLinks} />
          <FooterColumn title="Resources" links={resourceLinks} />
          <FooterColumn title="Company" links={companyLinks} />
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-slate-400">
          © {new Date().getFullYear()} RE5 Certify Pro. Content is for educational purposes only and does not constitute financial advice. RE5 and RE1 are examinations of the Financial Sector Conduct Authority (FSCA) of South Africa.
        </p>
        <Link
          to="/admin"
          aria-label="Admin"
          title="Admin"
          className="inline-flex h-11 w-11 items-center justify-center text-slate-500/40 hover:text-slate-300"
        >
          <Shield size={14} strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  </footer>
);

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly (readonly [string, string])[];
}) {
  return (
    <div>
      <div className="mb-3 text-sm font-semibold text-slate-200">{title}</div>
      <div className="flex flex-col">
        {links.map(([label, to]) => (
          <Link
            key={to}
            to={to}
            className="inline-flex min-h-10 items-center text-sm text-slate-300 hover:text-amber-200"
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
