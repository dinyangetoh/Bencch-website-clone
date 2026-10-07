import type { Metadata } from "next";
import { PageCTA } from "@/components/modules/common/PageCTA";
import { RichText } from "@/components/modules/common/RichText";
import legal from "@/data/legal.json";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms and conditions for using the Bencch platform.",
};

export default function TermsPage() {
  return (
    <main id="main-content" className="inner-page page-terms">
      <section className="page-heading container">
        <h1 data-reveal="headline">Terms &amp; Conditions</h1>
        <p>Last Updated: 04 Feb, 2024</p>
      </section>
      <article className="legal-copy rich-text">
        <RichText
          blocks={legal.terms.filter(
            (b: { text: string }) => !b.text.startsWith("Last Updated")
          )}
        />
      </article>
      <PageCTA />
    </main>
  );
}
