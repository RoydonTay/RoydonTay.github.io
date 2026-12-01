import { experiences } from "../content/experiences.js";
import ExperienceCard from "./ExperienceCard.jsx";
import Reveal from "./Reveal.jsx";

export default function ExperienceSection() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <div className="section-head section-head--split">
          <h2 id="experience-title">Four internships: DSO, Shopee, Synapxe, PSA.</h2>
          <p className="lead">
            Four industry and research terms spanning meta-agents, recommender ranking, healthcare
            RAG, and logistics retrieval.
          </p>
        </div>
        <div className="experience-rows">
          {experiences.map((experience, index) => (
            <Reveal key={`${experience.company}-${experience.role}`} delay={index * 80} className="keep-motion">
              <ExperienceCard
                experience={experience}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
