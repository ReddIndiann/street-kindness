import { FileText, ShieldCheck } from "lucide-react";
import { Badge } from "./ui/Badge";
import { Card } from "./ui/Card";

const allocations = [
  { label: "Direct Street Programs (Meals, NHIS, Apprenticeships)", pct: 84 },
  { label: "Field Logistics, Kitchens & Transport", pct: 10 },
  { label: "Administration & Compliance", pct: 6 },
];

export function Transparency() {
  return (
    <section id="transparency" className="border-b border-border bg-surface">
      <div className="container">
        <div className="grid lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 mb-12 lg:mb-0">
            <p className="section-label">Governance & Trust</p>
            <h2 className="section-heading">Where every cedi goes.</h2>
            <p className="section-description">
              Street Kindness is registered in Ghana as a non-profit
              organization. We publish quarterly expenditure ledgers so local and
              diaspora supporters can verify how funds are used.
            </p>

            <div className="mt-8 flex items-start gap-3 border border-border bg-surface-muted p-5 text-xs text-text-muted">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" />
              <div>
                <p className="font-semibold text-text">
                  Ghana Non-Profit Registration
                </p>
                <p className="mt-0.5">
                  Registrar General’s Dept. &amp; Dept. of Social Welfare
                  compliant.
                </p>
              </div>
            </div>

            <div className="mt-10 grid gap-3">
              {allocations.slice(1).map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <Badge variant="muted">{item.pct}%</Badge>
                  <span className="text-sm text-text">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card className="p-0 sm:p-0">
              <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-sm">
                <h3 className="font-display text-lg font-bold text-text mb-6">
                  2025–2026 Fund Allocation
                </h3>

                <div className="space-y-5">
                  {allocations.map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-xs font-semibold text-text mb-1.5">
                        <span>{item.label}</span>
                        <span className="tabular-nums">{item.pct}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-border overflow-hidden">
                        <div
                          className="h-full bg-brand rounded-full transition-all duration-700 ease-out"
                          style={{ width: `${item.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                  <span className="text-xs text-text-muted">
                    Audited Annual Report &amp; Field Ledger
                  </span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Request Full Financial PDF
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
