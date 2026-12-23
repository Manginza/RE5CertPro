import { COMPLIANCE_DISCLAIMER } from "@/lib/exam/constants";

export function ComplianceDisclaimer({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs leading-relaxed text-muted-foreground ${className}`}>
      {COMPLIANCE_DISCLAIMER}
    </p>
  );
}
