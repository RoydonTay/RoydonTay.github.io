"use client";

import headshotPlaceholder from "../assets/image.jpeg";

const links = {
  linkedin: "https://www.linkedin.com/in/roydon-tay/",
  github: "https://github.com/RoydonTay",
};

const heroProof = [
  { value: "4.58", unit: "/ 5.00", label: "GPA @ NUS" },
  { value: "4", unit: "internships", label: "DSO, Shopee, Synapxe, PSA" },
  { value: "1", unit: "paper accepted", label: "NeurIPS 2026 Meta-agents Workshop" },
];

export default function Hero() {
  const resumeUrl = "/resume.pdf";
  const headshotSrc =
    typeof headshotPlaceholder === "string" ? headshotPlaceholder : headshotPlaceholder.src;

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <h1 id="hero-title">I train machine learning models &amp; build agents.</h1>
          <p className="lead hero__summary">
            NUS Data Science undergraduate shipping agent systems and machine learning models.
          </p>
          <div className="hero__actions" aria-label="Primary actions">
            <a className="btn btn--primary" href={resumeUrl} download>
              download resume
            </a>
            <a className="btn btn--secondary" href="mailto:roydontay21@gmail.com">
              email roydon
            </a>
          </div>
          <div className="hero__links" aria-label="External profiles">
            <a href={links.linkedin} target="_blank" rel="noreferrer">
              linkedin
            </a>
            <a href={links.github} target="_blank" rel="noreferrer">
              github
            </a>
          </div>
        </div>
        <div className="hero__stage well">
          <figure
            className="hero__portrait"
            data-slot="hero"
            data-alt="Portrait of Roydon Tay Kaiying"
          >
            <img
              src={headshotSrc}
              alt="Roydon Tay Kaiying"
              width="400"
              height="400"
              fetchPriority="high"
              onError={(event) => event.currentTarget.remove()}
            />
          </figure>
          <dl className="hero__proof">
            {heroProof.map((item) => (
              <div className="hero__proof-row" key={item.label}>
                <dt>{item.label}</dt>
                <dd>
                  <span className="figure hero__proof-figure">{item.value}</span>
                  <span className="hero__proof-unit">{item.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
