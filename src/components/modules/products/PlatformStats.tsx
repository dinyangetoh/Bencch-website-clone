import { Picture } from "@/components/ui/Picture";
import { GetStarted } from "@/components/ui/GetStarted";
import { countryFlags } from "@/data/constants";

export function PlatformStats() {
  return (
    <section className="platform-stats container">
      <div className="section-heading" data-reveal="up">
        <h2>
          A management platform
          <br />
          to help you succeed
        </h2>
        <p>
          Simplify your workforce&apos;s time management with our intuitive HR
          Management.
        </p>
        <GetStarted arrow />
      </div>
      <div className="stat-panels">
        <article data-reveal="left">
          <h3>
            160+ <span>countries</span>
          </h3>
          <div className="country-marquee" aria-hidden="true">
            {[0, 1].map((n) => (
              <div key={n}>
                {countryFlags.map((file) => (
                  <Picture file={file} key={file} />
                ))}
              </div>
            ))}
          </div>
        </article>
        <article data-reveal="right">
          <h3>
            12M <span>secured users</span>
          </h3>
          <Picture file="Z45sSGzKiH1mQ3ATvhKDZeSoFvg.svg" />
        </article>
      </div>
    </section>
  );
}
