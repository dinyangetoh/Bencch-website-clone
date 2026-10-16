import { Picture } from "@/components/ui/Picture";
import { GetStarted } from "@/components/ui/GetStarted";

export function FeatureRow({
  title,
  description,
  bullets = [],
  image,
  reverse = false,
  yellow = false,
  eyebrow,
}: {
  title: string;
  description: string;
  bullets?: string[];
  image: string;
  reverse?: boolean;
  yellow?: boolean;
  eyebrow?: string;
}) {
  return (
    <section className={`feature-row ${yellow ? "feature-yellow" : ""}`}>
      <div
        className={`container feature-row-inner ${reverse ? "feature-reverse" : ""}`}
      >
        <div data-reveal={reverse ? "right" : "left"}>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2>{title}</h2>
          <p>{description}</p>
          {bullets.length > 0 && (
            <ul className="feature-checks">
              {bullets.map((text) => (
                <li key={text}>
                  <span aria-hidden="true">✓</span>
                  {text}
                </li>
              ))}
            </ul>
          )}
          <GetStarted arrow />
        </div>
        <div
          className="feature-picture"
          data-reveal={reverse ? "left" : "right"}
        >
          <Picture file={image} />
        </div>
      </div>
    </section>
  );
}
