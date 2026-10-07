import reference from "@/data/reference.json";
import { Picture } from "@/components/ui/Picture";
import { GetStarted } from "@/components/ui/GetStarted";
import { BrandStrip } from "@/components/modules/common/BrandStrip";
import { FeatureRow } from "@/components/modules/common/FeatureRow";
import { FAQs } from "@/components/modules/common/FAQs";
import { PageCTA } from "@/components/modules/common/PageCTA";

export type MarketingRoute = keyof typeof reference;

const portraits: Record<string, string[]> = {
  "product-global-payroll": [
    "vkqDA2mpWRrXXwGBYp2Gu5ONk.webp",
    "MzFEolB87wSpDqM7ki19GmBHtQ.webp",
  ],
  startups: [
    "a1ROUneUWjqsjkCAHF3xM5w1pw.webp",
    "AN8CNcwVKQty8cvIEgJcl3yFiI.webp",
  ],
  consulting: [
    "B5hViPsbuFauLa5UA2p3bwBHzQ.webp",
    "IVNZFhcGLGvwzkTdIASqGUg2Dd4.webp",
  ],
  talent: [
    "Wm9pU6vUMqSxw8AkUnjdPAoT8x0.webp",
    "LBH3iJbvoYcCf96v24EYjIEdVXk.webp",
  ],
};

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
              {[
                "tZu8lZzPY0OOCLnuvI8pxyA.webp",
                "KwMHbRZPpQQXS0U39uRR8lXEVc.webp",
                "Ycj8k0i2b0IXWO83cNJpp1sfQk.webp",
              ].map((file) => (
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

const audienceImages: Record<string, string[]> = {
  startups: [
    "LSe3DIOd59TRMhQT4XNPhy9o.webp",
    "XbKeciOxtUQhtnxAWIyQBl2FXQ.webp",
    "K8d7SdAXzGNHVteGeZ5YXoP6eLs.webp",
    "g7TaJt1C8mrPlY8hIUxGj7NUM.webp",
  ],
  consulting: [
    "ZGMMyJJWb8MHBkwSPPUiUBxjIk.webp",
    "cYhu8dMsdNAyblkVeTTYTantU.webp",
    "NonfRwhyH4DYvEQ0gJsbU2EfgQ.webp",
    "oTu1k0onypTRYEENxkem7W3Fcqc.webp",
  ],
  talent: [
    "BFOimGRxDqf5FpWIFEiLnAwrB0.webp",
    "ZegkShNaKNwsbdwsdQq4yjBDHTk.webp",
    "7gVQPECbDCSd69iL5LYBBRSkc.webp",
    "2fMDyfNq9WDib3ie3GtSzJogJRo.webp",
  ],
};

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
