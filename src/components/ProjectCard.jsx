export default function ProjectCard({ project, spanClass = "" }) {
  const hasLinks = project.links?.github || project.links?.demo;

  return (
    <article className={`bento-tile well ${spanClass}`.trim()}>
      <div className="bento-tile__copy">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
      <div className="bento-tile__foot">
        <ul className="tag-list" aria-label={`${project.title} tags`}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        {hasLinks ? (
          <div className="bento-tile__links">
            {project.links.github ? (
              <a href={project.links.github} target="_blank" rel="noreferrer">
                github
              </a>
            ) : null}
            {project.links.demo ? (
              <a href={project.links.demo} target="_blank" rel="noreferrer">
                demo
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
