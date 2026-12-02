import type { Metadata } from "next";
import type { ReactNode } from "react";
import { isValidElement } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Navbar from "../../../components/Navbar.jsx";
import Footer from "../../../components/Footer.jsx";
import ArticleTableOfContents from "../../../components/ArticleTableOfContents";
import ArticleTypeTuner from "../../../components/ArticleTypeTuner";
import { formatArticleDate, getPostBySlug } from "../../../lib/notion";
import { createSlugger, extractMarkdownHeadings } from "../../../lib/markdownHeadings";

function extractNodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractNodeText).join("");
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractNodeText(node.props.children);
  }
  return "";
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: post.title,
    description: post.summary || `Read "${post.title}" by Roydon Tay Kaiying.`,
    alternates: {
      canonical: `/articles/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary || `Read "${post.title}" by Roydon Tay Kaiying.`,
      publishedTime: post.date || undefined,
      tags: post.tags.length > 0 ? post.tags : undefined,
      images: post.coverImage ? [{ url: post.coverImage, alt: post.title }] : undefined,
    },
    twitter: {
      card: post.coverImage ? "summary_large_image" : "summary",
      title: post.title,
      description: post.summary || `Read "${post.title}" by Roydon Tay Kaiying.`,
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const headings = extractMarkdownHeadings(post.content);
  const slugify = createSlugger();

  const makeHeading = (Tag: "h1" | "h2" | "h3" | "h4") => {
    return function MarkdownHeading({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
      const id = slugify(extractNodeText(children));
      return (
        <Tag id={id} {...props}>
          {children}
        </Tag>
      );
    };
  };

  return (
    <>
      <Navbar />
      <main id="main-content" className="section">
        <article className="container article-detail">
          <div className="article-detail__nav">
            <Link href="/articles" className="pill articles-back-link">
              ← all articles
            </Link>
          </div>

          <header className="article-detail__header">
            <h1 className="article-detail__title">{post.title}</h1>

            <div className="article-detail__meta">
              {post.date && <time dateTime={post.date}>{formatArticleDate(post.date)}</time>}
              {post.date && <span aria-hidden="true">·</span>}
              <span>{post.readingTime}</span>
            </div>

            {post.summary && <p className="lead article-detail__summary">{post.summary}</p>}

            {post.tags.length > 0 && (
              <ul className="tag-list article-detail__tags" aria-label="Article tags">
                {post.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}
          </header>

          <div className={`article-detail__layout${headings.length > 0 ? " has-toc" : ""}`}>
            {headings.length > 0 && <ArticleTableOfContents headings={headings} />}

            <div className="article-detail__body">
              {post.coverImage && (
                <figure className="article-detail__cover">
                  <img src={post.coverImage} alt={post.title} />
                </figure>
              )}

              <div className="article-prose">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    h1: makeHeading("h1"),
                    h2: makeHeading("h2"),
                    h3: makeHeading("h3"),
                    h4: makeHeading("h4"),
                    img({ src, alt }) {
                      if (!src) return null;
                      return (
                        <figure className="article-prose__figure">
                          <img src={src} alt={alt || ""} loading="lazy" />
                          {alt ? <figcaption>{alt}</figcaption> : null}
                        </figure>
                      );
                    },
                    a({ href, children, ...props }) {
                      const isExternal = href && /^https?:\/\//.test(href);
                      return (
                        <a
                          href={href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          {...props}
                        >
                          {children}
                        </a>
                      );
                    },
                  }}
                >
                  {post.content}
                </ReactMarkdown>
              </div>
            </div>
          </div>
        </article>
      </main>
      {/* TEMPORARY: remove ArticleTypeTuner once optimal font sizes are chosen */}
      <ArticleTypeTuner />
      <Footer />
    </>
  );
}
