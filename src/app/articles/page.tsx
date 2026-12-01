import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import ArticlesListClient from "../../components/ArticlesListClient.jsx";
import { getPublishedPosts } from "../../lib/notion";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

export const metadata: Metadata = {
  title: "Articles",
  description:
    "Technical essays and notes on agentic systems, machine learning engineering, and applied AI by Roydon Tay Kaiying.",
  alternates: {
    canonical: "/articles",
  },
};

export default async function ArticlesPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <Navbar />
      <main id="main-content" className="section">
        <div className="container">
          <div className="articles-page__header">
            <Link href="/" className="pill articles-back-link">
              ← back home
            </Link>
            <h1>articles &amp; notes.</h1>
            <p className="lead">
              Writing on LLM agents, semantic retrieval, machine learning models, and systems
              engineering.
            </p>
          </div>
          <ArticlesListClient posts={posts} />
        </div>
      </main>
      <Footer />
    </>
  );
}
