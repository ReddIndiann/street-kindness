const milestones = [
  {
    value: "Jan 1, 2027",
    label: "First Outreach",
    detail: "Orphanage donation drive",
  },
  {
    value: "Phase 2",
    label: "Street Relief",
    detail: "Food & clothes for the homeless",
  },
  {
    value: "Phase 3",
    label: "Rural Schools",
    detail: "Supplies & support with sponsors",
  },
  {
    value: "Phase 4",
    label: "Villages",
    detail: "Expanding aid to remote communities",
  },
];

export function ImpactStats() {
  return (
    <section id="impact" className="bg-[#141414] py-16 text-stone-100 sm:py-20">
      <div className="container">
        <div className="flex flex-col justify-between gap-4 border-b border-stone-800 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F5B727]">
              2027 Mission Plan
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
              Built on transparency and community sponsorship.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-stone-300">
            Every cedi and item donated goes directly toward our upcoming
            outreaches.
          </p>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {milestones.map((item) => (
            <div key={item.label} className="border-l border-stone-700 pl-5">
              <p className="font-display text-2xl font-bold text-[#F5B727] sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-white">
                {item.label}
              </p>
              <p className="mt-1 text-xs text-stone-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
