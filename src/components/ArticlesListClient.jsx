"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

function formatDisplayDate(dateStr) {
  if (!dateStr) return "";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export default function ArticlesListClient({ posts }) {
  const [selectedTag, setSelectedTag] = useState("all");

  const allTags = useMemo(() => {
    const tagSet = new Set();
    for (const post of posts) {
      for (const tag of post.tags ?? []) {
        tagSet.add(tag);
      }
    }
    return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (selectedTag === "all") return posts;
    return posts.filter((post) => (post.tags ?? []).includes(selectedTag));
  }, [posts, selectedTag]);

  if (!posts || posts.length === 0) {
    return (
      <div className="articles-empty">
        <p className="lead">
          No published articles yet. Publish an entry in your Notion database to see it here.
        </p>
      </div>
    );
  }

  return (
    <>
      {allTags.length > 0 && (
        <div className="tag-filter-bar" role="group" aria-label="Filter articles by tag">
          <button
            type="button"
            className={`pill tag-filter-btn ${selectedTag === "all" ? "is-active" : ""}`.trim()}
            aria-pressed={selectedTag === "all"}
            onClick={() => setSelectedTag("all")}
          >
            all ({posts.length})
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`pill tag-filter-btn ${selectedTag === tag ? "is-active" : ""}`.trim()}
              aria-pressed={selectedTag === tag}
              onClick={() => setSelectedTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      <div className="articles-grid">
        {filteredPosts.map((post) => (
          <article key={post.id} className="article-card article-card--grid">
            <Link href={`/articles/${post.slug}`} className="article-card__link">
              {post.coverImage && (
                <div className="article-card__media">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    loading="lazy"
                    className="article-card__img"
                  />
                </div>
              )}
              <div className="article-card__body">
                {post.date && (
                  <time className="article-card__date" dateTime={post.date}>
                    {formatDisplayDate(post.date)}
                  </time>
                )}
                <h2 className="article-card__title">{post.title}</h2>
                {post.summary && <p className="article-card__summary">{post.summary}</p>}
                {post.tags && post.tags.length > 0 && (
                  <ul className="tag-list article-card__tags" aria-label="Article tags">
                    {post.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
              </div>
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
