import Link from "next/link";
import { destination } from "@/lib/utils";
import { Artwork } from "@/components/ui/Artwork";
import { productLinks, audienceLinks } from "@/data/constants";

const FOOTER_COLUMNS = [
  {
    title: "Products",
    links: [...productLinks, { text: "Pricing", path: "pricing" }],
  },
  {
    title: "Company",
    links: [
      { text: "About", path: "about" },
      { text: "Blogs", path: "blog" },
      { text: "Contact", path: "contact-02" },
      {
        text: "Blog Details",
        path: "blog/how-to-build-an-emergency-fund-and-plan-for-the-future",
      },
    ],
  },
  { title: "Who we serve", links: audienceLinks },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-brand" data-reveal="up">
          <Link href="/" aria-label="Bencch home">
            <Artwork name="logo" alt="Bencch" />
          </Link>
          <p>Start building your insights hub with lightweight analysis.</p>
          <div className="social-links">
            <Link href="https://www.facebook.com" aria-label="Facebook">
              <span aria-hidden="true">f</span>
            </Link>
            <Link href="https://www.twitter.com" aria-label="Twitter">
              <span aria-hidden="true">𝕏</span>
            </Link>
            <Link href="https://www.instagram.com" aria-label="Instagram">
              <span className="instagram-icon" aria-hidden="true" />
            </Link>
            <Link href="https://www.linkedin.com" aria-label="LinkedIn">
              <span aria-hidden="true">in</span>
            </Link>
          </div>
        </div>
        <div className="footer-columns">
          {FOOTER_COLUMNS.map((column, index) => (
            <div
              className="footer-column"
              key={column.title}
              data-reveal="up"
              data-delay={(index + 1) * 100}
            >
              <h3>{column.title}</h3>
              {column.links.map(({ text, path }) => (
                <Link href={destination(path)} key={path}>
                  {text}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© 2026 CollectWire. All rights reserved.</p>
          <div>
            <Link href={destination("terms")}>Terms of Services</Link>
            <Link href={destination("privacy")}>Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
