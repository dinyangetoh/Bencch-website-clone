import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import posts from "../../data/posts.json";
import { Picture, PlatformStats, PageCTA } from "../../components/marketing";
import { PostCards } from "../../components/page-interactions";
import { RichText } from "../../components/rich-text";
export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return {
    title: `${post?.title || "Article not found"} | Bencch`,
    description: post?.description,
  };
}
export default async function Article({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return (
    <main id="main-content" className="inner-page">
      <section className="article-hero">
        <div className="container">
          <div>
            <time>{post.date}</time>
            <h1 data-reveal="headline">{post.title}</h1>
          </div>
          <Picture file={post.image} eager />
        </div>
      </section>
      <article className="article-copy rich-text">
        <RichText blocks={post.body} />
      </article>
      <section className="related-posts container">
        <div>
          <h2>Related blogs</h2>
          <Link className="button button-outline" href="/blog">
            See all blogs <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <PostCards items={posts.filter((p) => p.slug !== slug).slice(0, 3)} />
      </section>
      <PlatformStats />
      <PageCTA />
    </main>
  );
}
