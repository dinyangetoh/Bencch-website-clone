import { Artwork } from "@/components/ui/Artwork";
import { GetStarted } from "@/components/ui/GetStarted";

export function HomeCallToAction() {
  return (
    <section className="closing-section">
      <div className="closing container">
        <div className="closing-copy">
          <p className="closing-eyebrow" data-reveal="up">
            <span className="desktop-cta-copy">
              Run payroll on one platform, globally
            </span>
            <span className="mobile-cta-copy">
              One modern experience
              <br /> for today&apos;s workforce
            </span>
          </p>
          <h2 data-reveal="up" data-delay="100">
            Payroll your team can count on
          </h2>
          <p data-reveal="up" data-delay="200">
            Set up in under 10 minutes and run your first payroll today.
          </p>
          <div className="closing-button" data-reveal="up" data-delay="300">
            <GetStarted variant="button-light" arrow />
          </div>
        </div>
        <div className="closing-art">
          <Artwork
            name="efficiency"
            alt="90% improvement in teamwork efficiency"
          />
          <div>
            <Artwork
              name="payments"
              alt="Team payments approval"
            />
            <Artwork
              name="businesses"
              alt="500+ businesses already joined"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
