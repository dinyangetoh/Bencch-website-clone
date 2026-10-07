import Link from "next/link";
import { Artwork } from "@/components/ui/Artwork";
import { GetStarted } from "@/components/ui/GetStarted";
import { destination } from "@/lib/utils";

export function HomeHero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-copy">
          <Link className="announcement" href={destination("get-started")}>
            <span className="announcement-badge">NEW</span>
            <span className="announcement-text">
              Announcing Employee Payroll of Nigeria
            </span>
          </Link>
          <h1 data-reveal="headline">
            Your team works hard,
            <br className="desktop-break" /> paying them shouldn’t be
          </h1>
          <p className="hero-description" data-reveal="up" data-delay="200">
            Run payroll across borders with accuracy and control. Onboard
            your team, manage approvals, and handle payroll payments from a
            single platform
          </p>
          <div className="benefits">
            <p>
              <span className="check">
                <Artwork name="check" eager />
              </span>
              Same day settlement
            </p>
            <p>
              <span className="check">
                <Artwork name="check" eager />
              </span>
              Even on weekends
            </p>
          </div>
          <GetStarted />
        </div>
        <div className="hero-art">
          <Artwork
            name="employee"
            alt="Employee profile with compensation, contact details, and compliance information"
            className="hero-employee"
            eager
          />
          <Artwork
            name="payroll"
            alt="Add payroll and submit a team member’s payment"
            className="hero-payroll"
            eager
          />
          <Artwork
            name="people"
            alt="Manage your people, onboarding, and payroll information"
            className="hero-people"
            eager
          />
        </div>
      </div>
    </section>
  );
}
