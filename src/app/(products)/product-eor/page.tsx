import type { Metadata } from "next";
import reference from "@/data/reference.json";
import { Picture } from "@/components/ui/Picture";
import { GetStarted } from "@/components/ui/GetStarted";
import { BrandStrip } from "@/components/modules/common/BrandStrip";
import { FeatureRow } from "@/components/modules/common/FeatureRow";
import { FAQs } from "@/components/modules/common/FAQs";
import { PageCTA } from "@/components/modules/common/PageCTA";

export const metadata: Metadata = {
  title: "Employer of Record (EOR)",
  description: "Hire internationally without setting up local entities. Complete compliance and payroll.",
};

export default function Page() {
  const text = reference["product-eor"];
  return (
    <>
      <section className="center-hero container">
        <h1 data-reveal="headline">{text[0].text}</h1>
        <p data-reveal="up">{text[1].text}</p>
        <GetStarted arrow />
        <div className="eor-hero-art" data-reveal="scale">
          <Picture
            file="nCLsjWI11Apu1QFV7f8vNK04M.webp"
            alt="Employee payroll overview"
          />
        </div>
      </section>
      <BrandStrip />
      <section className="payroll-steps container">
        <h2 data-reveal="up">From gross pay to net pay, on autopilot</h2>
        <div>
          {[
            "UUrVVTEa8vhbGma6IWn4XSI3Q.webp",
            "MemKdUm4jnnfZBQBPdbUGhV3PGk.webp",
            "NDsJFJCbBeoewpTbHVOyRsrzkpM.webp",
          ].map((image, i) => (
            <article key={image} data-reveal="up" data-delay={i * 100}>
              <Picture file={image} />
              <h3>{text[5 + i * 2].text}</h3>
              <p>{text[6 + i * 2].text}</p>
            </article>
          ))}
        </div>
      </section>
      {[
        "8QSCjzGiUuhc8sv9JarNM8uFo.webp",
        "G6g6wRYlDekHUdI2gXBunOJohY.webp",
        "ggssXu8z4DIIkjqzzOldFfibGo.webp",
      ].map((image, i) => {
        const start = 11 + i * 5;
        return (
          <FeatureRow
            key={image}
            title={text[start].text}
            description={text[start + 1].text}
            bullets={text.slice(start + 2, start + 5).map((t) => t.text)}
            image={image}
            reverse={i % 2 === 1}
          />
        );
      })}
      <FAQs route="product-eor" />
      <PageCTA />
    </>
  );
}
