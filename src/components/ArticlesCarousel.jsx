"use client";

import { useRef, useState } from "react";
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

export default function ArticlesCarousel({ posts }) {
  const trackRef = useRef(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(posts.length > 1);

  const updateScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  const scrollByCard = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector(".article-card");
    const step = firstCard ? firstCard.getBoundingClientRect().width + 20 : 340;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  if (!posts || posts.length === 0) {
    return (
      <div className="articles-empty">
        <p className="lead">
          No published articles yet. Check back soon or publish a post in Notion to see it appear
          here automatically.
        </p>
      </div>
    );
  }

  return (
    <div className="articles-carousel" aria-roledescription="carousel" aria-label="Featured articles">
      <div className="articles-carousel__controls">
        <button
          type="button"
          className="pill articles-carousel__btn"
          onClick={() => scrollByCard(-1)}
          disabled={!canScrollPrev}
          aria-label="Previous articles"
        >
          ← prev
        </button>
        <button
          type="button"
          className="pill articles-carousel__btn"
          onClick={() => scrollByCard(1)}
          disabled={!canScrollNext}
          aria-label="Next articles"
        >
          next →
        </button>
      </div>

      <div
        ref={trackRef}
        className="articles-carousel__track"
        tabIndex={0}
        onScroll={updateScrollState}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            scrollByCard(1);
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            scrollByCard(-1);
          }
        }}
      >
        {posts.map((post) => (
          <article key={post.id} className="article-card">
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
                <h3 className="article-card__title">{post.title}</h3>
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
    </div>
  );
}
