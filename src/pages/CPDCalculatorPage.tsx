import { Calculator } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CPDCalculator } from "@/components/cpd/CPDCalculator";

const CPDCalculatorPage = () => (
  <div className="min-h-screen bg-background text-foreground">
    <main className="mx-auto max-w-4xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
      <section className="mb-10 space-y-3">
        <Badge variant="secondary" className="text-xs">
          <Calculator className="mr-1 h-3 w-3" /> Fit & Proper · CPD
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          CPD pro-rata calculator
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Work out the exact pro-rated CPD target for a representative or Key
          Individual based on their Date of First Appointment, the scope of
          their authorisation, and any approved long-term absences. Anchored
          to Board Notice 194 of 2017 Chapter 4 — the source the FSCA expects
          you to apply.
        </p>
      </section>

      <CPDCalculator />
    </main>
  </div>
);

export default CPDCalculatorPage;
