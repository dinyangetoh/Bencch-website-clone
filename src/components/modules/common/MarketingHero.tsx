import reference from "@/data/reference.json";
import { Picture } from "@/components/ui/Picture";
import { GetStarted } from "@/components/ui/GetStarted";

import { portraits, CUSTOMER_RATING_LOGOS } from "@/contents/AudiencePageData";

export type MarketingRoute = keyof typeof reference;

export function MarketingHero({ route }: { route: MarketingRoute }) {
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
