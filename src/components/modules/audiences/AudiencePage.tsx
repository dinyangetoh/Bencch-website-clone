import reference from "@/data/reference.json";
import { Picture } from "@/components/ui/Picture";
import { GetStarted } from "@/components/ui/GetStarted";
import { BrandStrip } from "@/components/modules/common/BrandStrip";
import { FeatureRow } from "@/components/modules/common/FeatureRow";
import { FAQs } from "@/components/modules/common/FAQs";
import { PageCTA } from "@/components/modules/common/PageCTA";

import { portraits, CUSTOMER_RATING_LOGOS, audienceImages } from "./AudiencePageData";

export type MarketingRoute = keyof typeof reference;

export function SplitHero({ route }: { route: MarketingRoute }) {
  const content = reference[route];
  const photos = portraits[route];
  return (
    <section className="split-hero">
      <div className="container split-hero-inner">
        <div className="split-hero-copy">
          <h1 data-reveal="headline">{content[0].text}</h1>
          <p data-reveal="up" data-delay="100">
            {content[1].text}
          </p>
          <GetStarted arrow />
          <div className="customer-rating">
            <div>
              {CUSTOMER_RATING_LOGOS.map((file) => (
                <Picture file={file} key={file} />
              ))}
            </div>
            <div>
              <strong>
                4.8 <span aria-label="5 stars">★★★★★</span>
              </strong>
              <small>325k Satisfied Customers</small>
            </div>
          </div>
        </div>
        <div className="portrait-stage" data-reveal="right">
          <Picture file={photos[0]} className="portrait-main" eager />
          <Picture
            file="OlMfqbnJXkQ48YsVbiMpqzxC2fc.webp"
            className="portrait-pie"
          />
          <Picture file={photos[1]} className="portrait-payment" />
          <Picture
            file="untT5e6jjDNorWkII3DSutfDa8.webp"
            className="portrait-payroll"
          />
        </div>
      </div>
    </section>
  );
}



export function AudiencePage({
  route,
}: {
  route: "startups" | "consulting" | "talent";
}) {
  const text = reference[route];
  const start = text.findIndex((t) => t.tag === "h2");
  return (
    <>
      <SplitHero route={route} />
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
