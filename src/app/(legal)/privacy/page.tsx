import type { Metadata } from "next";
import { PageCTA } from "@/components/modules/common/PageCTA";
import { RichText } from "@/components/modules/common/RichText";
import legal from "@/data/legal.json";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Our commitment to protecting your privacy and personal data.",
};

export default function PrivacyPage() {
  return (
    <main id="main-content" className="inner-page page-privacy">
      <section className="page-heading container">
        <h1 data-reveal="headline">Privacy Policies</h1>
        <p>Last Updated: 04 Feb, 2024</p>
      </section>
      <article className="legal-copy rich-text">
        <RichText
          blocks={legal.privacy.filter(
            (b: { text: string }) => !b.text.startsWith("Last Updated")
          )}
        />
      </article>
      <PageCTA />
    </main>
  );
}
