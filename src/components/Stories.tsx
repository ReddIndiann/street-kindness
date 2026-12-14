const stories = [
  {
    tag: "Vocational Training • Accra",
    title: "From Makola head porter to tailoring apprentice.",
    excerpt:
      "After three years carrying loads at Makola Market, Amina joined our 6-month apprenticeship cohort. Today she sews school uniforms in Madina and mentors younger kayayei.",
    date: "November 2026",
  },
  {
    tag: "Health Outreach • Tamale",
    title: "180 NHIS cards issued in a single weekend.",
    excerpt:
      "Working alongside volunteer nurses from Tamale Teaching Hospital, our team registered 180 street-connected youth and mothers for free clinic access.",
    date: "October 2026",
  },
  {
    tag: "Mobile Kitchen • Kumasi",
    title: "Saturday dawn at Kejetia Market.",
    excerpt:
      "Every Saturday at 5:45 AM, 14 volunteers pack 350 warm waakye and jollof meals before the morning rush begins.",
    date: "October 2026",
  },
];

export function Stories() {
  return (
    <section id="stories" className="border-b border-border bg-surface-muted">
      <div className="container">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-8 sm:flex-row sm:items-end mb-16">
          <div>
            <p className="section-label">Field Dispatches</p>
            <h2 className="section-heading">Stories from the street.</h2>
          </div>
          <p className="text-xs font-medium text-text-muted">
            Names changed where requested for privacy.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {stories.map((story) => (
            <article key={story.title} className="card fade-in cursor-pointer group">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-brand">
                  {story.tag}
                </p>
                <h3 className="mt-3 font-display text-xl font-bold leading-snug text-text group-hover:text-brand transition-colors">
                  {story.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-text-muted">
                  {story.excerpt}
                </p>
              </div>
              <p className="mt-6 border-t border-border pt-3 text-xs font-medium text-text-muted">
                {story.date}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
