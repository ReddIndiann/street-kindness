const stats = [
  { value: "48,500+", label: "Hot Meals Served", detail: "Accra, Kumasi & Tamale" },
  { value: "620+", label: "Youth & Kayayei Trained", detail: "Tailoring, catering & literacy" },
  { value: "1,400+", label: "NHIS Cards Sponsored", detail: "Free clinic & hospital access" },
  { value: "190+", label: "Active Volunteers", detail: "Nurses, students & drivers" },
];

export function ImpactStats() {
  return (
    <section id="impact" className="bg-text py-20 sm:py-28 text-surface">
      <div className="container">
        <div className="flex flex-col justify-between gap-4 border-b border-text/10 pb-8 md:flex-row md:items-end mb-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Field Ledger • 2021–2026
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-surface sm:text-4xl">
              Accountable to the communities we serve.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-text/70">
            Every cedi goes directly toward food, medical supplies, and
            apprenticeship stipends.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-text/10 bg-text/80 p-6 sm:p-8 backdrop-blur-sm shadow-xl hover:border-accent/30 transition-colors"
            >
              <p className="font-display text-4xl font-bold text-accent sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-3 text-sm font-semibold text-surface">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-text/60">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
