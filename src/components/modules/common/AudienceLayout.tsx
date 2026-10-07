import reference from "@/data/reference.json";
import { Picture } from "@/components/ui/Picture";
import { GetStarted } from "@/components/ui/GetStarted";
import { BrandStrip } from "@/components/modules/common/BrandStrip";
import { FeatureRow } from "@/components/modules/common/FeatureRow";
import { FAQs } from "@/components/modules/common/FAQs";
import { PageCTA } from "@/components/modules/common/PageCTA";

import { portraits, CUSTOMER_RATING_LOGOS, audienceImages } from "@/contents/AudiencePageData";
import { MarketingHero } from "./MarketingHero";

export function AudienceLayout({
  route,
}: {
  route: "startups" | "consulting" | "talent";
}) {
  const text = reference[route];
  const start = text.findIndex((t) => t.tag === "h2");
  return (
    <>
      <MarketingHero route={route} />
      {route === "talent" && <BrandStrip />}
      <section className="audience-features container">
        <div className="audience-intro">
          <h2 data-reveal="up">{text[start].text}</h2>
          <GetStarted arrow />
        </div>
        <div>
          {audienceImages[route].map((file, i) => (
            <article className="audience-feature" key={file} data-reveal="up">
              <Picture file={file} />
              <div>
                <h3>{text[start + 1 + i * 2].text}</h3>
                <p>{text[start + 2 + i * 2].text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      {route === "talent" && (
        <FeatureRow
          title="Support that grows with your business"
          description="Get expert help as your needs become more complex. From new markets to payroll questions, our team provides practical support tailored to the way your business is growing."
          image="3xawJe6N9a6yto2WhIF7srnOOQk.webp"
          eyebrow="24/7 support"
        />
      )}
      <FAQs route={route} />
      <PageCTA />
    </>
  );
}
