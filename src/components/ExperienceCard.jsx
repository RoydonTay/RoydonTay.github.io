export default function ExperienceCard({ experience }) {
  const { company, role, period, bullets, tags } = experience;

  return (
    <article className="experience-row">
      <div className="experience-row__aside">
        <h3>
          {company}, {role}
        </h3>
        <p className="experience-row__period">
          <time>{period}</time>
        </p>
      </div>
      <div className="experience-row__body">
        <ul className="experience-row__bullets">
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        {tags?.length ? (
          <ul className="tag-list" aria-label={`${company} skill tags`}>
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
