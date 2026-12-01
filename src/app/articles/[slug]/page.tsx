import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Navbar from "../../../components/Navbar.jsx";
import Footer from "../../../components/Footer.jsx";
import { formatArticleDate, getPostBySlug } from "../../../lib/notion";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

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
            <div className="article-detail__meta">
              {post.date && <time dateTime={post.date}>{formatArticleDate(post.date)}</time>}
              {post.date && <span aria-hidden="true">·</span>}
              <span>{post.readingTime}</span>
            </div>

            <h1 className="article-detail__title">{post.title}</h1>

            {post.summary && <p className="lead article-detail__summary">{post.summary}</p>}

            {post.tags.length > 0 && (
              <ul className="tag-list article-detail__tags" aria-label="Article tags">
                {post.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}

            {post.coverImage && (
              <figure className="article-detail__cover">
                <img src={post.coverImage} alt={post.title} />
              </figure>
            )}
          </header>

          <div className="article-prose">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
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
        </article>
      </main>
      <Footer />
    </>
  );
}
