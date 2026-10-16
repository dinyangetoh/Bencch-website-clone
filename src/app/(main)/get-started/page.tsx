import type { Metadata } from "next";
import { DemoRequestForm } from "@/components/modules/common/DemoRequestForm";

export const metadata: Metadata = {
  title: "Book a Demo",
  description: "See how Bencch can streamline your global payroll and HR. Get a personalized walkthrough.",
};

export default function DemoPage() {
  return (
    <main id="main-content" className="inner-page page-get-started">
      <section className="demo-section container">
        <div className="demo-card">
          <h1 data-reveal="headline">Schedule A Personalized Demo</h1>
          <p>
            See how Bencch simplifies global payroll, contractors, and
            statutory compliance.
          </p>
          <DemoRequestForm />
        </div>
      </section>
    </main>
  );
}
