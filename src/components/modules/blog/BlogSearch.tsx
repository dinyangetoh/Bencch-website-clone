"use client";
import { useState } from "react";
import posts from "@/data/posts.json";
import { PostCards } from "./PostCards";

export function BlogSearch() {
  const [query, setQuery] = useState("");
  const filtered = posts.filter((p) =>
    `${p.title} ${p.description}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="blog-search">
        <label className="sr-only" htmlFor="blog-search">
          Search articles
        </label>
        <span aria-hidden="true">⌕</span>
        <input
          id="blog-search"
          type="search"
          placeholder="Search any blog"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <section className="container blog-results" aria-label="Articles">
        <p className="sr-only" role="status">
          {filtered.length} articles found
        </p>
        {filtered.length ? (
          <PostCards items={filtered} />
        ) : (
          <div className="empty-search">
            <h2>No articles found</h2>
            <p>Try another topic or clear your search.</p>
            <button className="button" onClick={() => setQuery("")}>
              View all articles
            </button>
          </div>
        )}
      </section>
    </>
  );
}
