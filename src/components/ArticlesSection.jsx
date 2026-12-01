import Link from "next/link";
import ArticlesCarousel from "./ArticlesCarousel.jsx";

export default function ArticlesSection({ posts }) {
  return (
    <section className="section section--ruled" id="articles" aria-labelledby="articles-title">
      <div className="container">
        <div className="articles-section__head">
          <div className="section-head">
            <h2 id="articles-title">notes &amp; technical writing.</h2>
            <p className="lead">
              Essays on agentic systems, machine learning engineering, and applied research.
            </p>
          </div>
          <Link href="/articles" className="pill articles-section__all">
            all articles →
          </Link>
        </div>
        <ArticlesCarousel posts={posts} />
      </div>
    </section>
  );
}
