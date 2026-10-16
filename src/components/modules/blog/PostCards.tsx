import Link from "next/link";
import posts from "@/data/posts.json";
import { Picture } from "@/components/ui/Picture";

export function PostCards({ items = posts }: { items?: typeof posts }) {
  return (
    <div className="blog-grid">
      {items.map((post) => (
        <article className="blog-card" key={post.slug}>
          <Link href={`/blog/${post.slug}`}>
            <div className="blog-image">
              <Picture file={post.image} alt="" />
            </div>
            <h2>{post.title}</h2>
          </Link>
          <p>{post.description}</p>
          <time>{post.date}</time>
        </article>
      ))}
    </div>
  );
}
