const whatWeDo = [
  {
    number: "01",
    title: "Meals & Drinking Water",
    description:
      "Prepare and distribute warm meals, drinking water, and beverages to people in need.",
  },
  {
    number: "02",
    title: "Clothing & Essentials",
    description:
      "Provide wearable clothing and everyday essential items to those without proper support.",
  },
  {
    number: "03",
    title: "Community Outreach",
    description:
      "Organize community outreach—starting with our orphanage donation on 1 January 2027, followed by street support, rural schools, and villages.",
  },
  {
    number: "04",
    title: "Collective Giving",
    description:
      "Encourage people everywhere to make a difference through collective giving and acts of kindness.",
  },
];

export function Programs() {
  return (
    <section id="programs" className="border-b border-border bg-surface py-16 sm:py-24">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="section-label">Why We Exist</p>
            <h2 className="section-heading">
              Seen, valued, and loved.
            </h2>
            <p className="section-description">
              We exist to remind the less privileged that they are seen, valued,
              and loved. Beyond giving material support, we aim to restore
              smiles, preserve dignity, and inspire a culture of kindness within
              our communities.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {whatWeDo.map((item) => (
              <article
                key={item.number}
                className="border border-border bg-white p-6"
              >
                <span className="font-display text-lg font-bold text-[#C81E25]">
                  {item.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-text">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
