import { Artwork } from "@/components/ui/Artwork";
import { DemoButton } from "@/components/ui/DemoButton";

export function PageCTA() {
  return (
    <section className="page-cta container">
      <div data-reveal="up">
        <p className="eyebrow">Analytics and Reporting</p>
        <h2>
          Grow Your Team,
          <br />
          Grow Your Business
        </h2>
        <p>
          Streamline HR processes and empower your team with our products.
          Effortlessly manage employee data, and more.
        </p>
        <DemoButton label="Book a Demo" />
      </div>
      <div className="page-cta-art" data-reveal="scale" data-damping="30">
        <Artwork name="efficiency" />
        <Artwork name="payments" />
        <Artwork name="businesses" />
      </div>
    </section>
  );
}
