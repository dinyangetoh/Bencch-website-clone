import { Artwork, type AssetName } from "@/components/ui/Artwork";

const audiences: { title: string; description: string; icon: AssetName }[] = [
  {
    title: "Startups & Growing Teams",
    description:
      "You’re growing fast and hiring faster. Set up payroll in minutes, scale with your team, and keep operations running while you focus on the business.",
    icon: "startup",
  },
  {
    title: "Recruiting Firms",
    description:
      "Manage payroll across clients, contracts, and billing setups in one system, so complexity doesn’t turn into costly errors.",
    icon: "recruiting",
  },
  {
    title: "Tech consulting",
    description:
      "Got remote talents in three time zones, a mix of contractors and full-timers, and a finance team of one. Bencch was built for teams like yours.",
    icon: "consulting",
  },
];

export function HomeAudiences() {
  return (
    <section
      className="audiences container"
      id="who-we-serve"
      aria-labelledby="audiences-heading"
    >
      <h2 id="audiences-heading" data-reveal="up">
        Built for workforce of all sizes
      </h2>
      <div className="audience-grid">
        {audiences.map((audience, index) => (
          <article
            key={audience.title}
            data-reveal="up"
            data-delay={[100, 200, 400][index]}
          >
            <h3>
              <Artwork name={audience.icon} />
              {audience.title}
            </h3>
            <p>{audience.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
