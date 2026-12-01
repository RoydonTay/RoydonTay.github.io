import { projects } from "../content/projects.js";
import ProjectCard from "./ProjectCard.jsx";
import Reveal from "./Reveal.jsx";

const bentoSpans = ["bento-tile--wide", "bento-tile--narrow", "bento-tile--narrow", "bento-tile--wide", "bento-tile--full"];

export default function ProjectsSection() {
  return (
    <section className="section section--ruled" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <h2 id="projects-title">medilite, cv volume, schemes.sg, fintech.</h2>
          <p className="lead">
            Independent ML builds, civic Agentic RAG engineering, and quantitative analytics.
          </p>
        </div>
        <div className="bento-grid">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 80} className={`keep-motion ${bentoSpans[index] || ""}`.trim()}>
              <ProjectCard
                project={project}
                spanClass=""
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
