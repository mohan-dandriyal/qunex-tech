"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LuSearch } from "react-icons/lu";
import { formatCopy } from "@/components/common/copy";
import type { Post, UiDataType } from "@/types/template.type";

type BlogSearchLabels = UiDataType["blogSearch"] & Pick<UiDataType["shared"], "categories" | "recentPosts">;

/** Blog grid with a working search + category sidebar. */
export default function BlogBrowser({ posts, categories, labels }: {
  posts: Post[]; categories: string[]; labels: BlogSearchLabels;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const q = query.trim().toLowerCase();
  const shown = posts.filter((post) =>
    (!category || post.category === category) &&
    (!q || `${post.title} ${post.excerpt} ${post.tags.join(" ")}`.toLowerCase().includes(q)));
  const tags = Array.from(new Set(posts.flatMap((post) => post.tags)));

  return (
    <div className="qt-detail-layout is-right">
      <div>
        {(category || q) && (
          <p className="qt-filter-note" aria-live="polite">
            {formatCopy(shown.length === 1 ? labels.resultCountSingle : labels.resultCountPlural, { count: shown.length })}
            {category && <>{labels.categoryPrefix}<strong>{category}</strong></>}
            {q && formatCopy(labels.queryMatch, { query: query.trim() })}
            {" · "}<button type="button" onClick={() => { setCategory(null); setQuery(""); }}>{labels.clear}</button>
          </p>
        )}
        <div className="qt-post-grid">
          {shown.map((post) => (
            <article key={post.slug} className="qt-blog-card">
              <Link href={`/blog/${post.slug}`} className="qt-image-hover qt-blog-image" tabIndex={-1} aria-hidden="true">
                <Image src={post.image} alt="" fill sizes="(min-width: 992px) 30vw, (min-width: 640px) 50vw, 100vw" />
              </Link>
              <div className="qt-blog-meta"><span className="qt-blog-tag">{post.category}</span><span className="qt-blog-line">{post.readTime}</span></div>
              <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
              <p>{post.excerpt}</p>
            </article>
          ))}
          {shown.length === 0 && <p>{labels.noResults}</p>}
        </div>
      </div>

      <aside className="qt-sidebar">
        <div className="qt-widget">
          <h2>{labels.search}</h2>
          <label className="qt-search">
            <span className="qt-sr-only">{labels.searchArticles}</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={labels.searchHere} />
            <LuSearch aria-hidden />
          </label>
        </div>
        <div className="qt-widget">
          <h2>{labels.categories}</h2>
          <ul className="qt-category-list">
            {categories.map((name) => (
              <li key={name} className={name === category ? "is-active" : ""}>
                <button type="button" aria-pressed={name === category} onClick={() => setCategory(name === category ? null : name)}>
                  <span>{name}</span><span>({posts.filter((post) => post.category === name).length})</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="qt-widget">
          <h2>{labels.recentPosts}</h2>
          <ul className="qt-recent">
            {posts.slice(0, 3).map((post) => (
              <li key={post.slug}>
                <span className="qt-image-hover"><Image src={post.image} alt="" fill sizes="80px" /></span>
                <span><Link href={`/blog/${post.slug}`}>{post.title}</Link><small>{post.category} · {post.readTime}</small></span>
              </li>
            ))}
          </ul>
        </div>
        <div className="qt-widget">
          <h2>{labels.tags}</h2>
          <div className="qt-tag-cloud">
            {tags.map((tag) => <button key={tag} type="button" onClick={() => { setCategory(null); setQuery(tag); }}>{tag}</button>)}
          </div>
        </div>
      </aside>
    </div>
  );
}
