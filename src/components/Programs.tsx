const programs = [
  {
    number: "01",
    title: "Hot Meals & Mobile Kitchens",
    location: "Makola, Agbogbloshie & Kejetia",
    description:
      "Every Saturday at dawn, our kitchen teams cook and distribute warm waakye, jollof, clean sachet water, and fruit to unhoused residents and night-market workers.",
  },
  {
    number: "02",
    title: "Kayayei & Youth Apprenticeships",
    location: "Accra & Kumasi",
    description:
      "Six-month vocational placements in tailoring, beadmaking, and catering, paired with basic literacy classes and community savings circles.",
  },
  {
    number: "03",
    title: "Street Health & NHIS Registration",
    location: "Greater Accra & Northern Region",
    description:
      "Pop-up medical screenings with volunteer nurses, malaria testing, maternal care referrals, and sponsored National Health Insurance Scheme (NHIS) cards.",
  },
  {
    number: "04",
    title: "Shelter & Family Reintegration",
    location: "Tamale & Accra",
    description:
      "Safe transitional housing, trauma-informed counseling, and mediation to reunite street-connected children with supportive relatives.",
  },
];

export function Programs() {
  return (
    <section id="programs" className="border-b border-border bg-surface py-16 sm:py-24">
      <div className="container">
        <div className="max-w-2xl">
          <p className="section-label">Our Work</p>
          <h2 className="section-heading">
            Four pillars of practical street support.
          </h2>
          <p className="section-description">
            We pair immediate relief—food, water, and medical care—with
            long-term pathways off the street.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {programs.map((program) => (
            <article
              key={program.number}
              className="border border-border bg-white p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-display text-lg font-bold text-[#C81E25]">
                  {program.number}
                </span>
                <span className="text-xs font-medium text-text-muted">
                  {program.location}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-text">
                {program.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                {program.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
