const whatWeDo = [
  {
    number: "01",
    title: "Prepare & Distribute Meals",
    description:
      "Prepare and distribute warm, nutritious meals to people in need.",
  },
  {
    number: "02",
    title: "Clothing & Essential Items",
    description:
      "Provide clothing and everyday essential items to those without proper support.",
  },
  {
    number: "03",
    title: "Drinking Water & Beverages",
    description:
      "Share clean drinking water and beverages during street outreach.",
  },
  {
    number: "04",
    title: "Community Outreach",
    description:
      "Organize community outreach and acts of kindness—starting 1 January 2027.",
  },
  {
    number: "05",
    title: "Collective Giving",
    description:
      "Encourage people to make a difference through collective giving.",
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
              No one deserves to be forgotten.
            </h2>
            <p className="section-description">
              Every day, people walk the streets carrying silent struggles—some
              hungry, some without proper clothing, and some simply longing to
              feel that someone cares.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-text-muted">
              We exist to remind the less privileged that they are seen, valued,
              and loved. Beyond giving material support, we aim to restore
              smiles, preserve dignity, and inspire a culture of kindness within
              our communities. Every act of kindness matters.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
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
