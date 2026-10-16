import type { Metadata } from "next";
import { BlogSearch } from "@/components/modules/blog/BlogSearch";
import { PlatformStats } from "@/components/modules/products/PlatformStats";
import { PageCTA } from "@/components/modules/common/PageCTA";

export const metadata: Metadata = {
  title: "Blog",
  description: "Insights, guides, and updates on global HR, payroll, and workforce management.",
};

export default function BlogPage() {
  return (
    <main id="main-content" className="inner-page page-blog">
      <section className="page-heading blog-heading container">
        <h1 data-reveal="headline">Blogs &amp; News</h1>
        <p>
          Streamline HR processes and empower your team with our products.
          Effortlessly manage employee data, and more.
        </p>
      </section>
      <BlogSearch />
      <PlatformStats />
      <PageCTA />
    </main>
  );
}
