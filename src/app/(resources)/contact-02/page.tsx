import type { Metadata } from "next";
import { LeadForm } from "@/components/modules/common/LeadForm";
import { DemoButton } from "@/components/ui/DemoButton";
import { PageCTA } from "@/components/modules/common/PageCTA";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with our team for support, sales inquiries, or partnerships.",
};

export default function ContactPage() {
  return (
    <main id="main-content" className="inner-page page-contact-02">
      <section className="page-heading container">
        <h1 data-reveal="headline">Contact Us</h1>
        <p>
          Streamline HR processes and empower your team with our products.
          Effortlessly manage employee data, and more.
        </p>
      </section>
      <section className="contact-layout container">
        <div>
          <article className="contact-card" data-reveal="up">
            <h2>Speak to someone in sales</h2>
            <p>
              Find out how Bencch can help you manage payroll and support
              your growing team.
            </p>
            <DemoButton label="Book an Appointment" />
          </article>
          <article className="contact-card" data-reveal="up">
            <h2>Contact our team</h2>
            <p>
              Have a question about Bencch? Tell us what you need help with
              using the message form.
            </p>
            <a className="button" href="#contact-form">
              Send a Message <span aria-hidden="true">→</span>
            </a>
          </article>
        </div>
        <div id="contact-form">
          <h2>Send us a message</h2>
          <LeadForm kind="contact" />
        </div>
      </section>
      <PageCTA />
    </main>
  );
}
