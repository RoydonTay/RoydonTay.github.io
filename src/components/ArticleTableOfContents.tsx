"use client";

import { useEffect, useState } from "react";
import type { MarkdownHeading } from "../lib/markdownHeadings";

interface ArticleTableOfContentsProps {
  headings: MarkdownHeading[];
}

export default function ArticleTableOfContents({ headings }: ArticleTableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-96px 0px -65% 0px",
        threshold: [0, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) {
    return null;
  }

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveId(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  const tocNav = (
    <nav aria-label="Table of contents">
      <ul className="article-toc__list">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          return (
            <li
              key={heading.id}
              className="article-toc__item"
              data-level={heading.level}
            >
              <a
                href={`#${heading.id}`}
                className={`article-toc__link${isActive ? " is-active" : ""}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => handleLinkClick(e, heading.id)}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );

  return (
    <aside className="article-toc" aria-label="On this page">
      <div className="article-toc__desktop">
        <p className="article-toc__label">/ ON THIS PAGE</p>
        {tocNav}
      </div>

      <details className="article-toc__mobile">
        <summary className="article-toc__mobile-summary">
          <span>/ ON THIS PAGE</span>
          <span className="article-toc__mobile-count">{headings.length} sections</span>
        </summary>
        {tocNav}
      </details>
    </aside>
  );
}
